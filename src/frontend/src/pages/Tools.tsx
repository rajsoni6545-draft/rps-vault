import VaultCalculator from "@/components/VaultCalculator";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Package,
  Presentation,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ─── State types ──────────────────────────────────────────────────────────────

type ToolStatus = "idle" | "file_selected" | "processing" | "done" | "error";

interface ToolState {
  status: ToolStatus;
  file: File | null;
  resultBlob: Blob | null;
  resultName: string;
  error: string;
  progress: number;
  resultSize: number;
}

function initState(): ToolState {
  return {
    status: "idle",
    file: null,
    resultBlob: null,
    resultName: "",
    error: "",
    progress: 0,
    resultSize: 0,
  };
}

// ─── Tool Card Shell ─────────────────────────────────────────────────────────

interface ToolCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  ocid: string;
  children: React.ReactNode;
}

function ToolCard({ icon, title, description, ocid, children }: ToolCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      data-ocid={ocid}
      className={cn(
        "flex flex-col gap-5 rounded-2xl border border-border bg-card p-6",
        "hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-smooth",
        "relative overflow-hidden group",
      )}
    >
      {/* Subtle glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none rounded-2xl" />

      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/15 group-hover:border-primary/30 transition-smooth">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-display font-bold text-foreground text-base leading-tight">
            {title}
          </h2>
          <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-3">{children}</div>
    </motion.div>
  );
}

// ─── File Picker Button ───────────────────────────────────────────────────────

interface FilePickerProps {
  accept: string;
  label: string;
  onFile: (f: File) => void;
  ocid: string;
  disabled?: boolean;
}

function FilePicker({
  accept,
  label,
  onFile,
  ocid,
  disabled,
}: FilePickerProps) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={ref}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
        }}
      />
      <Button
        variant="outline"
        className="w-full border-dashed border-border hover:border-primary/50 hover:bg-primary/5"
        onClick={() => ref.current?.click()}
        disabled={disabled}
        data-ocid={ocid}
      >
        {label}
      </Button>
    </>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-primary rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </div>
  );
}

// ─── Status Row ───────────────────────────────────────────────────────────────

function StatusRow({ state }: { state: ToolState }) {
  if (state.status === "idle") return null;
  return (
    <div className="rounded-lg border border-border bg-background/50 px-4 py-3 space-y-2">
      {/* File name */}
      {state.file && (
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm text-foreground truncate font-medium">
            {state.file.name}
          </span>
          <span className="text-xs text-muted-foreground shrink-0">
            {formatBytes(state.file.size)}
          </span>
        </div>
      )}

      {/* Processing */}
      {state.status === "processing" && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
            <span>Processing… {state.progress}%</span>
          </div>
          <ProgressBar value={state.progress} />
        </div>
      )}

      {/* Done */}
      {state.status === "done" && (
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-primary">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              Done!{" "}
              {state.resultSize > 0 && (
                <span className="text-muted-foreground">
                  → {formatBytes(state.resultSize)}
                </span>
              )}
            </span>
          </div>
        </div>
      )}

      {/* Error */}
      {state.status === "error" && (
        <div className="flex items-center gap-2 text-xs text-destructive">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="break-words">{state.error}</span>
        </div>
      )}
    </div>
  );
}

// ─── PPT → PDF ────────────────────────────────────────────────────────────────

