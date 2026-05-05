import { useCallback, useEffect, useRef, useState } from "react";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

// ───────────────────────────────────────────────────────────────────
// LOCAL AI — works 100% offline, no API key, never fails
// Default provider and final fallback for all other providers.
// Handles: basic chat, vault help, command shortcuts, math.
// ───────────────────────────────────────────────────────────────────

const VAULT_COMMANDS: Record<string, { reply: string; event?: string }> = {
  "open revision": {
    reply: "📚 Opening Revision mode...",
    event: "vault:navigate-revision",
  },
  "start revision": {
    reply: "⏱️ Starting Revision mode...",
    event: "vault:navigate-revision",
  },
  "open quiz": { reply: "🧠 Opening Quiz...", event: "vault:navigate-quiz" },
  "start quiz": { reply: "❓ Starting Quiz...", event: "vault:navigate-quiz" },
  "show analytics": {
    reply: "📊 Opening Analytics dashboard...",
    event: "vault:navigate-analytics",
  },
  "open analytics": {
    reply: "📊 Opening Analytics...",
    event: "vault:navigate-analytics",
  },
  "open files": { reply: "📂 Opening Files...", event: "vault:navigate-files" },
  "open notes": { reply: "📝 Opening Notes...", event: "vault:navigate-notes" },
  "show leaderboard": {
    reply: "🏆 Opening Leaderboard...",
    event: "vault:navigate-leaderboard",
  },
  "open dashboard": {
    reply: "🏠 Opening Dashboard...",
    event: "vault:navigate-dashboard",
  },
  "open settings": {
    reply: "⚙️ Opening Settings...",
    event: "vault:toggle-settings",
  },
  "help gesture pad": {
    reply:
      "✍️ **Gesture Pad**: Draw letters on the canvas to trigger actions. R = Revision, Q = Quiz, A = Analytics, Circle = Dashboard. Open it from the header icon.",
  },
  "help commands": {
    reply:
      "⚡ **Commands**: rm→Revision, qz→Quiz, an→Analytics, db→Dashboard, st→Settings, hl→Help. Press Ctrl+K or long-press to open command palette.",
  },
  help: {
    reply:
      "📖 **RPS Vault Help**:\n• Sidebar: navigate all features\n• Ctrl+K: instant command palette\n• Gesture pad: draw to trigger actions\n• Study tools: revision, quiz, analytics\n• Settings (gear icon): AI provider, theme, security",
  },
};

