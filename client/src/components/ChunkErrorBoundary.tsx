/**
 * ChunkErrorBoundary — catches "Failed to fetch dynamically imported module"
 * errors that occur when a stale deployment leaves old chunk hashes in the
 * browser cache. On catching such an error it performs a single hard reload
 * to fetch the latest bundle. Any other error is re-thrown to the nearest
 * parent error boundary.
 */
import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** Optional fallback to show while reloading (defaults to null — blank) */
  reloadingFallback?: ReactNode;
}

interface State {
  hasError: boolean;
  isChunkError: boolean;
}

function isChunkLoadError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const msg = error.message.toLowerCase();
  return (
    msg.includes("failed to fetch dynamically imported module") ||
    msg.includes("loading chunk") ||
    msg.includes("loading css chunk") ||
    msg.includes("dynamically imported module")
  );
}

export class ChunkErrorBoundary extends Component<Props, State> {
  private reloadAttempted = false;

  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, isChunkError: false };
  }

  static getDerivedStateFromError(error: unknown): State {
    return {
      hasError: true,
      isChunkError: isChunkLoadError(error),
    };
  }

  componentDidCatch(error: unknown) {
    if (isChunkLoadError(error) && !this.reloadAttempted) {
      this.reloadAttempted = true;
      // Small delay so the browser doesn't loop-reload if the server is down
      setTimeout(() => window.location.reload(), 300);
    }
  }

  render() {
    if (this.state.hasError && this.state.isChunkError) {
      return this.props.reloadingFallback ?? (
        <div className="w-full h-64 rounded-2xl bg-gray-100 flex items-center justify-center">
          <div className="flex items-center gap-2 text-gray-400 text-sm animate-pulse">
            <span>🔄</span> Refreshing…
          </div>
        </div>
      );
    }
    // Non-chunk errors bubble up
    if (this.state.hasError) throw new Error("Non-chunk render error");
    return this.props.children;
  }
}

export default ChunkErrorBoundary;
