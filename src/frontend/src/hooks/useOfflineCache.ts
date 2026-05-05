import { useCallback, useEffect, useState } from "react";
import { useVaultStore } from "../store";

export function useOfflineCache() {
  const { cachedNotes, cachedFiles } = useVaultStore();
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const getCachedNotes = useCallback(() => cachedNotes, [cachedNotes]);
  const getCachedFiles = useCallback(() => cachedFiles, [cachedFiles]);

  return {
    isOnline,
    cachedNotes: getCachedNotes(),
    cachedFiles: getCachedFiles(),
    hasCachedData: cachedNotes.length > 0 || cachedFiles.length > 0,
  };
}
