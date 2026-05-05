import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Activity,
  BookMarked,
  BookOpen,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  FileText,
  FolderOpen,
  FolderTree,
  HardDrive,
  LogOut,
  Search,
  Shield,
  Star,
  Terminal,
  Trophy,
  Wrench,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { useAuth } from "../hooks/useAuth";
import { useStorageStats } from "../hooks/useBackend";

const coreNavItems = [
  { label: "Dashboard", href: "/vault", icon: Shield, exact: true },
  { label: "Notes", href: "/vault/notes", icon: FileText },
  { label: "Files", href: "/vault/files", icon: FolderOpen },
  { label: "Search", href: "/vault/search", icon: Search },
];

const moreNavItems = [
  { label: "Tools", href: "/vault/tools", icon: Wrench },
  { label: "Activity", href: "/vault/activity", icon: Activity },
];

const studyItems = [
  { label: "Study Planner", href: "/vault/study/planner", icon: CalendarDays },
  { label: "Tasks", href: "/vault/study/tasks", icon: CheckSquare },
  { label: "Organizer", href: "/vault/study/organizer", icon: FolderTree },
  { label: "Bookmarks", href: "/vault/study/bookmarks", icon: BookMarked },
  { label: "Quick Revision", href: "/vault/study/revision", icon: Zap },
  { label: "Leaderboard", href: "/vault/leaderboard", icon: Trophy },
  { label: "Formula Wall", href: "/vault/formulas", icon: BookOpen },
];