function callLocalAI(userText: string): string {
  const lower = userText.toLowerCase().trim();

  // Vault navigation commands (highest priority)
  for (const [cmd, action] of Object.entries(VAULT_COMMANDS)) {
    if (lower.includes(cmd)) {
      if (action.event) {
        try {
          document.dispatchEvent(new CustomEvent(action.event));
        } catch {
          /* isolate */
        }
      }
      return action.reply;
    }
  }

  // Math evaluation
  if (/^[\d\s+\-*/().%^]+$/.test(lower)) {
    try {
      const expr = lower.replace(/\^/g, "**");
      const result = Function(`"use strict"; return (${expr})`)() as unknown;
      if (typeof result === "number" && Number.isFinite(result)) {
        return `\uD83E\uDDEE **Result**: ${userText} = **${result}**`;
      }
    } catch {
      /* not a math expression */
    }
  }

  // ── Vault help knowledge base ──────────────────────────────────────────────
  // Upload
  if (
    lower.includes("upload") ||
    lower.includes("how to add file") ||
    lower.includes("add file")
  ) {
    return "\uD83D\uDCE4 **How to Upload Files**:\n• Go to Files section from the sidebar\n• Drag & drop files or click the upload area\n• Select a subject before uploading\n• Small files upload instantly; large files use chunked upload\n• Progress bar shows real-time status\n• Upload supports up to 200MB per file";
  }
  // What is vault
  if (
    lower.includes("what is") &&
    (lower.includes("vault") || lower.includes("rps"))
  ) {
    return "\uD83C\uDFE6 **RPS Digital Vault** is a secure digital storage system for students.\n• Store notes, files, and study materials\n• Access from any device in real-time\n• Revision mode with XP and streak tracking\n• Quiz and analytics tools built-in\n• WhatsApp-like chat system\n• AI assistant for help";
  }
  // Revision
  if (
    lower.includes("revision") ||
    lower.includes("study mode") ||
    lower.includes("how to study")
  ) {
    return "\uD83D\uDCDA **Revision Mode**:\n• Open from sidebar or type 'open revision'\n• Press Start to begin a timed study session\n• Earns XP: 1 XP per minute + bonus for long sessions\n• Tracks daily streak (study every day to keep it)\n• Pause/Resume anytime\n• Session history saved to your profile";
  }
  // Files
  if (
    (lower.includes("where") && lower.includes("file")) ||
    lower.includes("find file") ||
    lower.includes("my file")
  ) {
    return "\uD83D\uDCC2 **Your Files**:\n• Tap Files in the sidebar to open the Files section\n• Files are organized by subject\n• Use the search bar to find files quickly\n• Filter by type: PDF, images, docs, favorites\n• Click the download icon to save to your device";
  }
  // Delete
  if (lower.includes("delete") || lower.includes("remove file")) {
    return "\uD83D\uDDD1\uFE0F **How to Delete Files**:\n• Open Files section\n• Hover over a file to see action buttons\n• Click the trash icon to delete\n• Deleted files are removed permanently\n• Note: You need delete permission (Moderator or Admin)";
  }
  // Gesture pad
  if (
    lower.includes("gesture") ||
    lower.includes("gesture pad") ||
    lower.includes("drawing pad")
  ) {
    return "\u270D\uFE0F **Gesture Writing Pad**:\n• Open from the header gesture icon\n• Draw letters to trigger actions:\n  R = Revision, Q = Quiz, A = Analytics\n  Circle = Dashboard, Swipe = Focus Mode\n• Training mode: assign custom gestures\n• Sensitivity slider to adjust detection\n• Command Panel confirms before executing";
  }
  // Admin mode
  if (
    lower.includes("admin") ||
    lower.includes("admin mode") ||
    lower.includes("moderator")
  ) {
    return "\uD83D\uDD12 **Admin / Moderator Mode**:\n• On the login screen, tap 'Admin Mode'\n• Enter your access key:\n  - Admin: full access to everything\n  - Moderator: upload, delete, manage content\n  - User: view, AI, chat, revision only\n• Role persists until you log out\n• Tap 'Logout Admin' to return to user mode";
  }
  // Chat
  if (
    lower.includes("chat") ||
    lower.includes("messaging") ||
    lower.includes("message")
  ) {
    return "\uD83D\uDCAC **Chat System**:\n• Open from the chat bubble in the header\n• Send, edit, delete messages\n• Reply to specific messages\n• Forward and pin important messages\n• Typing indicators and read receipts\n• Emoji support and file sharing\n• Auto-reconnects if connection drops";
  }
  // Quiz
  if (
    lower.includes("quiz") ||
    lower.includes("memory booster") ||
    lower.includes("test")
  ) {
    return "\uD83E\uDDE0 **Quiz / Memory Booster**:\n• Open from sidebar or type 'start quiz'\n• Tracks: correct answers, accuracy %, weak areas\n• Per-user stats saved permanently\n• Shows improvement history\n• Helps identify topics to review\n• XP earned for completing quizzes";
  }
  // Analytics
  if (
    lower.includes("analytics") ||
    lower.includes("dashboard") ||
    lower.includes("stats") ||
    lower.includes("progress")
  ) {
    return "\uD83D\uDCCA **Analytics Dashboard**:\n• See your total study time, daily activity\n• Subject usage breakdown\n• Quiz accuracy per subject\n• Leaderboard ranking\n• Open via sidebar or type 'show analytics'";
  }
  // Leaderboard / XP / Streak
  if (
    lower.includes("leaderboard") ||
    lower.includes(" xp") ||
    lower.includes("streak") ||
    lower.includes("points")
  ) {
    return "\uD83C\uDFC6 **XP & Streak System**:\n• Earn XP from revision sessions (1 XP/min)\n• Bonus XP for 30+ minute sessions\n• Daily streak: study every day to maintain it\n• Leaderboard: Daily, Weekly, All-time rankings\n• XP and streaks are per-user and persistent";
  }
  // Settings
  if (
    lower.includes("settings") ||
    lower.includes("config") ||
    lower.includes("preferences")
  ) {
    return "\u2699\uFE0F **Settings Panel**:\n• Open from the gear icon or type 'open settings'\n• Sections: General, Performance, Storage, Security, Data, Advanced\n• AI Provider: choose Local AI, OpenRouter, HuggingFace, or NVIDIA\n• Add API keys for external AI providers\n• Theme, font, and wallpaper customization\n• Calculator sound and vibration settings";
  }
  // Calculator
  if (
    lower.includes("calculator") ||
    lower.includes("calc") ||
    lower.includes("maths tool")
  ) {
    return "\uD83E\uDDEE **Vault Calculator**:\n• Open from Tools in the sidebar\n• Multi-line calculation pad with live results\n• Scientific mode: sin, cos, tan, log, ln, powers\n• Equation solver, unit converter, time calculator\n• Memory system: M+, M-, MR, MC\n• Sound feedback on button press (can be toggled)";
  }
  // Search / Shadow search
  if (
    lower.includes("search") ||
    lower.includes("shadow search") ||
    lower.includes("find")
  ) {
    return "\uD83D\uDD0D **Shadow Search**:\n• The search bar shows results after 1 character\n• Finds by name, subject, and tags\n• Shows rarely-used files with '\uD83D\uDCA1 Hidden gem' badge\n• Intent Detection: type 'phy' \u2192 Physics is highlighted instantly\n• Results ranked: exact match first, then recent, then rare";
  }
  // Fingerprint / security
  if (
    lower.includes("fingerprint") ||
    lower.includes("biometric") ||
    lower.includes("security") ||
    lower.includes("unlock")
  ) {
    return "\uD83D\uDD11 **Security Features**:\n• Fingerprint login: register up to 20 fingerprints\n• Each fingerprint linked to a user name\n• Works only on the registered device\n• Fake Defense Mode triggers after 3 wrong vault passwords\n• File-level passwords: lock individual files\n• Secure Delete: Settings \u2192 Ultimate Reset";
  }

  if (lower === "hello" || lower === "hi")
    return "Hello! I'm RPS Digital AI, your study assistant. Ask me anything! \uD83D\uDCDA";
  if (lower.startsWith("thanks") || lower.startsWith("thank"))
    return "You're welcome! Happy to help. Keep up the great work! \uD83D\uDC4D";
  if (lower === "bye")
    return "Goodbye! Keep studying and stay consistent! \uD83C\uDF1F";

  if (lower.includes("study") || lower.includes("learn")) {
    return "\uD83D\uDCDA **Study tips**:\n\u2022 Use Revision mode to track sessions\n\u2022 Try Quiz to test yourself\n\u2022 Check Analytics for your progress\n\u2022 Set daily goals in Study Planner";
  }

  // Generic help — always respond, never fail
  return `\uD83E\uDD16 **RPS Digital AI** — I can help with:\n\u2022 **Navigate**: "open revision", "show analytics", "open files", "open settings"\n\u2022 **Help**: "how to upload", "what is revision", "how to use chat", "gesture pad"\n\u2022 **Math**: type any expression like "2+2" or "15% of 200"\n\u2022 **Vault info**: "what is rps vault", "how to delete", "admin mode"\n\nFor full AI responses, add an API key in Settings \u2192 AI Provider.`;
}

