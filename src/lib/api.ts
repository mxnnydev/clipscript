import {
  API_BASE_URL,
  BACKEND_UNAVAILABLE_ERROR,
  TRANSCRIPTION_FAILED_ERROR,
} from "./constants";
import type { TranscriptionResponse } from "./types";

export async function transcribeFile(file: File): Promise<TranscriptionResponse> {
  const formData = new FormData();
  formData.append("file", file);

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/transcribe`, {
      method: "POST",
      body: formData,
    });
  } catch {
    return { success: false, error: BACKEND_UNAVAILABLE_ERROR };
  }

  if (!response.ok) {
    try {
      const data = (await response.json()) as TranscriptionResponse;
      if (!data.success && data.error) {
        return data;
      }
    } catch {
      // fall through to generic error
    }
    return { success: false, error: TRANSCRIPTION_FAILED_ERROR };
  }

  const data = (await response.json()) as TranscriptionResponse;
  return data;
}
