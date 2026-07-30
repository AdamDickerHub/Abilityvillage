/**
 * PlayWordButton — plays a word aloud via Web Speech API TTS.
 * Includes a gear icon that opens a settings popover for rate, pitch, and voice selection.
 * All settings are persisted to localStorage under "speech-tts-prefs".
 */
import { useWordAudio } from "@/hooks/useWordAudio";
import { Volume2, VolumeX, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const PREFS_KEY = "speech-tts-prefs";

interface TtsPrefs {
  rate: number;
  pitch: number;
  voiceName: string;
}

function loadPrefs(): TtsPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) return { rate: 0.85, pitch: 1.05, voiceName: "", ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return { rate: 0.85, pitch: 1.05, voiceName: "" };
}

function savePrefs(prefs: TtsPrefs) {
  try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch { /* ignore */ }
}

interface PlayWordButtonProps {
  word: string;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Extra class names */
  className?: string;
  /** Tooltip label override */
  label?: string;
  /** Whether to show the gear settings button (default: true) */
  showSettings?: boolean;
}

export function PlayWordButton({
  word,
  size = "md",
  className,
  label,
  showSettings = true,
}: PlayWordButtonProps) {
  const { speak, stop, speaking, supported, voices } = useWordAudio();
  const [prefs, setPrefs] = useState<TtsPrefs>(loadPrefs);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;

  // Persist whenever prefs change
  useEffect(() => { savePrefs(prefs); }, [prefs]);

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

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (speaking) {
      stop();
    } else {
      const p = prefsRef.current;
      speak(word, p.rate, p.pitch, p.voiceName || undefined);
    }
  };

  const tooltip = label ?? (speaking ? `Stop playing "${word}"` : `Play "${word}"`);

  // Filter to English voices only for the selector
  const englishVoices = voices.filter(v => v.lang.startsWith("en"));

  const iconSize = size === "sm" ? "w-3 h-3" : size === "md" ? "w-4 h-4" : "w-5 h-5";
  const btnSize = size === "sm" ? "w-6 h-6" : size === "md" ? "w-8 h-8" : "w-10 h-10";

  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} onClick={e => e.stopPropagation()}>
      {/* Play / Stop button */}
      <button
        type="button"
        onClick={handlePlay}
        title={tooltip}
        aria-label={tooltip}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-all duration-150",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
          btnSize,
          speaking
            ? "bg-teal-100 text-teal-700 hover:bg-teal-200 focus-visible:ring-teal-400"
            : "bg-gray-100 text-gray-500 hover:bg-teal-50 hover:text-teal-600 focus-visible:ring-teal-400",
          "active:scale-95"
        )}
      >
        <Volume2 className={cn(iconSize, speaking && "animate-pulse")} />
      </button>

      {/* Settings gear */}
      {showSettings && (
        <Popover open={settingsOpen} onOpenChange={setSettingsOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              title="Voice settings"
              aria-label="Voice settings"
              className={cn(
                "inline-flex items-center justify-center rounded-full transition-all duration-150",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-teal-400",
                "w-5 h-5 bg-transparent text-gray-400 hover:text-teal-600 hover:bg-teal-50",
                "active:scale-95",
                settingsOpen && "text-teal-600 bg-teal-50"
              )}
            >
              <Settings2 className="w-3 h-3" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            className="w-72 p-4 space-y-4"
            side="bottom"
            align="start"
            onClick={e => e.stopPropagation()}
          >
            <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Voice Settings</p>

            {/* Rate slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-xs text-gray-600">Speed</Label>
                <span className="text-xs font-medium text-teal-700">{prefs.rate.toFixed(2)}×</span>
              </div>
              <Slider
                min={0.5}
                max={1.5}
                step={0.05}
                value={[prefs.rate]}
                onValueChange={([v]) => setPrefs(p => ({ ...p, rate: v }))}
                className="w-full"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>0.5× (slow)</span>
                <span>1.0× (normal)</span>
                <span>1.5× (fast)</span>
              </div>
            </div>

            {/* Pitch slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-xs text-gray-600">Pitch</Label>
                <span className="text-xs font-medium text-teal-700">{prefs.pitch.toFixed(2)}</span>
              </div>
              <Slider
                min={0.5}
                max={1.5}
                step={0.05}
                value={[prefs.pitch]}
                onValueChange={([v]) => setPrefs(p => ({ ...p, pitch: v }))}
                className="w-full"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>Lower</span>
                <span>Normal</span>
                <span>Higher</span>
              </div>
            </div>

            {/* Voice selector */}
            {englishVoices.length > 0 && (
              <div className="space-y-1.5">
                <Label className="text-xs text-gray-600">Voice</Label>
                <Select
                  value={prefs.voiceName || "__default__"}
                  onValueChange={v => setPrefs(p => ({ ...p, voiceName: v === "__default__" ? "" : v }))}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Auto (recommended)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__default__">Auto (recommended)</SelectItem>
                    {englishVoices.map(v => (
                      <SelectItem key={v.name} value={v.name}>
                        {v.name} ({v.lang})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Preview button */}
            <button
              type="button"
              onClick={() => {
                const p = prefsRef.current;
                speak(word, p.rate, p.pitch, p.voiceName || undefined);
              }}
              className="w-full text-xs font-medium py-1.5 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors"
            >
              Preview with "{word}"
            </button>
          </PopoverContent>
        </Popover>
      )}
    </span>
  );
}