// ───────────────────────────────────────────────────────────────────
// PROVIDER TYPES
// ───────────────────────────────────────────────────────────────────

export type AIProvider = "local" | "openrouter" | "huggingface" | "nvidia";

interface AISettings {
  apiKey: string;
  provider: AIProvider;
  nvidiaApiKey: string;
  huggingFaceApiKey: string;
}

const CHAT_KEY = "rps-vault-chat";
const SETTINGS_KEY = "cs-vault-ai-settings";
const MAX_MESSAGES = 50;
const AI_TIMEOUT_MS = 15_000;

const SYSTEM_PROMPT =
  "You are an AI assistant inside RPS Digital Vault. " +
  "You help students by summarizing notes, generating questions, answering questions, solving math step-by-step, and basic reasoning. " +
  "Keep answers simple (class 6–10 level), short, and clear. " +
  "Use bullet points when helpful. " +
  "If unsure, say you are not fully sure.";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hi! I'm RPS Digital AI. Ask me anything about your studies! 📚",
  timestamp: Date.now(),
};

function loadMessages(): ChatMessage[] {
  try {
    const stored =
      localStorage.getItem(CHAT_KEY) ?? localStorage.getItem("cs-vault-chat");
    if (stored) {
      const parsed = JSON.parse(stored) as ChatMessage[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore parse errors
  }
  return [WELCOME_MESSAGE];
}

function saveMessages(msgs: ChatMessage[]) {
  try {
    const trimmed = msgs.slice(-MAX_MESSAGES);
    localStorage.setItem(CHAT_KEY, JSON.stringify(trimmed));
  } catch {
    /* ignore quota errors */
  }
}

function loadSettings(): AISettings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      const p = JSON.parse(stored) as {
        apiKey?: string;
        provider?: string;
        nvidiaApiKey?: string;
        huggingFaceApiKey?: string;
      };
      return {
        apiKey: p.apiKey ?? "",
        provider: (p.provider as AIProvider) ?? "local",
        nvidiaApiKey: p.nvidiaApiKey ?? "",
        huggingFaceApiKey: p.huggingFaceApiKey ?? "",
      };
    }
  } catch {
    /* ignore */
  }
  return {
    apiKey: "",
    provider: "local",
    nvidiaApiKey: "",
    huggingFaceApiKey: "",
  };
}

