import React, { useState, useRef, useEffect, ChangeEvent } from 'react';
import { Button } from './Button';
import { useLanguage } from '@/context/LanguageContext';
import { MediaAttachment } from '@/types/customer';
import {
  Video,
  Square,
  Upload,
  Trash2,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Film,
  Music,
} from 'lucide-react';

export interface ProblemVideoRecorderProps {
  media: MediaAttachment | null;
  onMediaChange: (media: MediaAttachment | null) => void;
  className?: string;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function formatSize(bytes?: number): string {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * ProblemVideoRecorder — Live Video Recording + MP4 / MP3 File Upload
 * Lets customers show or explain a machine fault using a live camera clip
 * or by uploading an MP4 video or MP3 audio file.
 */
export const ProblemVideoRecorder: React.FC<ProblemVideoRecorderProps> = ({
  media,
  onMediaChange,
  className = '',
}) => {
  const { language } = useLanguage();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedCameraId, setSelectedCameraId] = useState<string>('');

  const liveVideoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const refreshVideoDevices = async () => {
    try {
      if (!navigator.mediaDevices?.enumerateDevices) return;
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cams = devices.filter((d) => d.kind === 'videoinput');
      setVideoDevices(cams);
      if (cams.length > 0 && !cams.some((c) => c.deviceId === selectedCameraId)) {
        setSelectedCameraId(cams[0].deviceId);
      }
    } catch {
      // ignore enumeration errors
    }
  };

  useEffect(() => {
    void refreshVideoDevices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (liveVideoRef.current) {
      liveVideoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      stopStream();
    };
  }, []);

  const startVideoRecording = async (withAudio = true) => {
    setError(null);
    chunksRef.current = [];

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError(
        language === 'te'
          ? 'ఈ బ్రౌజర్‌లో లైవ్ కెమెరా రికార్డింగ్ అందుబాటులో లేదు. దయచేసి MP4 లేదా MP3 ఫైల్‌ను అప్‌లోడ్ చేయండి.'
          : language === 'hi'
          ? 'इस ब्राउज़र में लाइव कैमरा रिकॉर्डिंग उपलब्ध नहीं है। कृपया MP4 या MP3 फ़ाइल अपलोड करें।'
          : 'Live camera recording is not available in this browser context. Open over localhost or HTTPS, or upload an MP4 / MP3 file.'
      );
      return;
    }

    try {
      const videoConstraint: MediaTrackConstraints | boolean = selectedCameraId
        ? { deviceId: { exact: selectedCameraId } }
        : true;
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: videoConstraint,
          audio: withAudio,
        });
      } catch (firstErr) {
        const firstErrName =
          firstErr instanceof DOMException || firstErr instanceof Error ? firstErr.name : '';
        // If mic is missing/busy or deviceId is stale, fall back cleanly
        if (withAudio && (firstErrName === 'NotFoundError' || firstErrName === 'OverconstrainedError' || firstErrName === 'NotReadableError')) {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        } else if (selectedCameraId) {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: withAudio });
        } else {
          throw firstErr;
        }
      }
      void refreshVideoDevices();
      streamRef.current = stream;

      let mimeType = '';
      const candidates = ['video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm'];
      if (typeof MediaRecorder !== 'undefined') {
        for (const c of candidates) {
          try {
            if (MediaRecorder.isTypeSupported(c)) {
              mimeType = c;
              break;
            }
          } catch {
            // ignore unsupported check
          }
        }
      }

      let recorder: MediaRecorder;
      try {
        recorder = mimeType
          ? new MediaRecorder(stream, { mimeType })
          : new MediaRecorder(stream);
      } catch {
        recorder = new MediaRecorder(stream);
        mimeType = recorder.mimeType || 'video/webm';
      }
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const finalType = recorder.mimeType || mimeType || 'video/webm';
        const ext = finalType.includes('mp4') ? 'mp4' : 'webm';
        const blob = new Blob(chunksRef.current, { type: finalType });
        const url = URL.createObjectURL(blob);
        onMediaChange({
          url,
          name: `fault-video-${Date.now()}.${ext}`,
          mimeType: finalType,
          size: blob.size,
        });
        stopStream();
      };

      recorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);

      // Attach live preview stream after render
      setTimeout(() => {
        if (liveVideoRef.current && streamRef.current) {
          liveVideoRef.current.srcObject = streamRef.current;
          liveVideoRef.current.play().catch(() => {});
        }
      }, 0);

      timerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch (err: unknown) {
      stopStream();
      console.error('Video capture error:', err);
      const errName = err instanceof DOMException || err instanceof Error ? err.name : 'UnknownError';
      let msg: string;
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
        msg =
          language === 'te'
            ? `కెమెరా / మైక్రోఫోన్ అనుమతి బ్లాక్ చేయబడింది (${errName}). అనుమతి ఇచ్చిన తర్వాత పేజీని రీలోడ్ చేయండి మరియు Windows Settings → Privacy లో Camera & Microphone అనుమతిని తనిఖీ చేయండి.`
            : language === 'hi'
            ? `कैमरा / माइक्रोफोन अनुमति अवरुद्ध है (${errName})। अनुमति देने के बाद पेज को रीलोड करें और Windows Settings → Privacy में Camera और Microphone एक्सेस जांचें।`
            : `Camera or microphone access was blocked (${errName}). Click Reload after enabling permission, and check Windows Settings → Privacy & security → Camera & Microphone.`;
      } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
        msg =
          language === 'te'
            ? `కెమెరా పరికరం కనుగొనబడలేదు (${errName}). కెమెరా కనెక్ట్ చేయండి లేదా MP4 / MP3 ఫైల్‌ను అప్‌లోడ్ చేయండి.`
            : language === 'hi'
            ? `कोई कैमरा नहीं मिला (${errName})। कैमरा कनेक्ट करें या MP4 / MP3 फ़ाइल अपलोड करें।`
            : `No camera device was found (${errName}). Connect a webcam or use Upload MP4 / MP3.`;
      } else if (errName === 'NotReadableError' || errName === 'TrackStartError') {
        msg =
          language === 'te'
            ? `కెమెరా లేదా మైక్రోఫోన్ మరొక యాప్‌లో ఉపయోగించబడుతోంది (${errName}). ఆ యాప్‌ను మూసివేసి మళ్లీ ప్రయత్నించండి.`
            : language === 'hi'
            ? `कैमरा या माइक्रोफोन किसी अन्य ऐप में उपयोग हो रहा है (${errName})। उसे बंद करके पुनः प्रयास करें।`
            : `Camera or microphone is in use by another app (${errName}). Close other apps using it and retry, or upload an MP4 / MP3 file.`;
      } else {
        msg =
          language === 'te'
            ? `వీడియో రికార్డింగ్ ప్రారంభించడం సాధ్యం కాలేదు (${errName}). పేజీని రీలోడ్ చేయండి లేదా MP4 / MP3 ఫైల్‌ను అప్‌లోడ్ చేయండి.`
            : language === 'hi'
            ? `वीडियो रिकॉर्डिंग शुरू नहीं हो सकी (${errName})। पेज रीलोड करें या MP4 / MP3 फ़ाइल अपलोड करें।`
            : `Could not start video recording (${errName}). Please reload the page or upload an MP4 / MP3 file.`;
      }
      setError(msg);
    }
  };

  const stopVideoRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);

    const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov)$/i.test(file.name);
    const isAudio = file.type.startsWith('audio/') || /\.(mp3|wav|m4a|ogg)$/i.test(file.name);

    if (!isVideo && !isAudio) {
      setError('Please select a valid MP4 video or MP3 audio file.');
      return;
    }

    const mimeType = file.type || (isVideo ? 'video/mp4' : 'audio/mpeg');
    const url = URL.createObjectURL(file);

    onMediaChange({
      url,
      name: file.name,
      mimeType,
      size: file.size,
    });

    // Reset input so the same file can be re-selected after removal
    e.target.value = '';
  };

  const removeMedia = () => {
    if (media?.url?.startsWith('blob:')) {
      URL.revokeObjectURL(media.url);
    }
    onMediaChange(null);
    setError(null);
  };

  const reRecord = () => {
    removeMedia();
    setTimeout(() => {
      startVideoRecording();
    }, 150);
  };

  const isAudioAttachment =
    media?.mimeType?.startsWith('audio/') || (media?.name ? /\.(mp3|wav|m4a|ogg)$/i.test(media.name) : false);

  return (
    <div className={`border border-slate-200 rounded-xl p-5 bg-white shadow-xs ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Video className="w-4 h-4 text-amber-500" />
            <span>Video or MP3 / MP4 Fault Attachment</span>
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Record a live video of the faulty machine or upload an MP4 video / MP3 audio file.
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full text-[11px] font-medium border border-slate-200 self-start sm:self-auto">
          <Film className="w-3.5 h-3.5 text-amber-600" />
          <span>MP4 / MP3 Supported</span>
        </div>
      </div>

      {/* Hidden file input reused by Upload buttons & error fallback */}
      <input
        ref={uploadInputRef}
        type="file"
        accept="video/mp4,video/*,audio/mpeg,audio/mp3,audio/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      {error && (
        <div className="mb-4 p-3.5 bg-red-50 border border-red-200 rounded-lg space-y-2.5 text-xs text-red-800">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
            <p className="font-medium flex-1">{error}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pl-6">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                void refreshVideoDevices();
                void startVideoRecording(true);
              }}
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              className="text-xs bg-white cursor-pointer"
            >
              {language === 'te' ? 'మళ్లీ ప్రయత్నించండి' : language === 'hi' ? 'पुनः प्रयास करें' : 'Retry Camera'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void startVideoRecording(false)}
              leftIcon={<Video className="w-3.5 h-3.5" />}
              className="text-xs bg-white cursor-pointer"
            >
              {language === 'te' ? 'వీడియో మాత్రమే (మైక్ లేకుండా)' : language === 'hi' ? 'केवल वीडियो (बिना माइक)' : 'Video Only (No Mic)'}
            </Button>
            <Button
              type="button"
              variant="industrial"
              size="sm"
              onClick={() => uploadInputRef.current?.click()}
              leftIcon={<Upload className="w-3.5 h-3.5 text-white" />}
              className="text-xs cursor-pointer"
            >
              {language === 'te' ? 'MP4 / MP3 అప్‌లోడ్ చేయండి' : language === 'hi' ? 'MP4 / MP3 अपलोड करें' : 'Upload MP4 / MP3'}
            </Button>
          </div>
        </div>
      )}

      {/* Optional Camera selector when cameras are detected */}
      {!media && !isRecording && videoDevices.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <label className="text-slate-600 font-medium">
            {language === 'te' ? 'కెమెరా:' : language === 'hi' ? 'कैमरा:' : 'Camera:'}
          </label>
          <select
            value={selectedCameraId}
            onChange={(e) => setSelectedCameraId(e.target.value)}
            className="flex-1 min-w-[180px] max-w-sm rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
          >
            {videoDevices.map((d, i) => (
              <option key={d.deviceId || i} value={d.deviceId}>
                {d.label ||
                  (language === 'te'
                    ? `కెమెరా ${i + 1}`
                    : language === 'hi'
                    ? `कैमरा ${i + 1}`
                    : `Camera ${i + 1}`)}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => void refreshVideoDevices()}
            className="text-[11px] font-medium text-amber-700 hover:text-amber-900 underline cursor-pointer"
          >
            {language === 'te' ? 'రిఫ్రెష్' : language === 'hi' ? 'रिफ्रेश' : 'Refresh'}
          </button>
        </div>
      )}

      {!media && !isRecording && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 px-3 bg-slate-50/70 border border-dashed border-slate-300 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800">
                Record Live Video or Upload File
              </p>
              <p className="text-[11px] text-slate-500">
                Show vibration, leaks, smoke, or error codes directly to our engineers.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <Button
              type="button"
              variant="industrial"
              size="sm"
              onClick={() => void startVideoRecording(true)}
              leftIcon={<Video className="w-4 h-4 text-white" />}
              className="flex-1 sm:flex-none justify-center cursor-pointer shadow-sm"
            >
              Record Video
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void startVideoRecording(false)}
              leftIcon={<Film className="w-3.5 h-3.5 text-slate-600" />}
              className="flex-1 sm:flex-none justify-center bg-white cursor-pointer"
            >
              {language === 'te' ? 'వీడియో మాత్రమే' : language === 'hi' ? 'केवल वीडियो' : 'Video Only (No Mic)'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => uploadInputRef.current?.click()}
              leftIcon={<Upload className="w-3.5 h-3.5 text-slate-500" />}
              className="flex-1 sm:flex-none justify-center bg-white cursor-pointer"
            >
              Upload MP4 / MP3
            </Button>
          </div>
        </div>
      )}

      {isRecording && (
        <div className="p-4 bg-red-50/70 border-2 border-red-300 rounded-xl space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-600" />
              </span>
              <span className="text-xs font-bold text-red-800 uppercase tracking-wide">
                Recording Live Video...
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-red-900 bg-white px-2.5 py-1 rounded border border-red-200">
                {formatTime(recordingSeconds)}
              </span>
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={stopVideoRecording}
                leftIcon={<Square className="w-4 h-4 fill-current" />}
                className="cursor-pointer font-bold"
              >
                Stop Recording
              </Button>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden bg-slate-900 border border-slate-300 max-h-64 flex items-center justify-center">
            <video
              ref={liveVideoRef}
              muted
              playsInline
              className="w-full max-h-64 object-contain"
            />
          </div>
        </div>
      )}

      {media && !isRecording && (
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-slate-800 flex items-center gap-1.5 min-w-0">
              {isAudioAttachment ? (
                <Music className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Film className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              <span className="truncate">{media.name}</span>
            </span>
            {media.size ? (
              <span className="font-mono text-[11px] text-slate-500">{formatSize(media.size)}</span>
            ) : null}
          </div>

          {isAudioAttachment ? (
            <audio src={media.url} controls className="w-full" />
          ) : (
            <div className="rounded-lg overflow-hidden bg-slate-900 border border-slate-200">
              <video src={media.url} controls playsInline className="w-full max-h-72 object-contain" />
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>File attached and ready to submit.</span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={reRecord}
                leftIcon={<RotateCcw className="w-3.5 h-3.5 text-slate-600" />}
                className="cursor-pointer text-xs"
              >
                Re-record
              </Button>
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={removeMedia}
                leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                className="cursor-pointer text-xs"
              >
                Remove
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
