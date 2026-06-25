import {
  ACCEPTED_EXTENSIONS,
  ACCEPTED_MIME_TYPES,
  EMPTY_FILE_ERROR,
  FILE_TOO_LARGE_ERROR,
  MAX_FILE_SIZE_BYTES,
  UNSUPPORTED_FILE_ERROR,
} from "./constants";
import { getFileExtension } from "./format";

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export function validateFile(file: File): FileValidationResult {
  if (file.size === 0) {
    return { valid: false, error: EMPTY_FILE_ERROR };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: FILE_TOO_LARGE_ERROR };
  }

  const extension = getFileExtension(file.name);
  const hasValidExtension = ACCEPTED_EXTENSIONS.includes(
    extension as (typeof ACCEPTED_EXTENSIONS)[number],
  );

  const hasValidMime =
    file.type === "" ||
    ACCEPTED_MIME_TYPES.includes(file.type as (typeof ACCEPTED_MIME_TYPES)[number]);

  if (!hasValidExtension && !hasValidMime) {
    return { valid: false, error: UNSUPPORTED_FILE_ERROR };
  }

  return { valid: true };
}

export function isVideoFile(file: File): boolean {
  if (file.type.startsWith("video/")) return true;
  const ext = getFileExtension(file.name);
  return [".mp4", ".mov", ".webm"].includes(ext);
}
