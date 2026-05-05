/**
 * NoteAnalyzer — Client-side note analysis panel.
 * Analyzes note title + content to detect subject, type, tags, and suggestions.
 * Read-only; never modifies the note automatically.
 * Wrapped in SectionErrorBoundary so crashes here never affect the vault.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo } from "react";
import type { NotePublic } from "../types";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

// ─── Analysis logic ───────────────────────────────────────────────────────────

const SUBJECT_KEYWORDS: Record<string, string[]> = {
  Geography: [
    "map",
    "country",
    "continent",
    "river",
    "mountain",
    "climate",
    "latitude",
    "longitude",
    "region",
    "state",
  ],
  Biology: [
    "cell",
    "organism",
    "dna",
    "gene",
    "photosynthesis",
    "enzyme",
    "protein",
    "chromosome",
    "evolution",
    "species",
  ],
  Chemistry: [
    "element",
    "compound",
    "reaction",
    "atom",
    "molecule",
    "acid",
    "base",
    "bond",
    "formula",
    "periodic",
  ],
  Physics: [
    "force",
    "energy",
    "velocity",
    "acceleration",
    "mass",
    "gravity",
    "momentum",
    "wave",
    "electric",
    "magnetic",
  ],
  Maths: [
    "equation",
    "theorem",
    "proof",
    "integral",
    "derivative",
    "matrix",
    "vector",
    "angle",
    "triangle",
    "function",
  ],
  History: [
    "war",
    "century",
    "empire",
    "king",
    "queen",
    "revolution",
    "dynasty",
    "battle",
    "civilization",
    "ancient",
  ],
  Economics: [
    "market",
    "supply",
    "demand",
    "inflation",
    "gdp",
    "trade",
    "currency",
    "investment",
    "profit",
    "economy",
  ],
  English: [
    "grammar",
    "vocabulary",
    "poem",
    "essay",
    "paragraph",
    "sentence",
    "noun",
    "verb",
    "adjective",
    "literature",
  ],
};

function detectSubject(title: string, content: string): string {
  const text = `${title} ${content}`.toLowerCase();
  let best = "General";
  let bestCount = 0;
  for (const [subject, keywords] of Object.entries(SUBJECT_KEYWORDS)) {
    const count = keywords.filter((kw) => text.includes(kw)).length;
    if (count > bestCount) {
      bestCount = count;
      best = subject;
    }
  }
  return best;
}

function detectType(title: string, content: string): string {
  const t = title.toLowerCase();
  if (/textbook|book|chapter\s*\d+|unit\s*\d+/.test(t)) return "Textbook";
  if (/notes?|summary|revision|key\s*points/.test(t)) return "Notes";
  // Count short lines (bullet-style)
  const lines = content.split("\n").filter((l) => l.trim().length > 0);
  const shortLines = lines.filter((l) => l.trim().length < 80).length;
  if (lines.length > 3 && shortLines / lines.length > 0.6) return "Notes";
  return "Notes";
}

function generateTags(title: string, content: string): string[] {
  const tags: string[] = [];
  const text = content.toLowerCase();
  const titleLower = title.toLowerCase();
  if (/[=×÷]/.test(content)) tags.push("formula");
  if (/\b(1[89]\d{2}|20\d{2})\b/.test(content)) tags.push("dates");
  if (/is defined as|means|refers to/.test(text)) tags.push("definition");
  if (/chapter/.test(text)) tags.push("chapter");
  if (/important|key|main|critical/.test(titleLower)) tags.push("important");
  if (/figure|diagram|table/.test(text)) tags.push("diagram");
  return tags;
}

function getSuggestion(
  tags: string[],
  updatedAt: bigint,
): { label: string; color: string } | null {
  if (tags.includes("important") || tags.includes("formula")) {
    return {
      label: "🔥 High Priority",
      color: "text-orange-400 bg-orange-400/10 border-orange-400/30",
    };
  }
  const daysSince =
    (Date.now() - Number(updatedAt / 1_000_000n)) / (1000 * 60 * 60 * 24);
  if (daysSince >= 7) {
    return {
      label: "🔄 Revise This",
      color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
    };
  }
  if (daysSince < 1) {
    return {
      label: "✨ Recently Updated",
      color: "text-primary bg-primary/10 border-primary/30",
    };
  }
  return null;
}

// ─── Component ────────────────────────────────────────────────────────────────

interface NoteAnalyzerProps {
  note: NotePublic;
  onClose: () => void;
  onAcceptTags: (note: NotePublic, suggestedTags: string[]) => void;
}

function NoteAnalyzerInner({ note, onClose, onAcceptTags }: NoteAnalyzerProps) {
  const analysis = useMemo(() => {
    try {
      const subject = detectSubject(note.title, note.content);
      const type = detectType(note.title, note.content);
      const tags = generateTags(note.title, note.content);
      const suggestion = getSuggestion(tags, note.updatedAt);
      return { subject, type, tags, suggestion };
    } catch {
      return { subject: "General", type: "Notes", tags: [], suggestion: null };
    }
  }, [note]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-y-0 right-0 z-50 w-[min(340px,100vw)] bg-card border-l border-border shadow-2xl flex flex-col"
      data-ocid="note-analyzer.panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0 bg-card/95 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="text-base">🔍</span>
          <span className="font-display font-semibold text-sm text-foreground">
            Note Analysis
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Close analyzer"
          data-ocid="note-analyzer.close_button"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Note title */}
        <div className="p-3 bg-background/60 border border-border/60 rounded-lg">
          <p className="text-xs text-muted-foreground mb-1">Analyzing note</p>
          <p className="text-sm font-medium text-foreground line-clamp-2">
            {note.title}
          </p>
        </div>

        {/* Detected Subject */}
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Detected Subject
          </p>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/25 text-primary text-sm font-semibold">
              {analysis.subject}
            </span>
          </div>
        </div>

        {/* Detected Type */}
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Content Type
          </p>
          <Badge variant="secondary" className="text-xs px-3 py-1">
            {analysis.type}
          </Badge>
        </div>

        {/* Auto-generated Tags */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Auto-generated Tags
          </p>
          {analysis.tags.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {analysis.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full text-xs bg-accent/60 border border-accent text-accent-foreground font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground italic">
              No specific tags detected.
            </p>
          )}
        </div>

        {/* Priority Suggestion */}
        {analysis.suggestion && (
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Suggestion
            </p>
            <span
              className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-semibold border ${analysis.suggestion.color}`}
            >
              {analysis.suggestion.label}
            </span>
          </div>
        )}

        {/* Existing Tags vs Suggested */}
        {analysis.tags.length > 0 && (
          <div className="p-3 bg-muted/30 border border-border/60 rounded-lg space-y-2">
            <p className="text-xs text-muted-foreground">
              {note.tags.length > 0
                ? `Current tags: ${note.tags.join(", ")}`
                : "This note has no tags yet."}
            </p>
            <p className="text-xs text-primary/80">
              Suggested: {analysis.tags.join(", ")}
            </p>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="px-4 py-3 border-t border-border shrink-0 flex flex-col gap-2">
        {analysis.tags.length > 0 && (
          <Button
            className="w-full"
            size="sm"
            onClick={() => onAcceptTags(note, analysis.tags)}
            data-ocid="note-analyzer.accept_tags_button"
          >
            Accept Tags & Edit Note
          </Button>
        )}
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={onClose}
          data-ocid="note-analyzer.cancel_button"
        >
          Close
        </Button>
      </div>
    </motion.div>
  );
}

export function NoteAnalyzer(props: NoteAnalyzerProps) {
  return (
    <SectionErrorBoundary>
      <AnimatePresence>
        <NoteAnalyzerInner {...props} />
      </AnimatePresence>
    </SectionErrorBoundary>
  );
}
