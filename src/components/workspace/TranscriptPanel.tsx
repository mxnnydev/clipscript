"use client";

import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import {
  countWords,
  getTranscriptFileName,
  segmentTranscript,
} from "@/lib/format";

interface TranscriptPanelProps {
  fileName: string;
  transcript: string;
  wordCount: number;
  durationSeconds?: number | null;
  onTranscriptChange: (value: string) => void;
}

export function TranscriptPanel({
  fileName,
  transcript,
  wordCount,
  durationSeconds,
  onTranscriptChange,
}: TranscriptPanelProps) {
  const [copied, setCopied] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const segments = useMemo(
    () => segmentTranscript(transcript, durationSeconds ?? undefined),
    [transcript, durationSeconds],
  );

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(transcript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  }, [transcript]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([transcript], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = getTranscriptFileName(fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [fileName, transcript]);

  const liveWordCount = countWords(transcript);

  const handleSegmentEdit = useCallback(
    (index: number, newText: string) => {
      const updated = segments.map((segment, i) =>
        i === index ? { ...segment, text: newText } : segment,
      );
      onTranscriptChange(updated.map((s) => s.text).join(" "));
    },
    [segments, onTranscriptChange],
  );

  return (
    <div className="bento-card flex min-h-[600px] flex-1 flex-col">
      <div className="flex items-center justify-between border-b border-outline-variant p-lg">
        <h4 className="font-[family-name:var(--font-geist-sans)] text-headline-sm font-semibold text-on-surface">
          Transcript
        </h4>
        <div className="relative flex items-center gap-sm">
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-lg p-2 transition-colors hover:bg-surface-container"
            title="Copy to clipboard"
            aria-label="Copy transcript"
          >
            <Icon name={copied ? "check" : "content_copy"} />
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="rounded-lg p-2 transition-colors hover:bg-surface-container"
            title="Download"
            aria-label="Download transcript"
          >
            <Icon name="download" />
          </button>
          <button
            type="button"
            onClick={() => setShowMenu((prev) => !prev)}
            className="rounded-lg p-2 transition-colors hover:bg-surface-container"
            title="More options"
            aria-label="More options"
          >
            <Icon name="more_vert" />
          </button>
          {showMenu && (
            <div className="absolute top-full right-0 z-10 mt-1 min-w-[160px] rounded-lg border border-outline-variant bg-surface-container-lowest py-sm shadow-sm">
              <button
                type="button"
                className="w-full px-md py-sm text-left font-[family-name:var(--font-inter)] text-body-sm text-on-surface hover:bg-surface-container-low"
                onClick={() => {
                  handleCopy();
                  setShowMenu(false);
                }}
              >
                Copy plain text
              </button>
              <button
                type="button"
                className="w-full px-md py-sm text-left font-[family-name:var(--font-inter)] text-body-sm text-on-surface hover:bg-surface-container-low"
                onClick={() => {
                  handleDownload();
                  setShowMenu(false);
                }}
              >
                Download .txt
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-lg">
        <div className="space-y-lg">
          {segments.map((segment, index) => (
            <div key={`${segment.timestamp}-${index}`} className="group">
              <span className="mb-xs block font-[family-name:var(--font-geist-mono,monospace)] text-label-md font-bold text-primary">
                [{segment.timestamp}]
              </span>
              <p
                contentEditable
                suppressContentEditableWarning
                className="font-[family-name:var(--font-inter)] text-body-md leading-relaxed text-on-surface outline-none focus:rounded-sm focus:bg-surface-container-low focus:px-sm"
                onBlur={(e) =>
                  handleSegmentEdit(index, e.currentTarget.textContent ?? "")
                }
              >
                {segment.text}
              </p>
            </div>
          ))}
          {segments.length === 0 && (
            <p className="font-[family-name:var(--font-inter)] text-body-md text-on-surface-variant">
              Your transcript will appear here…
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-outline-variant bg-surface-container-low p-lg">
        <div className="flex flex-wrap items-center justify-end gap-md">
          <Button variant="secondary" icon={<Icon name="format_list_bulleted" size={18} />}>
            Extract key points
          </Button>
          <Button variant="secondary" icon={<Icon name="subtitles" size={18} />}>
            Create subtitles
          </Button>
          <Button variant="primary" icon={<Icon name="auto_awesome" size={20} />}>
            Generate caption
          </Button>
        </div>
        <p className="mt-sm text-right font-[family-name:var(--font-inter)] text-label-sm text-on-surface-variant">
          {liveWordCount || wordCount} words
        </p>
      </div>
    </div>
  );
}