// ───────────────────────────────────────────────────────────────────
// OPENROUTER
// ───────────────────────────────────────────────────────────────────

const OPENROUTER_PRIMARY_MODEL = "openchat/openchat-3.5";
const OPENROUTER_FALLBACK_MODEL = "nousresearch/nous-capybara-7b";
const OPENROUTER_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";

async function callOpenRouterModel(
  apiKey: string,
  model: string,
  messages: { role: string; content: string }[],
  signal: AbortSignal,
): Promise<string> {
  console.log("[RPS AI] OpenRouter REQUEST:", {
    model,
    messageCount: messages.length,
  });
  const res = await fetch(OPENROUTER_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://rpsvault.app",
      "X-Title": "RPS Digital Vault",
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 512,
      temperature: 0.7,
    }),
    signal,
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    console.error("[RPS AI] OpenRouter ERROR:", res.status, errText);
    throw new Error(`OpenRouter ${res.status}: ${errText.slice(0, 120)}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string }; text?: string }[];
  };
  console.log("[RPS AI] OpenRouter RESPONSE:", data);
  const content =
    data?.choices?.[0]?.message?.content?.trim() ??
    data?.choices?.[0]?.text?.trim();
  if (!content) throw new Error(`empty_response:${model}`);
  return content;
}

async function callOpenRouter(
  apiKey: string,
  messages: { role: string; content: string }[],
  signal: AbortSignal,
): Promise<string> {
  try {
    return await callOpenRouterModel(
      apiKey,
      OPENROUTER_PRIMARY_MODEL,
      messages,
      signal,
    );
  } catch (primaryErr) {
    if (primaryErr instanceof DOMException && primaryErr.name === "AbortError")
      throw primaryErr;
    console.debug(
      "[RPS AI] Primary model failed, trying fallback…",
      primaryErr,
    );
    return await callOpenRouterModel(
      apiKey,
      OPENROUTER_FALLBACK_MODEL,
      messages,
      signal,
    );
  }
}

// ───────────────────────────────────────────────────────────────────
// HUGGING FACE
// ───────────────────────────────────────────────────────────────────

async function callHuggingFace(
  apiKey: string,
  messages: { role: string; content: string }[],
  signal: AbortSignal,
): Promise<string> {
  const history = messages
    .map((m) =>
      m.role === "user" ? `User: ${m.content}` : `Assistant: ${m.content}`,
    )
    .join("\n");
  const prompt = `${SYSTEM_PROMPT}\n\n${history}\nAssistant:`;
  console.log("[RPS AI] HuggingFace REQUEST: messages=", messages.length);
  const res = await fetch(
    "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens: 512,
          temperature: 0.7,
          return_full_text: false,
        },
      }),
      signal,
    },
  );
  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    console.error("[RPS AI] HuggingFace ERROR:", res.status, errText);
    throw new Error(`HuggingFace ${res.status}: ${errText.slice(0, 120)}`);
  }
  const data = (await res.json()) as
    | { generated_text?: string }[]
    | { generated_text?: string };
  console.log("[RPS AI] HuggingFace RESPONSE:", data);
  const text = Array.isArray(data)
    ? (data[0]?.generated_text ?? "")
    : (data?.generated_text ?? "");
  const cleaned = text.replace(/^Assistant:\s*/i, "").trim();
  if (!cleaned) throw new Error("HuggingFace returned an empty response");
  return cleaned;
}

// ───────────────────────────────────────────────────────────────────
// NVIDIA AI
// ───────────────────────────────────────────────────────────────────

const NVIDIA_ENDPOINT = "https://integrate.api.nvidia.com/v1/chat/completions";
const NVIDIA_MODEL = "meta/llama-3.1-8b-instruct";

async function callNvidia(
  apiKey: string,
  messages: { role: string; content: string }[],
  signal: AbortSignal,
): Promise<string> {
  console.log("[RPS AI] NVIDIA REQUEST:", {
    model: NVIDIA_MODEL,
    messageCount: messages.length,
  });
  const res = await fetch(NVIDIA_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: NVIDIA_MODEL,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 512,
      temperature: 0.7,
      stream: false,
    }),
    signal,
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    console.error("[RPS AI] NVIDIA ERROR:", res.status, errText);
    throw new Error(`NVIDIA ${res.status}: ${errText.slice(0, 120)}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string }; text?: string }[];
    response?: string;
  };
  console.log("[RPS AI] NVIDIA RESPONSE:", data);
  const content =
    data?.choices?.[0]?.message?.content?.trim() ??
    data?.choices?.[0]?.text?.trim() ??
    data?.response?.trim();
  if (!content) throw new Error("NVIDIA returned an empty response");
  return content;
}