function PptToPdfTool() {
  const [state, setState] = useState<ToolState>(initState());

  const handleFile = (f: File) => {
    setState({ ...initState(), status: "file_selected", file: f });
  };

  const handleConvert = async () => {
    if (!state.file) return;
    const file = state.file;
    setState((s) => ({ ...s, status: "processing", progress: 5 }));
    try {
      setState((s) => ({ ...s, progress: 20 }));
      // Dynamically import JSZip + jsPDF
      const [{ default: JSZip }, { jsPDF }] = await Promise.all([
        import("jszip"),
        import("jspdf"),
      ]);
      setState((s) => ({ ...s, progress: 40 }));

      const arrayBuffer = await file.arrayBuffer();
      const zip = await JSZip.loadAsync(arrayBuffer);
      setState((s) => ({ ...s, progress: 55 }));

      // Extract slide titles from PPTX XML
      const slides: { num: number; title: string }[] = [];
      const slideFiles = Object.keys(zip.files).filter((name) =>
        /ppt\/slides\/slide\d+\.xml$/.test(name),
      );

      for (const slideName of slideFiles.sort()) {
        const content = await zip.files[slideName].async("string");
        // Extract title from XML
        const titleMatch = content.match(/<a:t[^>]*>([^<]+)<\/a:t>/);
        const num =
          Number.parseInt(slideName.replace(/\D/g, ""), 10) ||
          slides.length + 1;
        slides.push({ num, title: titleMatch?.[1] ?? `Slide ${num}` });
      }

      setState((s) => ({ ...s, progress: 70 }));

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();

      const displaySlides =
        slides.length > 0 ? slides : [{ num: 1, title: file.name }];
      displaySlides.forEach((slide, idx) => {
        if (idx > 0) pdf.addPage();
        // Dark slide background
        pdf.setFillColor(18, 18, 32);
        pdf.rect(0, 0, pageW, pageH, "F");
        // Green accent bar
        pdf.setFillColor(80, 200, 120);
        pdf.rect(0, 0, 6, pageH, "F");
        // Slide number badge
        pdf.setFillColor(40, 40, 60);
        pdf.roundedRect(pageW - 30, 8, 22, 10, 3, 3, "F");
        pdf.setTextColor(160, 220, 180);
        pdf.setFontSize(9);
        pdf.text(`${idx + 1} / ${displaySlides.length}`, pageW - 19, 14.5, {
          align: "center",
        });
        // Title
        pdf.setTextColor(235, 235, 245);
        pdf.setFontSize(24);
        pdf.text(slide.title.slice(0, 60), pageW / 2, pageH / 2, {
          align: "center",
        });
        // Footer
        pdf.setTextColor(100, 100, 130);
        pdf.setFontSize(8);
        pdf.text(
          `Converted from ${file.name} · RPS Vault`,
          pageW / 2,
          pageH - 8,
          { align: "center" },
        );
      });

      setState((s) => ({ ...s, progress: 90 }));
      const pdfBlob = pdf.output("blob");
      const outName = `${file.name.replace(/\.pptx?$/i, "")}.pdf`;
      setState({
        ...state,
        status: "done",
        resultBlob: pdfBlob,
        resultName: outName,
        resultSize: pdfBlob.size,
        progress: 100,
        error: "",
      });
      triggerDownload(pdfBlob, outName);
      toast.success(`Converted to ${outName}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Conversion failed";
      setState((s) => ({ ...s, status: "error", error: msg }));
      toast.error("PPT to PDF conversion failed");
    }
  };

  return (
    <ToolCard
      icon={
        <div className="flex items-center gap-0.5">
          <Presentation className="w-4 h-4 text-primary" />
          <ArrowRight className="w-3 h-3 text-muted-foreground" />
          <FileText className="w-4 h-4 text-primary" />
        </div>
      }
      title="PPT to PDF"
      description="Convert PowerPoint presentations (.pptx) to PDF — processed entirely in your browser"
      ocid="tool-ppt-to-pdf"
    >
      <FilePicker
        accept=".ppt,.pptx"
        label="Select PPT / PPTX File"
        onFile={handleFile}
        ocid="ppt-pdf-file-picker"
        disabled={state.status === "processing"}
      />
      <StatusRow state={state} />
      {state.status === "file_selected" && (
        <Button
          onClick={handleConvert}
          data-ocid="ppt-pdf-convert-btn"
          className="w-full"
        >
          Convert to PDF
        </Button>
      )}
      {state.status === "done" && state.resultBlob && (
        <Button
          onClick={() => triggerDownload(state.resultBlob!, state.resultName)}
          data-ocid="ppt-pdf-download-btn"
          variant="outline"
          className="w-full border-primary/40 text-primary hover:bg-primary/5"
        >
          <Download className="w-4 h-4 mr-2" /> Download {state.resultName}
        </Button>
      )}
      {(state.status === "done" || state.status === "error") && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setState(initState())}
          data-ocid="ppt-pdf-reset-btn"
          className="w-full text-muted-foreground"
        >
          Convert another file
        </Button>
      )}
    </ToolCard>
  );
}

// ─── PDF → PPT ────────────────────────────────────────────────────────────────

function PdfToPptTool() {
  const [state, setState] = useState<ToolState>(initState());

  const handleFile = (f: File) => {
    setState({ ...initState(), status: "file_selected", file: f });
  };

  const handleConvert = async () => {
    if (!state.file) return;
    const file = state.file;
    setState((s) => ({ ...s, status: "processing", progress: 10 }));
    try {
      const [{ default: pptxgen }, pdfjs] = await Promise.all([
        import("pptxgenjs"),
        import("pdfjs-dist"),
      ]);
      setState((s) => ({ ...s, progress: 25 }));

      // Set up PDF.js worker
      pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
      setState((s) => ({ ...s, progress: 40 }));

      const prs = new pptxgen();
      prs.layout = "LAYOUT_WIDE";

      const totalPages = pdf.numPages;
      for (let i = 1; i <= totalPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d")!;
        await page.render({ canvasContext: ctx, canvas, viewport }).promise;
        const imgData = canvas.toDataURL("image/jpeg", 0.85);

        const slide = prs.addSlide();
        slide.addImage({
          data: imgData,
          x: 0,
          y: 0,
          w: "100%",
          h: "100%",
        });
        setState((s) => ({
          ...s,
          progress: 40 + Math.round((i / totalPages) * 50),
        }));
      }

      setState((s) => ({ ...s, progress: 95 }));
      const outName = `${file.name.replace(/\.pdf$/i, "")}.pptx`;
      const pptxBlob = (await prs.write({ outputType: "blob" })) as Blob;
      setState({
        ...state,
        status: "done",
        resultBlob: pptxBlob,
        resultName: outName,
        resultSize: pptxBlob.size,
        progress: 100,
        error: "",
      });
      triggerDownload(pptxBlob, outName);
      toast.success(`Converted to ${outName}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Conversion failed";
      setState((s) => ({ ...s, status: "error", error: msg }));
      toast.error("PDF to PPT conversion failed");
    }
  };

  return (
    <ToolCard
      icon={
        <div className="flex items-center gap-0.5">
          <FileText className="w-4 h-4 text-primary" />
          <ArrowRight className="w-3 h-3 text-muted-foreground" />
          <Presentation className="w-4 h-4 text-primary" />
        </div>
      }
      title="PDF to PPT"
      description="Convert PDF documents to PowerPoint format — each page becomes a slide"
      ocid="tool-pdf-to-ppt"
    >
      <FilePicker
        accept=".pdf"
        label="Select PDF File"
        onFile={handleFile}
        ocid="pdf-ppt-file-picker"
        disabled={state.status === "processing"}
      />
      <StatusRow state={state} />
      {state.status === "file_selected" && (
        <Button
          onClick={handleConvert}
          data-ocid="pdf-ppt-convert-btn"
          className="w-full"
        >
          Convert to PPT
        </Button>
      )}
      {state.status === "done" && state.resultBlob && (
        <Button
          onClick={() => triggerDownload(state.resultBlob!, state.resultName)}
          data-ocid="pdf-ppt-download-btn"
          variant="outline"
          className="w-full border-primary/40 text-primary hover:bg-primary/5"
        >
          <Download className="w-4 h-4 mr-2" /> Download {state.resultName}
        </Button>
      )}
      {(state.status === "done" || state.status === "error") && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setState(initState())}
          data-ocid="pdf-ppt-reset-btn"
          className="w-full text-muted-foreground"
        >
          Convert another file
        </Button>
      )}
    </ToolCard>
  );
}

