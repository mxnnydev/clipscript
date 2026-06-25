export type AppView = "empty" | "workspace";

export type ProcessingStatus =
  | "idle"
  | "uploading"
  | "processing"
  | "complete"
  | "error";

export interface SelectedFile {
  file: File;
  name: string;
  size: number;
  previewUrl: string | null;
}

export interface TranscriptionResult {
  fileName: string;
  transcript: string;
  wordCount: number;
}

export interface TranscriptionError {
  success: false;
  error: string;
}

export interface TranscriptionSuccess {
  success: true;
  fileName: string;
  transcript: string;
  wordCount: number;
}

export type TranscriptionResponse = TranscriptionSuccess | TranscriptionError;
