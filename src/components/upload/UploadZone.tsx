"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SUPPORTED_FORMATS_LABEL } from "@/lib/constants";
import { cn } from "@/lib/cn";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
  variant?: "landing" | "workspace";
}

export function UploadZone({
  onFileSelect,
  disabled = false,
  variant = "workspace",
}: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File | undefined) => {
      if (file && !disabled) {
        onFileSelect(file);
      }
    },
    [disabled, onFileSelect],
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (!disabled) setIsDragging(true);
    },
    [disabled],
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFile(e.dataTransfer.files[0]);
    },
    [handleFile],
  );

  if (variant === "landing") {
    return (
      <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-lg shadow-sm md:p-xxl">
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
          <div className="relative mb-lg flex items-center justify-center">
            <div className="absolute inset-0 scale-150 rounded-full bg-primary-container/10 blur-xl" />
            <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
              <Icon name="upload_file" filled size={40} />
            </div>
          </div>

          <h1 className="mb-md font-[family-name:var(--font-geist-sans)] text-headline-lg font-semibold tracking-tight text-on-surface md:text-[32px] md:leading-10">
            Your next idea is probably sitting in a video.
          </h1>
          <p className="mb-xl font-[family-name:var(--font-inter)] text-body-lg leading-relaxed text-on-surface-variant">
            Upload something and turn it into captions, notes, scripts, or subtitles.
          </p>

          <div
            className={cn(
              "upload-dashed group relative w-full cursor-pointer overflow-hidden rounded-xl p-xl transition-all duration-300 hover:bg-surface-container-low",
              isDragging && "scale-[1.01] bg-primary-container/10",
              disabled && "pointer-events-none opacity-60",
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
          >
            <input
              ref={inputRef}
              type="file"
              className="absolute inset-0 z-20 cursor-pointer opacity-0"
              accept=".mp4,.mov,.webm,.mp3,.m4a,.wav,video/*,audio/*"
              onChange={(e) => handleFile(e.target.files?.[0])}
              disabled={disabled}
            />
            <div className="pointer-events-none flex flex-col items-center gap-md transition-transform group-hover:scale-[1.02]">
              <Button variant="primary" type="button" icon={<Icon name="file_upload" size={20} />}>
                Choose file
              </Button>
              <span className="font-[family-name:var(--font-geist-sans)] text-label-md text-on-surface-variant">
                or drag and drop video here
              </span>
            </div>
          </div>

          <div className="mt-lg flex items-center gap-xl">
            <div className="flex items-center gap-2 font-[family-name:var(--font-geist-sans)] text-label-sm text-on-surface-variant/60">
              <Icon name="verified" size={18} />
              <span>{SUPPORTED_FORMATS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2 font-[family-name:var(--font-geist-sans)] text-label-sm text-on-surface-variant/60">
              <Icon name="speed" size={18} />
              <span>Up to 500MB</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "bento-card group flex cursor-pointer flex-col items-center justify-center border-2 border-dashed p-xl transition-all hover:bg-surface-container-low",
        isDragging && "scale-[1.01] bg-primary-container/10",
        disabled && "pointer-events-none opacity-60",
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept=".mp4,.mov,.webm,.mp3,.m4a,.wav,video/*,audio/*"
        onChange={(e) => handleFile(e.target.files?.[0])}
        disabled={disabled}
      />
      <div className="mb-md flex h-16 w-16 items-center justify-center rounded-full bg-primary-container transition-transform group-hover:scale-110">
        <Icon name="note_add" className="text-on-primary-container text-[32px]" />
      </div>
      <h3 className="mb-sm font-[family-name:var(--font-geist-sans)] text-headline-md font-semibold text-on-surface">
        Drop your video or audio here
      </h3>
      <p className="mb-lg text-center font-[family-name:var(--font-inter)] text-body-md text-on-surface-variant">
        Support for MP4, MOV, MP3, WAV (Max 500MB)
      </p>
      <Button variant="dark" type="button">
        Choose file
      </Button>
    </div>
  );
}
