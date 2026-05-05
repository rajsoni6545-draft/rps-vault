import { useNavigate } from "@tanstack/react-router";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const NOTIFY_KEY = "rps_chat_notify";

interface ChatProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Chat({ onClose }: ChatProps) {
  const navigate = useNavigate();
  const [notified, setNotified] = useState<boolean>(
    () => localStorage.getItem(NOTIFY_KEY) === "true",
  );

  function handleGoBack() {
    onClose();
    navigate({ to: "/" });
  }

  function handleNotify() {
    localStorage.setItem(NOTIFY_KEY, "true");
    setNotified(true);
    toast.success("You'll be notified when chat is live!");
  }

  return (
    <div className="flex flex-col h-full bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-3.5 h-3.5 text-primary" />
          <span className="text-sm font-medium text-foreground">
            RPS Vault Chat
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Close chat"
          data-ocid="chat.close_button"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 py-10 text-center">
        <div className="text-5xl select-none">💬</div>
        <h2 className="text-xl font-bold text-foreground">
          Chat is Coming Soon
        </h2>
        <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
          We're building something powerful. Stay tuned.
        </p>

        <div className="flex flex-col sm:flex-row gap-2 mt-2 w-full max-w-xs">
          <button
            type="button"
            onClick={handleGoBack}
            className="flex-1 px-4 py-2 rounded-md text-sm font-medium bg-muted text-foreground hover:bg-muted/80 border border-border transition-colors"
            data-ocid="chat.go_back_button"
          >
            Go Back
          </button>
          <button
            type="button"
            onClick={handleNotify}
            disabled={notified}
            className="flex-1 px-4 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            data-ocid="chat.notify_button"
          >
            {notified ? "✓ Notified" : "Notify Me"}
          </button>
        </div>
      </div>
    </div>
  );
}