// ───────────────────────────────────────────────────────────────────
// UNIFIED DISPATCHER
// Fallback chain: selected provider → retry once → Local AI (always responds)
// ───────────────────────────────────────────────────────────────────

async function callExternalProvider(
  settings: AISettings,
  messages: { role: string; content: string }[],
  signal: AbortSignal,
): Promise<string> {
  const { provider, apiKey, nvidiaApiKey, huggingFaceApiKey } = settings;
  if (provider === "openrouter") {
    if (!apiKey)
      throw new Error("OpenRouter API key not set. Add it in Settings.");
    return callOpenRouter(apiKey, messages, signal);
  }
  if (provider === "huggingface") {
    const hfKey = huggingFaceApiKey || apiKey;
    if (!hfKey)
      throw new Error("HuggingFace API key not set. Add it in Settings.");
    return callHuggingFace(hfKey, messages, signal);
  }
  if (provider === "nvidia") {
    const nvKey = nvidiaApiKey || apiKey;
    if (!nvKey) throw new Error("NVIDIA API key not set. Add it in Settings.");
    return callNvidia(nvKey, messages, signal);
  }
  throw new Error(`Unknown provider: ${provider}`);
}

async function dispatchAI(
  userText: string,
  settings: AISettings,
  messages: { role: string; content: string }[],
  signal: AbortSignal,
): Promise<string> {
  const { provider } = settings;

  // Local AI is instant and always available
  if (provider === "local") {
    return callLocalAI(userText);
  }

  const withTimeout = (p: Promise<string>) =>
    Promise.race([
      p,
      new Promise<never>((_, reject) =>
        setTimeout(
          () =>
            reject(
              new Error(`Request timed out after ${AI_TIMEOUT_MS / 1000}s`),
            ),
          AI_TIMEOUT_MS,
        ),
      ),
    ]);

  // Attempt 1 — primary call
  try {
    return await withTimeout(callExternalProvider(settings, messages, signal));
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    console.error(`[RPS AI] ${provider} primary attempt failed:`, err);
    // Attempt 2 — single retry after 800ms
    try {
      await new Promise<void>((r) => setTimeout(r, 800));
      if (signal.aborted) throw new DOMException("Aborted", "AbortError");
      console.log(`[RPS AI] Retrying ${provider}...`);
      return await withTimeout(
        callExternalProvider(settings, messages, signal),
      );
    } catch (retryErr) {
      if (retryErr instanceof DOMException && retryErr.name === "AbortError")
        throw retryErr;
      console.error(
        `[RPS AI] ${provider} retry failed, switching to Local AI:`,
        retryErr,
      );
      // Step 3 — always fall back to Local AI
      const localReply = callLocalAI(userText);
      return `🔄 *(${provider} unavailable — using Local AI)*\n\n${localReply}`;
    }
  }
}

export function useAIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(loadMessages);
  const [isLoading, setIsLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      const settings = loadSettings();

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: text.trim(),
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);

      // Cancel any previous in-flight request
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const apiMessages = [...messages, userMsg]
          .filter((m) => m.id !== "welcome")
          .slice(-10)
          .map((m) => ({ role: m.role, content: m.content }));

        console.log("[RPS AI] Sending via provider:", settings.provider);
        const content = await dispatchAI(
          text.trim(),
          settings,
          apiMessages,
          controller.signal,
        );

        const aiMsg: ChatMessage = {
          id: `ai-${Date.now()}`,
          role: "assistant",
          content,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, aiMsg]);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        // Show actual error + final fallback to Local AI (system ALWAYS responds)
        console.error("[RPS AI] Unhandled error:", err);
        const errDetail = err instanceof Error ? err.message : String(err);
        const localReply = callLocalAI(text.trim());
        const errMsg: ChatMessage = {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: `⚠️ AI error: ${errDetail}\n\n🤖 *Local AI:*\n\n${localReply}`,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, errMsg]);
      } finally {
        setIsLoading(false);
        abortRef.current = null;
      }
    },
    [messages, isLoading],
  );

  const clearChat = useCallback(() => {
    setMessages([WELCOME_MESSAGE]);
    localStorage.removeItem(CHAT_KEY);
    localStorage.removeItem("cs-vault-chat");
  }, []);

  const cancelRequest = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  return { messages, isLoading, sendMessage, clearChat, cancelRequest };
}
