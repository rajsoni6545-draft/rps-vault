/**
 * DeleteWithPasswordDialog
 *
 * A reusable dialog that requires the vault password before allowing deletion.
 * Wraps AlertDialog with an additional password input step.
 */
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";

const VAULT_PASSWORD = "rpstogoathai";

interface DeleteWithPasswordDialogProps {
  open: boolean;
  itemName: string;
  itemType?: string; // e.g. "note", "file"
  isDeleting?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteWithPasswordDialog({
  open,
  itemName,
  itemType = "item",
  isDeleting = false,
  onConfirm,
  onCancel,
}: DeleteWithPasswordDialogProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  // Reset state when dialog opens/closes
  useEffect(() => {
    if (open) {
      setPassword("");
      setError("");
      setShake(false);
    }
  }, [open]);

  const handleSubmit = () => {
    if (password !== VAULT_PASSWORD) {
      setError("Incorrect vault password. Try again.");
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setPassword("");
      return;
    }
    setError("");
    onConfirm();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
    if (e.key === "Escape") onCancel();
  };

  return (
    <AlertDialog
      open={open}
      onOpenChange={(v) => {
        if (!v) onCancel();
      }}
    >
      <AlertDialogContent
        className="bg-card border border-border max-w-sm"
        data-ocid="delete-password-dialog"
      >
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-destructive">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            Delete {itemType}?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-sm leading-relaxed">
            You are about to permanently delete{" "}
            <span className="font-semibold text-foreground">"{itemName}"</span>.
            This action{" "}
            <span className="text-destructive font-medium">
              cannot be undone
            </span>
            .
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Password gate */}
        <div className="space-y-3 py-2">
          <div className="flex items-center gap-2 mb-1">
            <Lock className="w-3.5 h-3.5 text-muted-foreground" />
            <label
              htmlFor="delete-vault-password"
              className="text-sm font-medium text-muted-foreground"
            >
              Enter vault password to confirm
            </label>
          </div>
          <div className={shake ? "animate-[shake_0.4s_ease-in-out]" : ""}>
            <Input
              id="delete-vault-password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
              onKeyDown={handleKeyDown}
              placeholder="Vault password"
              autoComplete="off"
              className="bg-background"
              data-ocid="delete-password-input"
              autoFocus
            />
          </div>
          {error && (
            <p
              className="text-xs text-destructive flex items-center gap-1"
              data-ocid="delete-password-error"
            >
              <ShieldAlert className="w-3 h-3 shrink-0" />
              {error}
            </p>
          )}
        </div>

        <AlertDialogFooter>
          <Button
            variant="outline"
            onClick={onCancel}
            disabled={isDeleting}
            data-ocid="delete-password-cancel-btn"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleSubmit}
            disabled={isDeleting || !password}
            data-ocid="delete-password-confirm-btn"
          >
            {isDeleting ? "Deleting…" : "Delete"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
