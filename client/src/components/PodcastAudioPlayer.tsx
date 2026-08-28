import { useState } from "react";
import { Volume2 } from "lucide-react";

export default function PodcastAudioPlayer({ audioUrl, episodeTitle, onPlay }: { audioUrl?: string | null; episodeTitle: string; onPlay?: () => void }) {
  const [hasPlayed, setHasPlayed] = useState(false);
  if (!audioUrl) return null;
  return <div className="mt-6 rounded-xl border border-teal-100 bg-teal-50 p-4">
    <p className="mb-2 flex items-center gap-2 text-sm font-bold text-teal-900"><Volume2 className="h-4 w-4"/>Listen here</p>
    <audio controls preload="metadata" className="w-full" aria-label={`Play ${episodeTitle}`} onPlay={() => { if (!hasPlayed) { setHasPlayed(true); onPlay?.(); } }}>
      <source src={audioUrl} type="audio/mpeg" />
      Your browser does not support audio playback. Use the publisher link below.
    </audio>
    <p className="mt-2 text-xs leading-5 text-teal-900">Audio is streamed directly from the publisher’s public feed; AbilityVillage does not host a copy.</p>
  </div>;
}
