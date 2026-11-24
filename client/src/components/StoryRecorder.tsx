import { useEffect, useRef, useState } from "react";
import { Mic, Video, Upload, Square, Circle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export type StoryMedia = { blob: Blob; mime: string; name: string };
export const STORY_MAX_BYTES = 25 * 1024 * 1024;
const MAX_RECORDING_SECONDS = 300;
const AUDIO_TYPES = ["audio/webm", "audio/ogg", "audio/mpeg", "audio/mp4", "audio/wav"];
const VIDEO_TYPES = ["video/webm", "video/mp4", "video/quicktime"];

export default function StoryRecorder({ format, media, onChange, onBusyChange }: {
  format: "audio" | "video"; media: StoryMedia | null;
  onChange: (value: StoryMedia | null) => void; onBusyChange: (busy: boolean) => void;
}) {
  const stream = useRef<MediaStream | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const liveVideo = useRef<HTMLVideoElement | null>(null);
  const elapsedTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const chunks = useRef<Blob[]>([]);
  const alive = useRef(true);
  const canceled = useRef(false);
  const enabling = useRef(false);
  const [deviceReady, setDeviceReady] = useState(false);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [requesting, setRequesting] = useState(false);
  const change = useRef(onChange);
  const busy = useRef(onBusyChange);
  change.current = onChange; busy.current = onBusyChange;

  const stopTracks = () => {
    if (elapsedTimer.current) clearInterval(elapsedTimer.current);
    elapsedTimer.current = null;
    stream.current?.getTracks().forEach(track => track.stop());
    stream.current = null;
    if (liveVideo.current) liveVideo.current.srcObject = null;
  };
  const stopRecording = () => {
    if (recorder.current?.state === "recording") recorder.current.stop();
    stopTracks();
    setDeviceReady(false); setRecording(false); busy.current(false);
  };
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false; canceled.current = true;
      if (recorder.current?.state === "recording") recorder.current.stop();
      stopTracks(); busy.current(false);
    };
  }, []);
  useEffect(() => {
    if (!media) { setPreviewUrl(""); return; }
    const url = URL.createObjectURL(media.blob);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [media]);
  useEffect(() => {
    if (deviceReady && liveVideo.current && stream.current) liveVideo.current.srcObject = stream.current;
  }, [deviceReady]);

  const enableDevice = async () => {
    if (enabling.current) return;
    enabling.current = true; setRequesting(true); setError("");
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        throw new Error("unavailable");
      }
      const next = await navigator.mediaDevices.getUserMedia({
        audio: true, video: format === "video" ? { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" } : false,
      });
      if (!alive.current) { next.getTracks().forEach(track => track.stop()); return; }
      stopTracks(); stream.current = next;
      setDeviceReady(true); busy.current(true);
    } catch {
      if (alive.current) setError("Device access is unavailable or was not allowed. You can upload a recording instead, or choose Write your story. Nothing has been recorded.");
    } finally {
      enabling.current = false;
      if (alive.current) setRequesting(false);
    }
  };
  const startRecording = () => {
    if (!stream.current || recording) return;
    setError(""); chunks.current = []; canceled.current = false;
    const choices = format === "audio" ? ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"] : ["video/webm;codecs=vp8,opus", "video/mp4", "video/webm"];
    const mimeType = choices.find(type => MediaRecorder.isTypeSupported(type));
    try {
      const next = new MediaRecorder(stream.current, { ...(mimeType ? { mimeType } : {}), ...(format === "video" ? { videoBitsPerSecond: 600000 } : {}), audioBitsPerSecond: 64000 });
      recorder.current = next;
      let bytes = 0;
      next.ondataavailable = event => {
        if (event.data.size) { chunks.current.push(event.data); bytes += event.data.size; }
        if (bytes > STORY_MAX_BYTES && next.state === "recording") stopRecording();
      };
      next.onerror = () => {
        canceled.current = true; stopRecording();
        if (alive.current) setError("The recording could not be completed. Please try again or upload a file.");
      };
      next.onstop = () => {
        stopTracks();
        if (!alive.current || canceled.current) { chunks.current = []; return; }
        const mime = (next.mimeType || mimeType || `${format}/webm`).split(";")[0];
        const blob = new Blob(chunks.current, { type: mime }); chunks.current = [];
        setRecording(false); setDeviceReady(false); busy.current(false);
        if (blob.size === 0 || blob.size > STORY_MAX_BYTES) {
          setError("This recording is empty or larger than 25 MB. Please make a shorter recording."); return;
        }
        change.current({ blob, mime, name: "Your recording" });
      };
      next.start(1000); setSeconds(0); setRecording(true);
      const started = Date.now();
      elapsedTimer.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - started) / 1000);
        if (alive.current) setSeconds(elapsed);
        if (elapsed >= MAX_RECORDING_SECONDS) stopRecording();
      }, 250);
    } catch {
      stopTracks(); setDeviceReady(false); busy.current(false);
      setError("Your browser cannot record in this format. You can upload a file or choose Write your story.");
    }
  };
  const useFile = (file: File | undefined) => {
    if (!file) return;
    setError("");
    const allowed = format === "audio" ? AUDIO_TYPES : VIDEO_TYPES;
    const originalMime = file.type.split(";")[0].toLowerCase();
    const mime = ({ "audio/x-m4a": "audio/mp4", "audio/x-wav": "audio/wav", "audio/wave": "audio/wav", "audio/mp3": "audio/mpeg" } as Record<string, string>)[originalMime] ?? originalMime;
    if (!allowed.includes(mime)) {
      setError(format === "audio" ? "Choose an MP3, WAV, OGG, M4A or WebM audio file." : "Choose an MP4, MOV or WebM video file."); return;
    }
    if (!file.size || file.size > STORY_MAX_BYTES) { setError("Choose a recording no larger than 25 MB."); return; }
    stopTracks(); setDeviceReady(false); busy.current(false);
    change.current({ blob: file, mime, name: file.name });
  };
  return <div className="space-y-5">
    <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 text-white shadow-xl shadow-slate-950/10">
      <div data-testid="story-recording-stage" role="region" aria-label={format === "video" ? "Video recording screen" : "Audio recording screen"} className={`relative flex w-full min-w-0 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_#163f50_0%,_#071421_75%)] ${format === "video" ? "aspect-[4/3] min-h-64 sm:aspect-video sm:min-h-80" : "min-h-64 sm:min-h-80"}`}>
        {previewUrl ? format === "video" ? <video aria-label="Review your video" controls playsInline preload="metadata" src={previewUrl} className="absolute inset-0 h-full w-full bg-slate-950 object-contain" /> : <div className="flex w-full flex-col items-center gap-5 p-6"><Mic aria-hidden="true" className="h-16 w-16 text-teal-200" /><audio aria-label="Review your audio" controls preload="metadata" src={previewUrl} className="w-full max-w-2xl" /></div>
          : deviceReady && format === "video" ? <video ref={liveVideo} aria-label="Live camera preview, not submitted" autoPlay muted playsInline className="absolute inset-0 h-full w-full bg-slate-950 object-contain" /> : <div className="flex flex-col items-center gap-4 px-5 py-6 text-center sm:gap-6 sm:p-10">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-teal-200/30 bg-teal-200/5 sm:h-24 sm:w-24">{format === "audio" ? <Mic aria-hidden="true" className="h-8 w-8 text-teal-200 sm:h-12 sm:w-12" /> : <Video aria-hidden="true" className="h-8 w-8 text-teal-200 sm:h-12 sm:w-12" />}</span>
          <p className="font-serif text-2xl sm:text-4xl">{recording ? "Your voice, in your own words." : deviceReady ? "Microphone on. Not recording yet." : format === "video" ? "Your camera is off." : "Your microphone is off."}</p>
          <p className="max-w-md text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">{deviceReady ? "You choose when recording starts." : "No device access is requested until you choose to enable it."}</p>
        </div>}
      </div>
      {media && <p className="max-w-full break-all px-5 py-3 text-sm text-slate-200">{media.name} · {(media.blob.size / 1024 / 1024).toFixed(1)} MB · not sent</p>}
      <p role="status" aria-live="polite" className={`px-5 py-3 text-sm font-semibold ${recording ? "bg-red-900 text-white" : "bg-teal-950 text-teal-100"}`}>{recording ? `Recording · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")} / 5:00` : media ? "Ready to review. This file is still only on your device." : deviceReady ? "Device enabled · recording has not started" : "Nothing is being recorded or uploaded."}</p>
    </div>
    <div className="flex flex-wrap items-center justify-center gap-3">
      {!media && !deviceReady && <Button type="button" size="lg" disabled={requesting} onClick={enableDevice} className="bg-teal-700 text-white hover:bg-teal-800">{requesting ? "Waiting for permission…" : format === "video" ? "Enable camera & microphone" : "Enable microphone"}</Button>}
      {deviceReady && !recording && <><Button type="button" size="lg" onClick={startRecording} className="bg-teal-700 text-white hover:bg-teal-800"><Circle aria-hidden="true" className="h-4 w-4" />Start recording</Button><Button type="button" size="lg" variant="outline" onClick={() => { stopTracks(); setDeviceReady(false); busy.current(false); }}>Turn device off</Button></>}
      {recording && <Button type="button" size="lg" onClick={stopRecording} className="bg-red-800 text-white hover:bg-red-900"><Square aria-hidden="true" className="h-4 w-4" />Stop recording</Button>}
      {media && <Button type="button" variant="outline" size="lg" onClick={() => change.current(null)}><Trash2 aria-hidden="true" className="h-4 w-4" />Discard recording / retake</Button>}
      {!deviceReady && !recording && !media && <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 focus-within:ring-2 focus-within:ring-teal-700"><Upload aria-hidden="true" className="h-4 w-4" />Upload {format === "audio" ? "audio" : "video"}<input aria-label={`Upload ${format}`} type="file" accept={(format === "audio" ? [...AUDIO_TYPES, ".mp3", ".wav", ".ogg", ".m4a", ".webm"] : [...VIDEO_TYPES, ".mp4", ".mov", ".webm"]).join(",")} className="sr-only" onChange={event => { useFile(event.target.files?.[0]); event.target.value = ""; }} /></label>}
    </div>
    <p className="px-4 pb-4 text-sm leading-6 text-slate-600">Record up to 5 minutes, or upload a file up to 25 MB. {format === "audio" ? "MP3, WAV, OGG, M4A and WebM are supported." : "MP4, MOV and WebM are supported."} Review, discard or retake before sending. No AI transcription is used.</p>
    {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-800">{error}</p>}
  </div>;
}
