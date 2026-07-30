/**
 * useWordAudio — Web Speech API TTS hook
 * Speaks a word aloud using the browser's SpeechSynthesis API.
 * Prefers a natural-sounding female voice; falls back to the default voice.
 * Returns { speak, stop, speaking, supported }
 */
import { useState, useCallback, useEffect, useRef } from "react";

interface UseWordAudioReturn {
  speak: (word: string, rate?: number) => void;
  stop: () => void;
  speaking: boolean;
  supported: boolean;
}

export function useWordAudio(): UseWordAudioReturn {
  const [speaking, setSpeaking] = useState(false);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Preload voices (some browsers load them async)
  useEffect(() => {
    if (!supported) return;
    const load = () => window.speechSynthesis.getVoices();
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, [supported]);

  const getPreferredVoice = useCallback((): SpeechSynthesisVoice | null => {
    if (!supported) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    // Prefer natural-sounding English female voices
    const preferred = [
      "Samantha",       // macOS / iOS
      "Karen",          // macOS Australian
      "Moira",          // macOS Irish
      "Tessa",          // macOS South African
      "Google US English",
      "Microsoft Zira", // Windows
      "Microsoft Jenny",
    ];
    for (const name of preferred) {
      const v = voices.find(v => v.name.includes(name) && v.lang.startsWith("en"));
      if (v) return v;
    }
    // Fallback: any English voice
    return voices.find(v => v.lang.startsWith("en")) ?? voices[0] ?? null;
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback((word: string, rate = 0.85) => {
    if (!supported || !word.trim()) return;

    // Cancel any in-flight utterance
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(word.trim());
    utterance.rate = rate;
    utterance.pitch = 1.05;
    utterance.volume = 1;

    const voice = getPreferredVoice();
    if (voice) utterance.voice = voice;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    utteranceRef.current = utterance;
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [supported, getPreferredVoice]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel();
    };
  }, [supported]);

  return { speak, stop, speaking, supported };
}
