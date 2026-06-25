export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function getTranscriptFileName(originalName: string): string {
  const baseName = originalName.replace(/\.[^/.]+$/, "");
  return `${baseName}-transcript.txt`;
}

export function getFileExtension(name: string): string {
  const lastDot = name.lastIndexOf(".");
  return lastDot >= 0 ? name.slice(lastDot).toLowerCase() : "";
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export interface TranscriptSegment {
  timestamp: string;
  text: string;
}

export function segmentTranscript(
  text: string,
  durationSeconds?: number,
): TranscriptSegment[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  const sentences =
    trimmed.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) ??
    [trimmed];

  const wordCount = countWords(trimmed);
  const totalDuration = durationSeconds ?? wordCount / 2.5;
  const durationPerSentence = totalDuration / sentences.length;

  return sentences.map((sentence, index) => ({
    timestamp: formatDuration(index * durationPerSentence),
    text: sentence,
  }));
}
