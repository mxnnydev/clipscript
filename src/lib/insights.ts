export interface AiInsights {
  summary: string;
  quote: string;
  readingTimeMinutes: number;
}

function pickQuote(text: string): string {
  const sentences =
    text.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) ?? [];

  if (sentences.length === 0) return text.trim();

  const scored = sentences.map((sentence) => {
    const words = sentence.split(/\s+/).length;
    const lengthScore = words >= 8 && words <= 24 ? 3 : words >= 5 ? 1 : 0;
    const emphasisScore = /never|always|best|worst|secret|key|win|life|day/i.test(
      sentence,
    )
      ? 2
      : 0;
    return { sentence, score: lengthScore + emphasisScore };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.sentence ?? sentences[0];
}

export function generateInsights(transcript: string): AiInsights {
  const trimmed = transcript.trim();
  const sentences =
    trimmed.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) ?? [];

  const summary =
    sentences.length >= 2
      ? `${sentences[0]} ${sentences[1]}`
      : trimmed || "Upload and transcribe a file to see AI-generated insights.";

  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const readingTimeMinutes = Math.max(1, Math.round(wordCount / 200));

  return {
    summary,
    quote: pickQuote(trimmed) || "Your standout quote will appear here after transcription.",
    readingTimeMinutes,
  };
}
