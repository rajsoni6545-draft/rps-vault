import { a as useNavigate, r as reactExports, j as jsxRuntimeExports, aL as MessageCircle, X, J as ue } from "./index-DejwtqRQ.js";
const NOTIFY_KEY = "rps_chat_notify";
function Chat({ onClose }) {
  const navigate = useNavigate();
  const [notified, setNotified] = reactExports.useState(
    () => localStorage.getItem(NOTIFY_KEY) === "true"
  );
  function handleGoBack() {
    onClose();
    navigate({ to: "/" });
  }
  function handleNotify() {
    localStorage.setItem(NOTIFY_KEY, "true");
    setNotified(true);
    ue.success("You'll be notified when chat is live!");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full bg-card border border-border rounded-lg overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-card border-b border-border shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-3.5 h-3.5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: "RPS Vault Chat" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "w-7 h-7 flex items-center justify-center rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground",
          "aria-label": "Close chat",
          "data-ocid": "chat.close_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center gap-4 px-6 py-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl select-none", children: "💬" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground", children: "Chat is Coming Soon" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs leading-relaxed", children: "We're building something powerful. Stay tuned." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2 mt-2 w-full max-w-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleGoBack,
            className: "flex-1 px-4 py-2 rounded-md text-sm font-medium bg-muted text-foreground hover:bg-muted/80 border border-border transition-colors",
            "data-ocid": "chat.go_back_button",
            children: "Go Back"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleNotify,
            disabled: notified,
            className: "flex-1 px-4 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors",
            "data-ocid": "chat.notify_button",
            children: notified ? "✓ Notified" : "Notify Me"
          }
        )
      ] })
    ] })
  ] });
}
export {
  Chat as default
};
