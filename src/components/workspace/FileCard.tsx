"use client";

import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PROCESSING_STATUSES } from "@/lib/constants";
import { formatDuration, formatFileSize } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { ProcessingStatus } from "@/lib/types";

interface FileCardProps {
  fileName: string;
  fileSize: number;
  previewUrl: string | null;
  isVideo: boolean;
  status: ProcessingStatus;
  processingMessage?: string;
  onReplace: () => void;
}

const WAVEFORM_HEIGHTS = [
  20, 40, 60, 80, 50, 70, 90, 40, 30, 60, 85, 45, 75, 25, 55, 80, 40, 95, 65,
  35, 70, 50, 80, 30,
];

function Waveform({ animated }: { animated: boolean }) {
  return (
    <div className="flex h-16 items-end gap-[2px] px-sm">
      {WAVEFORM_HEIGHTS.map((height, index) => (
        <div
          key={index}
          className={cn(
            "w-[3px] rounded-full bg-primary-container",
            animated && "animate-pulse",
          )}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

function useMediaDuration(previewUrl: string | null, isVideo: boolean) {
  const [duration, setDuration] = useState<number | null>(null);

  useEffect(() => {
    if (!previewUrl || !isVideo) {
      setDuration(null);
      return;
    }

    const media = document.createElement("video");
    media.preload = "metadata";
    media.src = previewUrl;

    const handleLoaded = () => {
      if (Number.isFinite(media.duration)) {
        setDuration(media.duration);
      }
    };

    media.addEventListener("loadedmetadata", handleLoaded);
    return () => {
      media.removeEventListener("loadedmetadata", handleLoaded);
      media.src = "";
    };
  }, [previewUrl, isVideo]);

  return duration;
}

export function FileCard({
  fileName,
  fileSize,
  previewUrl,
  isVideo,
  status,
  processingMessage,
  onReplace,
}: FileCardProps) {
  const duration = useMediaDuration(previewUrl, isVideo);

  const statusLabel = useMemo(() => {
    switch (status) {
      case "complete":
        return "Transcribed";
      case "processing":
      case "uploading":
        return "Processing";
      case "error":
        return "Failed";
      default:
        return "Ready";
    }
  }, [status]);

  const statusIcon = useMemo(() => {
    switch (status) {
      case "complete":
        return "check_circle";
      case "processing":
      case "uploading":
        return "sync";
      case "error":
        return "error";
      default:
        return "hourglass_empty";
    }
  }, [status]);

  const isProcessing = status === "processing" || status === "uploading";
  const metaLine = duration
    ? `${formatDuration(duration)} · ${formatFileSize(fileSize)}`
    : formatFileSize(fileSize);

  return (
    <div className="bento-card overflow-hidden">
      <div className="relative aspect-video bg-surface-container-high">
        {previewUrl && isVideo ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md">
                <Icon name="play_arrow" filled className="text-[48px] text-white" />
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Icon
              name={isVideo ? "video_library" : "mic"}
              className="text-primary text-[64px]"
            />
          </div>
        )}

        {isProcessing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-sm bg-black/40 backdrop-blur-sm">
            <Icon
              name="sync"
              className="animate-spin text-[48px] text-primary-container"
            />
            <p className="font-[family-name:var(--font-geist-sans)] text-label-md font-semibold text-white">
              {processingMessage ?? PROCESSING_STATUSES[1]}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-md p-lg">
        <div className="flex items-start justify-between gap-md">
          <div className="min-w-0">
            <h4 className="truncate font-[family-name:var(--font-geist-sans)] text-headline-sm font-semibold text-on-surface">
              {fileName}
            </h4>
            <p className="font-[family-name:var(--font-geist-sans)] text-label-md text-on-surface-variant">
              {metaLine}
            </p>
          </div>
          <Badge
            variant={status === "complete" ? "success" : "accent"}
            icon={
              <Icon
                name={statusIcon}
                size={14}
                className={isProcessing ? "animate-spin" : undefined}
              />
            }
          >
            {statusLabel}
          </Badge>
        </div>

        <Waveform animated={isProcessing} />

        <Button
          variant="secondary"
          className="w-full"
          icon={<Icon name="refresh" size={18} />}
          onClick={onReplace}
          disabled={isProcessing}
        >
          Replace file
        </Button>
      </div>
    </div>
  );
}