function formatBytes(bytes: bigint): string {
  const n = Number(bytes);
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function getStorageBarClass(pct: number): string {
  if (pct > 85) return "storage-bar-danger";
  if (pct > 65) return "storage-bar-high";
  if (pct > 40) return "storage-bar-mid";
  return "storage-bar-low";
}

// ── Reusable nav item ──────────────────────────────────────────────────────────

function NavLink({
  href,
  label,
  icon: Icon,
  exact,
  small,
  onClose,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  exact?: boolean;
  small?: boolean;
  onClose?: () => void;
}) {
  const location = useLocation();
  const isActive = exact
    ? location.pathname === href
    : location.pathname.startsWith(href);

  return (
    <Link
      to={href}
      onClick={onClose}
      data-ocid={`sidebar-nav-${label.toLowerCase().replace(/\s+/g, "-")}`}
      className={cn(
        "group flex items-center gap-3 px-3 rounded-lg text-sm cursor-pointer relative overflow-hidden",
        small ? "py-2" : "py-2.5",
        isActive
          ? "nav-item-active font-medium"
          : "transition-smooth hover:bg-primary/8",
      )}
      style={
        !isActive ? { color: "oklch(var(--sidebar-foreground))" } : undefined
      }
    >
      {!isActive && (
        <span
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg"
          style={{
            background:
              "linear-gradient(90deg, oklch(var(--primary)/0.06) 0%, transparent 100%)",
          }}
        />
      )}
      <Icon
        className={cn(
          "shrink-0 transition-smooth relative z-10",
          small ? "w-3.5 h-3.5" : "w-4 h-4",
          isActive
            ? "text-primary"
            : "text-muted-foreground group-hover:text-primary",
        )}
      />
      <span
        className={cn(
          "truncate relative z-10 transition-smooth",
          small && "text-xs",
          !isActive && "group-hover:text-foreground",
        )}
      >
        {label}
      </span>
      {isActive && (
        <ChevronRight className="w-3 h-3 ml-auto text-primary/60 relative z-10" />
      )}
    </Link>
  );
}

// ── Section header ─────────────────────────────────────────────────────────────

function SectionLabel({ label }: { label: string }) {
  return (
    <div className="pt-3 pb-1 px-3">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground/40 font-semibold">
        {label}
      </p>
    </div>
  );
}

interface SidebarProps {
  onClose?: () => void;
  onAdminClick: () => void;
  isAdminAuthed?: boolean;
}

export function Sidebar({
  onClose,
  onAdminClick,
  isAdminAuthed = false,
}: SidebarProps) {
  const { signOut } = useAuth();
  const { data: storage } = useStorageStats();
  const { adminRole } = useAdminAuth();
  // On mobile, advanced features are hidden until expanded
  const [moreExpanded, setMoreExpanded] = useState(false);
  const [studyExpanded, setStudyExpanded] = useState(false);

  const usedPct = storage
    ? Math.min(100, (Number(storage.used) / Number(storage.total)) * 100)
    : 0;

  // Only superadmin sees Admin Mode — completely absent from DOM for all other roles
  const isAdmin = adminRole === "superadmin";

  return (
    <aside
      className="flex flex-col h-full w-60 shrink-0 border-r"
      style={{
        background:
          "linear-gradient(180deg, oklch(var(--sidebar)) 0%, oklch(var(--sidebar)/0.97) 100%)",
        borderColor: "oklch(var(--sidebar-border))",
      }}
    >
      {/* Brand — vault logo cluster */}
      <div
        className="flex items-center gap-2.5 px-4 py-3.5 border-b"
        style={{ borderColor: "oklch(var(--sidebar-border))" }}
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 relative"
          style={{
            background:
              "linear-gradient(135deg, oklch(var(--primary)/0.2) 0%, oklch(var(--primary)/0.1) 100%)",
            border: "1px solid oklch(var(--primary)/0.35)",
            boxShadow:
              "0 0 12px oklch(var(--primary)/0.2), inset 0 1px 0 oklch(var(--primary)/0.1)",
          }}
        >
          <Shield className="w-4.5 h-4.5 text-primary" />
          <span
            className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-primary"
            style={{
              boxShadow: "0 0 4px oklch(var(--primary)/0.9)",
              animation: "badge-pulse 2.5s ease-in-out infinite",
            }}
          />
        </div>

        <div className="min-w-0">
          <span
            className="font-display font-bold text-sm tracking-wide block"
            style={{ color: "oklch(var(--sidebar-foreground))" }}
          >
            RPS Digital Vault
          </span>
          <span className="text-[10px] text-muted-foreground/60 font-mono tracking-widest uppercase">
            Secure Drive
          </span>
        </div>

        <Badge
          className="ml-auto badge-glow text-[9px] px-1.5 py-0 shrink-0"
          style={{ borderRadius: "4px" }}
        >
          v2
        </Badge>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
        {/* Core items — always visible */}
        {coreNavItems.map(({ label, href, icon, exact }) => (
          <NavLink
            key={href}
            href={href}
            label={label}
            icon={icon}
            exact={exact}
            onClose={onClose}
          />
        ))}

        {/* "More" section — collapsed on mobile, always open on desktop */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setMoreExpanded((v) => !v)}
            className="lg:hidden w-full flex items-center gap-2 px-3 py-1.5 text-[10px] uppercase tracking-widest text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            data-ocid="sidebar-more-toggle"
            aria-expanded={moreExpanded}
          >
            <span className="flex-1 text-left">More</span>
            <ChevronDown
              className={cn(
                "w-3 h-3 transition-transform duration-200",
                moreExpanded && "rotate-180",
              )}
            />
          </button>
          {/* Always visible on desktop */}
          <div className={cn(moreExpanded ? "block" : "hidden", "lg:block")}>
            {moreNavItems.map(({ label, href, icon }) => (
              <NavLink
                key={href}
                href={href}
                label={label}
                icon={icon}
                onClose={onClose}
              />
            ))}
          </div>
        </div>

        {/* Study Tools section — collapsible on mobile */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setStudyExpanded((v) => !v)}
            className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] uppercase tracking-widest text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors"
            data-ocid="sidebar-study-toggle"
            aria-expanded={studyExpanded}
          >
            <span className="flex-1 font-semibold text-left">Study Tools</span>
            <ChevronDown
              className={cn(
                "w-3 h-3 transition-transform duration-200",
                studyExpanded && "rotate-180",
              )}
            />
          </button>
          <div className={cn(studyExpanded ? "block" : "hidden", "lg:block")}>
            {studyItems.map(({ label, href, icon }) => (
              <NavLink
                key={href}
                href={href}
                label={label}
                icon={icon}
                small
                onClose={onClose}
              />
            ))}
          </div>
        </div>

        {/* Quick Access */}
        <SectionLabel label="Quick Access" />
        <Link
          to="/vault/notes"
          search={{ filter: "favorites", noteId: "" }}
          onClick={onClose}
          data-ocid="sidebar-nav-favorites"
          className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-smooth cursor-pointer relative overflow-hidden hover:bg-accent/8"
          style={{ color: "oklch(var(--sidebar-foreground))" }}
        >
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg"
            style={{
              background:
                "linear-gradient(90deg, oklch(var(--accent)/0.06) 0%, transparent 100%)",
            }}
          />
          <Star className="w-4 h-4 shrink-0 text-muted-foreground group-hover:text-accent transition-smooth relative z-10" />
          <span className="relative z-10 group-hover:text-foreground transition-smooth">
            Favorites
          </span>
        </Link>

        {/* System — Admin Mode only rendered for superadmin role */}
        <SectionLabel label="System" />

        {isAdmin && (
          <button
            type="button"
            onClick={() => {
              onClose?.();
              onAdminClick();
            }}
            data-ocid="sidebar-nav-admin"
            className="group w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm cursor-pointer relative overflow-hidden transition-all duration-200"
            style={{
              border: isAdminAuthed
                ? "1px solid rgba(0,255,128,0.2)"
                : "1px solid transparent",
              background: isAdminAuthed
                ? "rgba(0,255,128,0.04)"
                : "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = isAdminAuthed
                ? "rgba(0,255,128,0.08)"
                : "rgba(0,255,128,0.04)";
              e.currentTarget.style.borderColor = "rgba(0,255,128,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = isAdminAuthed
                ? "rgba(0,255,128,0.04)"
                : "transparent";
              e.currentTarget.style.borderColor = isAdminAuthed
                ? "rgba(0,255,128,0.2)"
                : "transparent";
            }}
          >
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,255,128,0.06) 0%, transparent 100%)",
              }}
            />
            <Terminal
              className="w-4 h-4 shrink-0 relative z-10 transition-smooth group-hover:scale-110"
              style={{
                color: isAdminAuthed
                  ? "rgba(0,255,128,0.8)"
                  : "oklch(var(--muted-foreground))",
                filter: isAdminAuthed
                  ? "drop-shadow(0 0 4px rgba(0,255,128,0.5))"
                  : "none",
              }}
            />
            <span
              className="relative z-10 font-mono text-xs tracking-wide transition-smooth"
              style={{
                color: isAdminAuthed
                  ? "rgba(0,255,128,0.85)"
                  : "oklch(var(--sidebar-foreground))",
                textShadow: isAdminAuthed
                  ? "0 0 8px rgba(0,255,128,0.35)"
                  : "none",
              }}
            >
              {isAdminAuthed ? "⚡ Admin Panel" : "🛠️ Admin Mode"}
            </span>
            {isAdminAuthed && (
              <span
                className="ml-auto w-1.5 h-1.5 rounded-full relative z-10"
                style={{
                  background: "rgba(0,255,128,0.8)",
                  boxShadow: "0 0 4px rgba(0,255,128,0.8)",
                  animation: "badge-pulse 2.5s ease-in-out infinite",
                }}
              />
            )}
          </button>
        )}
      </nav>

      {/* Storage bar */}
      <div
        className="px-4 py-3 border-t"
        style={{ borderColor: "oklch(var(--sidebar-border))" }}
      >
        <div className="flex items-center gap-2 mb-2">
          <HardDrive className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground font-medium">
            Storage
          </span>
          <span className="ml-auto text-xs text-muted-foreground font-mono">
            {storage
              ? `${formatBytes(storage.used)} / ${formatBytes(storage.total)}`
              : "0 B / 1 GB"}
          </span>
        </div>

        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ background: "oklch(var(--muted))" }}
        >
          <div
            className={cn(
              "h-full rounded-full transition-upload",
              getStorageBarClass(usedPct),
            )}
            style={{
              width: `${usedPct}%`,
              boxShadow:
                usedPct > 0
                  ? `0 0 6px oklch(${usedPct > 80 ? "0.55 0.22 25" : "0.72 0.18 142"}/0.5)`
                  : "none",
            }}
          />
        </div>

        {storage && (
          <div className="flex items-center justify-between mt-1.5">
            <p className="text-[10px] text-muted-foreground/50">
              {storage.fileCount.toString()} files
            </p>
            <p
              className={cn(
                "text-[10px] font-semibold",
                usedPct > 80 ? "text-destructive/70" : "text-primary/60",
              )}
            >
              {usedPct.toFixed(0)}%
            </p>
          </div>
        )}
      </div>

      {/* Sign out */}
      <div
        className="px-2 pb-3 border-t pt-2"
        style={{ borderColor: "oklch(var(--sidebar-border))" }}
      >
        <button
          type="button"
          onClick={signOut}
          data-ocid="sidebar-signout"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth cursor-pointer group"
        >
          <LogOut className="w-4 h-4 shrink-0 group-hover:scale-110 transition-smooth" />
          <span>Lock Vault</span>
        </button>
      </div>
    </aside>
  );
}
