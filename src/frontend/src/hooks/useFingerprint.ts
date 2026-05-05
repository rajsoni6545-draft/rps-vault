// ─── WebAuthn Fingerprint System ──────────────────────────────────────────────
// Uses the Web Authentication API (WebAuthn) to register and verify
// platform biometrics (fingerprint, Face ID, etc.).
// Credentials are device-bound and cannot be exported.

export interface StoredFingerprint {
  credentialId: string; // base64url-encoded credential ID
  username: string;
  registeredAt: string;
}

const FP_STORAGE_KEY = "rps-vault-fingerprints";
const MAX_FINGERPRINTS = 20;

function getStoredFingerprints(): StoredFingerprint[] {
  try {
    const raw = localStorage.getItem(FP_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StoredFingerprint[];
  } catch {
    return [];
  }
}

function saveFingerprints(fps: StoredFingerprint[]): void {
  try {
    localStorage.setItem(FP_STORAGE_KEY, JSON.stringify(fps));
  } catch {
    // Quota exceeded — silently ignore
  }
}

/** Converts a Uint8Array to a base64url string */
function toBase64url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}

/** Converts a base64url string back to a Uint8Array */
function fromBase64url(str: string): Uint8Array {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "=",
  );
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function useFingerprint() {
  /** Returns true if the browser supports WebAuthn */
  function isSupported(): boolean {
    return (
      typeof window !== "undefined" &&
      typeof window.PublicKeyCredential !== "undefined"
    );
  }

  /** Returns all stored fingerprints */
  function getRegisteredFingerprints(): StoredFingerprint[] {
    return getStoredFingerprints();
  }

  /**
   * Registers a new fingerprint for the given username.
   * Calls navigator.credentials.create() with platform authenticator options.
   */
  async function registerFingerprint(
    username: string,
  ): Promise<{ success: boolean; error?: string }> {
    if (!isSupported()) {
      return {
        success: false,
        error: "Biometric authentication is not supported on this device.",
      };
    }

    const existing = getStoredFingerprints();
    if (existing.length >= MAX_FINGERPRINTS) {
      return {
        success: false,
        error: `Maximum of ${MAX_FINGERPRINTS} fingerprints reached.`,
      };
    }

    try {
      const challenge = crypto.getRandomValues(new Uint8Array(32));
      const userId = crypto.getRandomValues(new Uint8Array(16));

      const credential = (await navigator.credentials.create({
        publicKey: {
          rp: {
            id: window.location.hostname,
            name: "RPS Digital Vault",
          },
          user: {
            id: userId,
            name: username,
            displayName: username,
          },
          challenge,
          pubKeyCredParams: [
            { type: "public-key", alg: -7 }, // ES256
            { type: "public-key", alg: -257 }, // RS256
          ],
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "preferred",
            residentKey: "preferred",
          },
          timeout: 60000,
          attestation: "none",
        },
      })) as PublicKeyCredential | null;

      if (!credential) {
        return {
          success: false,
          error: "No credential returned. Please try again.",
        };
      }

      const credentialId = toBase64url(credential.rawId);

      // Check for duplicate
      if (existing.some((fp) => fp.credentialId === credentialId)) {
        return {
          success: false,
          error: "This fingerprint is already registered.",
        };
      }

      const newFp: StoredFingerprint = {
        credentialId,
        username,
        registeredAt: new Date().toISOString(),
      };

      saveFingerprints([...existing, newFp]);
      return { success: true };
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn("[useFingerprint] register error:", err);
      const msg = err instanceof Error ? err.message : "Unknown error";
      if (msg.includes("cancelled") || msg.includes("NotAllowedError")) {
        return {
          success: false,
          error: "Fingerprint registration was cancelled.",
        };
      }
      return {
        success: false,
        error: "Failed to register fingerprint. Please try again.",
      };
    }
  }

  /**
   * Authenticates using any registered fingerprint.
   * Returns the matched username on success.
   */
  async function authenticateFingerprint(): Promise<
    { success: true; username: string } | { success: false; error: string }
  > {
    if (!isSupported()) {
      return {
        success: false,
        error: "Biometric authentication is not supported on this device.",
      };
    }

    const stored = getStoredFingerprints();
    if (stored.length === 0) {
      return { success: false, error: "No fingerprints registered." };
    }

    try {
      const challenge = crypto.getRandomValues(new Uint8Array(32));

      const allowCredentials: PublicKeyCredentialDescriptor[] = stored.map(
        (fp) => ({
          type: "public-key" as const,
          id: fromBase64url(fp.credentialId).buffer as ArrayBuffer,
          transports: ["internal"] as AuthenticatorTransport[],
        }),
      );

      const assertion = (await navigator.credentials.get({
        publicKey: {
          challenge,
          allowCredentials,
          userVerification: "preferred",
          timeout: 60000,
          rpId: window.location.hostname,
        },
      })) as PublicKeyCredential | null;

      if (!assertion) {
        return {
          success: false,
          error: "Authentication failed. Please try again.",
        };
      }

      const usedId = toBase64url(assertion.rawId);
      const match = stored.find((fp) => fp.credentialId === usedId);

      if (!match) {
        return {
          success: false,
          error: "Fingerprint not recognized on this device.",
        };
      }

      return { success: true, username: match.username };
    } catch (err) {
      if (import.meta.env.DEV)
        console.warn("[useFingerprint] auth error:", err);
      const msg = err instanceof Error ? err.message : "Unknown error";
      if (msg.includes("cancelled") || msg.includes("NotAllowedError")) {
        return {
          success: false,
          error: "Fingerprint authentication was cancelled.",
        };
      }
      return {
        success: false,
        error: "Fingerprint authentication failed. Please try again.",
      };
    }
  }

  /** Removes a specific fingerprint by credentialId */
  function removeFingerprint(credentialId: string): void {
    const updated = getStoredFingerprints().filter(
      (fp) => fp.credentialId !== credentialId,
    );
    saveFingerprints(updated);
  }

  return {
    isSupported,
    getRegisteredFingerprints,
    registerFingerprint,
    authenticateFingerprint,
    removeFingerprint,
  };
}
