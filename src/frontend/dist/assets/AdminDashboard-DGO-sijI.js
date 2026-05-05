const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AdminDashboardContent-COdC8qYf.js","assets/index-DejwtqRQ.js","assets/index-VzmBhSRu.css"])))=>i.map(i=>d[i]);
import { b as useAdminAuth, r as reactExports, j as jsxRuntimeExports, m as motion, an as __vitePreload } from "./index-DejwtqRQ.js";
const AdminDashboardContent = reactExports.lazy(
  () => __vitePreload(() => import("./AdminDashboardContent-COdC8qYf.js"), true ? __vite__mapDeps([0,1,2]) : void 0).then((m) => ({ default: m.AdminDashboardContent })).catch(() => ({
    // If the module fails to load, render a safe fallback
    default: function FallbackContent() {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center space-y-3 p-6 rounded-lg",
          style: {
            background: "rgba(0,0,0,0.4)",
            border: "1px solid rgba(255,160,0,0.2)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-mono text-sm",
                style: { color: "rgba(255,160,0,0.8)" },
                children: "⚠ Admin panel unavailable"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-mono text-xs",
                style: { color: "rgba(255,255,255,0.3)" },
                children: "Section could not be loaded. Core vault remains unaffected."
              }
            )
          ]
        }
      ) });
    }
  }))
);
function DashboardLoader() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-1.5", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "w-2 h-2 rounded-full",
        style: {
          background: "rgba(0,255,128,0.7)",
          boxShadow: "0 0 6px rgba(0,255,128,0.4)",
          animation: "thinking-dot 1.2s ease-in-out infinite",
          animationDelay: `${i * 0.2}s`
        }
      },
      i
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "font-mono text-xs tracking-widest uppercase",
        style: { color: "rgba(0,255,128,0.4)" },
        children: "Loading admin modules..."
      }
    )
  ] }) });
}
class AdminErrorBoundary extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.error("[Admin] panel error caught:", error);
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center space-y-3 p-6 rounded-lg",
          style: {
            background: "rgba(0,0,0,0.4)",
            border: "1px solid rgba(255,160,0,0.2)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-mono text-sm",
                style: { color: "rgba(255,160,0,0.8)" },
                children: "⚠ Admin panel unavailable"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-mono text-xs",
                style: { color: "rgba(255,255,255,0.3)" },
                children: "A render error occurred. Core vault is unaffected."
              }
            )
          ]
        }
      ) });
    }
    return this.props.children;
  }
}
function AdminDashboard({ role, onLogout }) {
  const { hasPermission } = useAdminAuth();
  const isSuperAdmin = role === "superadmin";
  reactExports.useEffect(() => {
    const handle = (e) => {
      if (e.key === "Escape") onLogout();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [onLogout]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.2 },
      className: "fixed inset-0 z-[400] flex flex-col",
      style: {
        background: "linear-gradient(180deg, rgba(4,8,18,0.99) 0%, rgba(2,5,12,1) 100%)"
      },
      "data-ocid": "admin-dashboard.panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 left-0 right-0 h-px pointer-events-none z-10",
            style: {
              background: "linear-gradient(90deg, transparent 5%, rgba(0,255,128,0.55) 35%, rgba(0,160,255,0.55) 65%, transparent 95%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "shrink-0 flex items-center gap-3 px-4 sm:px-6 h-14 border-b",
            style: {
              borderColor: "rgba(0,255,128,0.12)",
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(16px)"
            },
            "data-ocid": "admin-dashboard.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "w-2 h-2 rounded-full shrink-0",
                  style: {
                    background: "#00ff80",
                    boxShadow: "0 0 8px rgba(0,255,128,0.8)",
                    animation: "badge-pulse 2s ease-in-out infinite"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-mono font-bold text-sm tracking-widest uppercase leading-none",
                    style: {
                      color: "rgba(0,255,128,0.9)",
                      textShadow: "0 0 12px rgba(0,255,128,0.3)"
                    },
                    children: "⚡ Admin Terminal"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-mono text-[10px] mt-0.5",
                    style: { color: "rgba(255,255,255,0.25)" },
                    children: "RPS Digital Vault · Session active"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "ml-auto px-3 py-1 rounded-full font-mono text-xs font-bold tracking-widest uppercase shrink-0",
                  style: {
                    background: isSuperAdmin ? "rgba(0,255,128,0.1)" : "rgba(0,160,255,0.1)",
                    border: isSuperAdmin ? "1px solid rgba(0,255,128,0.3)" : "1px solid rgba(0,160,255,0.3)",
                    color: isSuperAdmin ? "rgba(0,255,128,0.85)" : "rgba(0,200,255,0.85)",
                    boxShadow: isSuperAdmin ? "0 0 10px rgba(0,255,128,0.1)" : "0 0 10px rgba(0,160,255,0.1)"
                  },
                  "data-ocid": "admin-dashboard.panel",
                  children: isSuperAdmin ? "👑 Super Admin" : "🛠 Moderator"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onLogout,
                  "data-ocid": "admin-dashboard.close_button",
                  "aria-label": "Exit admin dashboard",
                  className: "px-3 py-1.5 font-mono text-xs font-bold tracking-widest uppercase rounded-lg transition-all duration-200 ml-2 shrink-0",
                  style: {
                    background: "rgba(255,60,60,0.07)",
                    border: "1px solid rgba(255,60,60,0.2)",
                    color: "rgba(255,80,80,0.7)"
                  },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.background = "rgba(255,60,60,0.14)";
                    e.currentTarget.style.borderColor = "rgba(255,60,60,0.4)";
                    e.currentTarget.style.color = "rgba(255,100,100,0.9)";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.background = "rgba(255,60,60,0.07)";
                    e.currentTarget.style.borderColor = "rgba(255,60,60,0.2)";
                    e.currentTarget.style.color = "rgba(255,80,80,0.7)";
                  },
                  children: "✕ Exit"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AdminErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardLoader, {}), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          AdminDashboardContent,
          {
            role,
            hasPermission,
            isSuperAdmin
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 left-0 right-0 h-px pointer-events-none",
            style: {
              background: "linear-gradient(90deg, transparent, rgba(0,160,255,0.25) 50%, transparent)"
            }
          }
        )
      ]
    },
    "admin-dashboard"
  );
}
export {
  AdminDashboard
};
