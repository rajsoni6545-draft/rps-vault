import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  Download,
  FileText,
  FolderOpen,
  Loader2,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useDownloadFile, useItemByToken } from "../hooks/useBackend";

export default function SharePage() {
  const { token } = useParams({ strict: false }) as { token: string };
  const { data, isLoading } = useItemByToken(token ?? "");
  const downloadFile = useDownloadFile();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!data || data.type !== "file") return;
    const file = data.data;
    setIsDownloading(true);
    try {
      toast.loading(`Downloading ${file.name}…`, { id: "share-dl" });
      await downloadFile.mutateAsync({
        id: file.id,
        name: file.name,
        fileType: file.fileType,
        publicUrl: file.publicUrl,
      });
      toast.success(`Downloaded ${file.name}`, { id: "share-dl" });
    } catch {
      toast.error("Download failed. Please try again.", { id: "share-dl" });
    } finally {
      setIsDownloading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-2xl space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="w-14 h-14 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center justify-center">
          <AlertCircle className="w-6 h-6 text-destructive" />
        </div>
        <h2 className="font-display text-xl font-bold text-foreground">
          Item Not Found
        </h2>
        <p className="text-muted-foreground text-sm max-w-xs">
          This shared link is invalid or has been revoked.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
          {data.type === "note" ? (
            <FileText className="w-5 h-5 text-primary" />
          ) : (
            <FolderOpen className="w-5 h-5 text-primary" />
          )}
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">
            {data.type === "note" ? data.data.title : data.data.name}
          </h2>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Shield className="w-3 h-3" /> Shared from RPS Vault
          </p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5">
        {data.type === "note" ? (
          <pre className="whitespace-pre-wrap text-sm text-foreground font-body leading-relaxed">
            {data.data.content}
          </pre>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                File:{" "}
                <span className="text-foreground font-medium">
                  {data.data.name}
                </span>
              </p>
              <p className="text-sm text-muted-foreground">
                Type:{" "}
                <span className="text-foreground font-medium uppercase">
                  {data.data.fileType}
                </span>
              </p>
              <p className="text-sm text-muted-foreground">
                Size:{" "}
                <span className="text-foreground font-medium">
                  {(Number(data.data.size) / 1024 / 1024).toFixed(2)} MB
                </span>
              </p>
            </div>

            {/* Prominent download button */}
            <Button
              onClick={handleDownload}
              disabled={isDownloading}
              className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="share-download-btn"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Downloading…
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Download File
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
