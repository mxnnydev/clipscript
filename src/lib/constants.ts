export const ACCEPTED_EXTENSIONS = [
  ".mp4",
  ".mov",
  ".webm",
  ".mp3",
  ".m4a",
  ".wav",
] as const;

export const ACCEPTED_MIME_TYPES = [
  "video/mp4",
  "video/quicktime",
  "video/webm",
  "audio/mpeg",
  "audio/mp4",
  "audio/wav",
  "audio/x-wav",
  "audio/webm",
] as const;

export const SUPPORTED_FORMATS_LABEL = "MP4, MOV, MP3, M4A, WAV, WEBM";

export const MAX_FILE_SIZE_BYTES = 500 * 1024 * 1024; // 500MB

export const UNSUPPORTED_FILE_ERROR =
  "This file type is not supported. Upload an MP4, MOV, MP3, M4A, WAV, or WEBM file.";

export const EMPTY_FILE_ERROR = "This file is empty. Choose a valid video or audio file.";

export const FILE_TOO_LARGE_ERROR =
  "This file is too large. Upload a file under 500MB.";

export const NO_SPEECH_ERROR =
  "We could not detect clear speech in this file. Try a video with louder dialogue or less background noise.";

export const BACKEND_UNAVAILABLE_ERROR =
  "Unable to reach the transcription server. Make sure the backend is running locally.";

export const TRANSCRIPTION_FAILED_ERROR = "Unable to transcribe this file.";

export const PROCESSING_STATUSES = [
  "Preparing audio…",
  "Transcribing your file…",
  "Almost done…",
] as const;

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const RECENT_TRANSCRIPTS = [
  {
    id: "1",
    name: "How I plan content in 10 minutes.mp4",
    timeAgo: "2 hours ago",
    duration: "14:02",
    tag: "High Quality",
    type: "video" as const,
  },
  {
    id: "2",
    name: "Podcast interview - ep 42.wav",
    timeAgo: "Yesterday",
    duration: "58:30",
    tag: "Audio only",
    type: "audio" as const,
  },
  {
    id: "3",
    name: "Quick tip for Reels.mov",
    timeAgo: "3 days ago",
    duration: "00:45",
    tag: "Shorts",
    type: "video" as const,
  },
] as const;