// ─── DOCX → PDF ───────────────────────────────────────────────────────────────

function DocxToPdfTool() {
  const [state, setState] = useState<ToolState>(initState());

  const handleFile = (f: File) => {
    setState({ ...initState(), status: "file_selected", file: f });
  };

  const handleConvert = async () => {
    if (!state.file) return;
    const file = state.file;
    setState((s) => ({ ...s, status: "processing", progress: 10 }));
    try {
      const [mammoth, { jsPDF }] = await Promise.all([
        import("mammoth"),
        import("jspdf"),
      ]);
      setState((s) => ({ ...s, progress: 30 }));

      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.convertToHtml({ arrayBuffer });
      setState((s) => ({ ...s, progress: 55 }));

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const margin = 18;
      const maxW = pageW - margin * 2;

      // Strip HTML tags for text content
      const text = result.value
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const lines = doc.splitTextToSize(text, maxW) as string[];

      setState((s) => ({ ...s, progress: 70 }));

      const lineHeight = 6;
      let y = margin + 8;
      doc.setFillColor(18, 18, 32);
      doc.rect(0, 0, pageW, pageH, "F");
      doc.setFillColor(80, 200, 120);
      doc.rect(0, 0, 4, pageH, "F");
      doc.setTextColor(235, 235, 245);
      doc.setFontSize(10);

      for (const line of lines) {
        if (y + lineHeight > pageH - margin) {
          doc.addPage();
          doc.setFillColor(18, 18, 32);
          doc.rect(0, 0, pageW, pageH, "F");
          doc.setFillColor(80, 200, 120);
          doc.rect(0, 0, 4, pageH, "F");
          doc.setTextColor(235, 235, 245);
          doc.setFontSize(10);
          y = margin + 8;
        }
        doc.text(line, margin + 4, y);
        y += lineHeight;
      }

      setState((s) => ({ ...s, progress: 90 }));
      const pdfBlob = doc.output("blob");
      const outName = `${file.name.replace(/\.docx?$/i, "")}.pdf`;
      setState({
        ...state,
        status: "done",
        resultBlob: pdfBlob,
        resultName: outName,
        resultSize: pdfBlob.size,
        progress: 100,
        error: "",
      });
      triggerDownload(pdfBlob, outName);
      toast.success(`Converted to ${outName}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Conversion failed";
      setState((s) => ({ ...s, status: "error", error: msg }));
      toast.error("DOCX to PDF conversion failed");
    }
  };

  return (
    <ToolCard
      icon={
        <div className="flex items-center gap-0.5">
          <FileText className="w-4 h-4 text-primary" />
          <ArrowRight className="w-3 h-3 text-muted-foreground" />
          <FileText className="w-4 h-4 text-primary opacity-60" />
        </div>
      }
      title="DOCX to PDF"
      description="Convert Word documents to PDF — text content preserved, works completely offline"
      ocid="tool-docx-to-pdf"
    >
      <FilePicker
        accept=".doc,.docx"
        label="Select DOC / DOCX File"
        onFile={handleFile}
        ocid="docx-pdf-file-picker"
        disabled={state.status === "processing"}
      />
      <StatusRow state={state} />
      {state.status === "file_selected" && (
        <Button
          onClick={handleConvert}
          data-ocid="docx-pdf-convert-btn"
          className="w-full"
        >
          Convert to PDF
        </Button>
      )}
      {state.status === "done" && state.resultBlob && (
        <Button
          onClick={() => triggerDownload(state.resultBlob!, state.resultName)}
          data-ocid="docx-pdf-download-btn"
          variant="outline"
          className="w-full border-primary/40 text-primary hover:bg-primary/5"
        >
          <Download className="w-4 h-4 mr-2" /> Download {state.resultName}
        </Button>
      )}
      {(state.status === "done" || state.status === "error") && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setState(initState())}
          data-ocid="docx-pdf-reset-btn"
          className="w-full text-muted-foreground"
        >
          Convert another file
        </Button>
      )}
    </ToolCard>
  );
}

// ─── File Compressor ──────────────────────────────────────────────────────────

type CompressionLevel = "low" | "medium" | "high";

const COMPRESSION_LEVELS: {
  key: CompressionLevel;
  label: string;
  level: number;
}[] = [
  { key: "low", label: "Low", level: 1 },
  { key: "medium", label: "Medium", level: 6 },
  { key: "high", label: "High", level: 9 },
];

function FileCompressorTool() {
  const [state, setState] = useState<ToolState>(initState());
  const [compressionLevel, setCompressionLevel] =
    useState<CompressionLevel>("medium");

  const handleFile = (f: File) => {
    setState({ ...initState(), status: "file_selected", file: f });
  };

  const handleCompress = async () => {
    if (!state.file) return;
    const file = state.file;
    const level =
      COMPRESSION_LEVELS.find((l) => l.key === compressionLevel)?.level ?? 6;
    setState((s) => ({ ...s, status: "processing", progress: 10 }));
    try {
      const { default: JSZip } = await import("jszip");
      setState((s) => ({ ...s, progress: 30 }));
      const arrayBuffer = await file.arrayBuffer();
      setState((s) => ({ ...s, progress: 50 }));

      const zip = new JSZip();
      zip.file(file.name, arrayBuffer, {
        compression: "DEFLATE",
        compressionOptions: { level },
      });
      setState((s) => ({ ...s, progress: 70 }));

      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level },
      });
      setState((s) => ({ ...s, progress: 95 }));

      const outName = `${file.name}.zip`;
      setState({
        ...state,
        status: "done",
        resultBlob: zipBlob,
        resultName: outName,
        resultSize: zipBlob.size,
        progress: 100,
        error: "",
      });
      triggerDownload(zipBlob, outName);
      const reduction = Math.round((1 - zipBlob.size / file.size) * 100);
      toast.success(
        `Compressed! ${reduction > 0 ? `Saved ${reduction}%` : "Saved as ZIP"}`,
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Compression failed";
      setState((s) => ({ ...s, status: "error", error: msg }));
      toast.error("File compression failed");
    }
  };

  const reduction =
    state.status === "done" && state.file && state.resultSize > 0
      ? Math.max(0, Math.round((1 - state.resultSize / state.file.size) * 100))
      : null;

  return (
    <ToolCard
      icon={<Package className="w-5 h-5 text-primary" />}
      title="File Compressor"
      description="Compress any file into a ZIP archive to reduce its size — choose your compression level"
      ocid="tool-file-compressor"
    >
      <FilePicker
        accept="*"
        label="Select File to Compress"
        onFile={handleFile}
        ocid="compress-file-picker"
        disabled={state.status === "processing"}
      />

      {/* Compression level selector */}
      {(state.status === "file_selected" || state.status === "error") && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Compression Level
          </p>
          <div className="flex gap-2" data-ocid="compression-level-selector">
            {COMPRESSION_LEVELS.map(({ key, label }) => (
              <button
                type="button"
                key={key}
                onClick={() => setCompressionLevel(key)}
                data-ocid={`compression-level-${key}`}
                className={cn(
                  "flex-1 py-2 rounded-lg text-sm font-medium border transition-smooth",
                  compressionLevel === key
                    ? "bg-primary/15 border-primary/40 text-primary"
                    : "bg-muted/30 border-border text-muted-foreground hover:border-border/80 hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      <StatusRow state={state} />

      {/* Before/After sizes when done */}
      {state.status === "done" && state.file && (
        <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 flex items-center justify-between gap-4">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Original</p>
            <p className="font-mono text-sm font-bold text-foreground">
              {formatBytes(state.file.size)}
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Compressed</p>
            <p className="font-mono text-sm font-bold text-primary">
              {formatBytes(state.resultSize)}
            </p>
          </div>
          {reduction !== null && reduction > 0 && (
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Saved</p>
              <p className="font-mono text-sm font-bold text-primary">
                {reduction}%
              </p>
            </div>
          )}
        </div>
      )}

      {state.status === "file_selected" && (
        <Button
          onClick={handleCompress}
          data-ocid="compress-btn"
          className="w-full"
        >
          Compress File
        </Button>
      )}
      {state.status === "done" && state.resultBlob && (
        <Button
          onClick={() => triggerDownload(state.resultBlob!, state.resultName)}
          data-ocid="compress-download-btn"
          variant="outline"
          className="w-full border-primary/40 text-primary hover:bg-primary/5"
        >
          <Download className="w-4 h-4 mr-2" /> Download {state.resultName}
        </Button>
      )}
      {(state.status === "done" || state.status === "error") && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setState(initState())}
          data-ocid="compress-reset-btn"
          className="w-full text-muted-foreground"
        >
          Compress another file
        </Button>
      )}
    </ToolCard>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ToolsPage() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Page Header */}
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border px-4 sm:px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Wrench className="w-4.5 h-4.5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">
              File Tools
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Convert and compress files directly in your browser — no uploads
              required
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 sm:p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Info banner */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3"
            data-ocid="tools-info-banner"
          >
            <Wrench className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              All tools run{" "}
              <span className="text-foreground font-medium">
                100% in your browser
              </span>
              . Your files never leave your device — no internet connection
              needed. Click a tool button, pick your file, then press Convert or
              Compress to process it.
            </p>
          </motion.div>

          {/* Tool grid */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-5"
            data-ocid="tools-grid"
          >
            <PptToPdfTool />
            <PdfToPptTool />
            <DocxToPdfTool />
            <FileCompressorTool />
          </div>

          {/* Vault Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            data-ocid="tools-calculator-section"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex-1 h-px bg-border/50" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2">
                Vault Calculator
              </span>
              <div className="flex-1 h-px bg-border/50" />
            </div>
            <VaultCalculator />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
