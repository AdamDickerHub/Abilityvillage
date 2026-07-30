/**
 * PlayWordButton — plays a word aloud via Web Speech API TTS.
 * Shows a speaker icon; animates while speaking; graceful fallback if unsupported.
 */
import { useWordAudio } from "@/hooks/useWordAudio";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlayWordButtonProps {
  word: string;
  /** Speech rate: 0.5 (slow) – 1.5 (fast). Default 0.85 for clear articulation. */
  rate?: number;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Extra class names */
  className?: string;
  /** Tooltip label override */
  label?: string;
}

export function PlayWordButton({
  word,
  rate = 0.85,
  size = "md",
  className,
  label,
}: PlayWordButtonProps) {
  const { speak, stop, speaking, supported } = useWordAudio();

  if (!supported) {
    return (
      <span
        title="Text-to-speech not supported in this browser"
        className={cn(
          "inline-flex items-center justify-center rounded-full opacity-30 cursor-not-allowed",
          size === "sm" && "w-6 h-6",
          size === "md" && "w-8 h-8",
          size === "lg" && "w-10 h-10",
          className
        )}
      >
        <VolumeX className={cn(size === "sm" ? "w-3 h-3" : size === "md" ? "w-4 h-4" : "w-5 h-5")} />
      </span>
    );
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (speaking) {
      stop();
    } else {
      speak(word, rate);
    }
  };

  const tooltip = label ?? (speaking ? `Stop playing "${word}"` : `Play "${word}"`);

  return (
    <button
      type="button"
      onClick={handleClick}
      title={tooltip}
      aria-label={tooltip}
      className={cn(
        "inline-flex items-center justify-center rounded-full transition-all duration-150",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
        size === "sm" && "w-6 h-6",
        size === "md" && "w-8 h-8",
        size === "lg" && "w-10 h-10",
        speaking
          ? "bg-teal-100 text-teal-700 hover:bg-teal-200 focus-visible:ring-teal-400"
          : "bg-gray-100 text-gray-500 hover:bg-teal-50 hover:text-teal-600 focus-visible:ring-teal-400",
        "active:scale-95",
        className
      )}
    >
      <Volume2
        className={cn(
          size === "sm" ? "w-3 h-3" : size === "md" ? "w-4 h-4" : "w-5 h-5",
          speaking && "animate-pulse"
        )}
      />
    </button>
  );
}
