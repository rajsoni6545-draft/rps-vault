import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Bot, Send, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAIChat } from "../hooks/useAIChat";

// Thinking dots — animated 3-dot indicator
function ThinkingDots() {
  return (
    <div className="flex items-center gap-1 px-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-primary/70"
          style={{
            animation: "thinking-dot 1.2s ease-in-out infinite",
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}

// Render message content — preserve newlines and bullet points
function MessageContent({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <span className="whitespace-pre-wrap break-words">
      {lines.map((line, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: line index is stable for static text
        <span key={`line-${i}`}>
          {line}
          {i < lines.length - 1 && "\n"}
        </span>
      ))}
    </span>
  );
}

// Detect current provider and whether an API key is needed
function getProviderInfo(): { provider: string; needsKey: boolean } {
  try {
    const stored = localStorage.getItem("cs-vault-ai-settings");
    if (stored) {
      const parsed = JSON.parse(stored) as {
        apiKey?: string;
        provider?: string;
        nvidiaApiKey?: string;
        huggingFaceApiKey?: string;
      };
      const provider = parsed.provider ?? "local";
      if (provider === "local")
        return { provider: "Local AI", needsKey: false };
      if (provider === "openrouter")
        return { provider: "OpenRouter", needsKey: !parsed.apiKey?.trim() };
      if (provider === "huggingface")
        return {
          provider: "HuggingFace",
          needsKey: !(
            parsed.huggingFaceApiKey?.trim() || parsed.apiKey?.trim()
          ),
        };
      if (provider === "nvidia")
        return {
          provider: "NVIDIA AI",
          needsKey: !(parsed.nvidiaApiKey?.trim() || parsed.apiKey?.trim()),
        };
    }
  } catch {
    /* ignore */
  }
  return { provider: "Local AI", needsKey: false };
}

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [apiKeyMissing, setApiKeyMissing] = useState(false);
  const [providerName, setProviderName] = useState("Local AI");
  const { messages, isLoading, sendMessage, clearChat } = useAIChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom whenever messages change or loading state changes
  const messageCount = messages.length;
  useEffect(() => {
    // messageCount and isLoading are intentional triggers — referenced to satisfy exhaustive-deps
    void messageCount;
    void isLoading;
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messageCount, isLoading, open]);

  // Focus input when chat opens; check provider status
  useEffect(() => {
    if (open) {
      const info = getProviderInfo();
      setApiKeyMissing(info.needsKey);
      setProviderName(info.provider);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  const handleSend = () => {
    if (!inputValue.trim() || isLoading) return;
    sendMessage(inputValue);
    setInputValue("");
    // Re-check provider status in case it was just changed in settings
    const info = getProviderInfo();
    setApiKeyMissing(info.needsKey);
    setProviderName(info.provider);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isErrorMessage = (content: string) =>
    content.startsWith("⏱️") ||
    content.startsWith("🤖") ||
    content.startsWith("Something went wrong") ||
    content.startsWith("⚙️");

  return (
    <>
      {/* Floating button — fixed bottom-right, spring animation */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setOpen(true)}
            data-ocid="ai-chat.open_modal_button"
            aria-label="Open RPS Digital AI"
            className={cn(
              "fixed bottom-6 right-6 z-50",
              "w-14 h-14 rounded-full",
              "flex items-center justify-center",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            )}
            style={{
              background:
                "linear-gradient(135deg, oklch(0.72 0.18 142), oklch(0.62 0.2 150))",
              boxShadow:
                "0 0 24px oklch(0.72 0.18 142 / 0.5), 0 4px 16px rgba(0,0,0,0.4)",
            }}
          >
            <Bot className="w-6 h-6 text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Full-screen chatbot modal — slides up from bottom */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-modal"
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-[100] flex flex-col"
            style={{ background: "oklch(var(--background))" }}
            data-ocid="ai-chat.dialog"
          >
            {/* ── Chat header ── */}
            <div
              className="shrink-0 flex items-center gap-3 px-4 h-14 border-b border-border"
              style={{
                background: "oklch(var(--card) / 0.9)",
                backdropFilter: "blur(12px)",
                borderBottom: "1px solid oklch(var(--primary) / 0.2)",
                boxShadow: "0 0 24px oklch(var(--primary) / 0.08)",
              }}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                data-ocid="ai-chat.close_button"
                aria-label="Close chat"
                className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.18 142), oklch(0.62 0.2 150))",
                    boxShadow: "0 0 10px oklch(0.72 0.18 142 / 0.4)",
                  }}
                >
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-sm text-foreground leading-none">
                    RPS Digital AI
                  </h2>
                  <p className="text-[10px] text-primary/80 mt-0.5">
                    {providerName} · Class 6–10
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={clearChat}
                data-ocid="ai-chat.delete_button"
                aria-label="Clear chat history"
                title="Clear chat"
                className="ml-auto w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* ── No API key banner — only shown for external providers ── */}
            <AnimatePresence>
              {apiKeyMissing && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 overflow-hidden"
                  data-ocid="ai-chat.error_state"
                >
                  <div
                    className="px-4 py-2 text-xs text-center"
                    style={{
                      background: "oklch(var(--primary) / 0.08)",
                      borderBottom: "1px solid oklch(var(--primary) / 0.15)",
                      color: "oklch(var(--primary))",
                    }}
                  >
                    ⚙️ Set your <strong>{providerName}</strong> API key in{" "}
                    <strong>Settings</strong> (gear icon) to use {providerName}.
                    Without it, Local AI will answer.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Messages area ── */}
            <div
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
              data-ocid="ai-chat.list"
            >
              {messages.map((msg, idx) => {
                const isError = isErrorMessage(msg.content);
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.22,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    className={cn(
                      "flex",
                      msg.role === "user" ? "justify-end" : "justify-start",
                    )}
                    data-ocid={`ai-chat.item.${idx + 1}`}
                  >
                    {msg.role === "assistant" && (
                      <div
                        className="w-6 h-6 rounded-full shrink-0 mr-2 mt-0.5 flex items-center justify-center"
                        style={{
                          background: isError
                            ? "oklch(0.55 0.22 25 / 0.15)"
                            : "linear-gradient(135deg, oklch(0.72 0.18 142), oklch(0.62 0.2 150))",
                          border: isError
                            ? "1px solid oklch(0.55 0.22 25 / 0.4)"
                            : "none",
                        }}
                      >
                        <Bot
                          className="w-3.5 h-3.5"
                          style={{
                            color: isError ? "oklch(0.65 0.2 25)" : "white",
                          }}
                        />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed min-w-0",
                        msg.role === "user"
                          ? "rounded-br-sm text-white"
                          : cn(
                              "rounded-bl-sm text-foreground",
                              isError
                                ? "border border-destructive/30 bg-destructive/5 text-destructive"
                                : "card-glass",
                            ),
                      )}
                      style={
                        msg.role === "user"
                          ? {
                              background:
                                "linear-gradient(135deg, oklch(0.72 0.18 142), oklch(0.62 0.2 150))",
                              boxShadow: "0 0 12px oklch(0.72 0.18 142 / 0.3)",
                            }
                          : undefined
                      }
                    >
                      <MessageContent content={msg.content} />
                    </div>
                  </motion.div>
                );
              })}

              {/* Thinking indicator — visible while AI is responding */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="flex justify-start"
                  data-ocid="ai-chat.loading_state"
                >
                  <div
                    className="w-6 h-6 rounded-full shrink-0 mr-2 mt-0.5 flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.72 0.18 142), oklch(0.62 0.2 150))",
                    }}
                  >
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="card-glass px-3 py-2 rounded-2xl rounded-bl-sm flex items-center gap-1 text-xs text-muted-foreground">
                    <span>Thinking</span>
                    <ThinkingDots />
                  </div>
                </motion.div>
              )}

              {/* Scroll anchor — auto-scroll target */}
              <div ref={messagesEndRef} />
            </div>

            {/* ── Input area ── */}
            <div
              className="shrink-0 px-4 py-3 border-t border-border"
              style={{
                background: "oklch(var(--card) / 0.8)",
                backdropFilter: "blur(8px)",
              }}
            >
              <div className="flex items-center gap-2 max-w-2xl mx-auto">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  placeholder={
                    isLoading
                      ? "Waiting for AI…"
                      : "Ask anything about your studies…"
                  }
                  data-ocid="ai-chat.input"
                  className={cn(
                    "flex-1 h-10 px-3 text-sm rounded-xl",
                    "bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground",
                    "focus:outline-none input-glow",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "transition-smooth",
                  )}
                />
                <Button
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isLoading}
                  data-ocid="ai-chat.submit_button"
                  aria-label="Send message"
                  size="icon"
                  className="w-10 h-10 rounded-xl shrink-0 btn-glow"
                  style={
                    !inputValue.trim() || isLoading
                      ? undefined
                      : {
                          background:
                            "linear-gradient(135deg, oklch(0.72 0.18 142), oklch(0.62 0.2 150))",
                        }
                  }
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-[10px] text-muted-foreground/50 text-center mt-1.5">
                ⚠️ API key stored in localStorage — for personal use only
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
