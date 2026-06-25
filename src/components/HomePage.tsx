"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { InspirationRow } from "@/components/upload/InspirationRow";
import { UploadZone } from "@/components/upload/UploadZone";
import { UrlInputRow } from "@/components/upload/UrlInputRow";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { AiInsightsCard } from "@/components/workspace/AiInsightsCard";
import { FileCard } from "@/components/workspace/FileCard";
import { RecentTranscripts } from "@/components/workspace/RecentTranscripts";
import { TranscriptPanel } from "@/components/workspace/TranscriptPanel";
import { transcribeFile } from "@/lib/api";
import { NO_SPEECH_ERROR, PROCESSING_STATUSES } from "@/lib/constants";
import { validateFile, isVideoFile } from "@/lib/file-validation";
import { generateInsights } from "@/lib/insights";
import type { AppView, ProcessingStatus, SelectedFile } from "@/lib/types";

function createSelectedFile(file: File): SelectedFile {
  const isVideo = isVideoFile(file);
  return {
    file,
    name: file.name,
    size: file.size,
    previewUrl: isVideo ? URL.createObjectURL(file) : null,
  };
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

export function HomePage() {
  const [view, setView] = useState<AppView>("empty");
  const [selectedFile, setSelectedFile] = useState<SelectedFile | null>(null);
  const [status, setStatus] = useState<ProcessingStatus>("idle");
  const [processingMessage, setProcessingMessage] = useState<string>(
    PROCESSING_STATUSES[0],
  );
  const [transcript, setTranscript] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const statusIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  const duration = useMediaDuration(
    selectedFile?.previewUrl ?? null,
    selectedFile ? isVideoFile(selectedFile.file) : false,
  );

  const insights = useMemo(
    () => generateInsights(transcript),
    [transcript],
  );

  const clearPreviewUrl = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  }, []);

  const resetState = useCallback(() => {
    clearPreviewUrl();
    setView("empty");
    setSelectedFile(null);
    setStatus("idle");
    setProcessingMessage(PROCESSING_STATUSES[0]);
    setTranscript("");
    setWordCount(0);
    setError(null);
    if (statusIntervalRef.current) {
      clearInterval(statusIntervalRef.current);
      statusIntervalRef.current = null;
    }
  }, [clearPreviewUrl]);

  const startProcessingMessages = useCallback(() => {
    let index = 0;
    setProcessingMessage(PROCESSING_STATUSES[index]);
    statusIntervalRef.current = setInterval(() => {
      index = Math.min(index + 1, PROCESSING_STATUSES.length - 1);
      setProcessingMessage(PROCESSING_STATUSES[index]);
    }, 4000);
  }, []);

  const stopProcessingMessages = useCallback(() => {
    if (statusIntervalRef.current) {
      clearInterval(statusIntervalRef.current);
      statusIntervalRef.current = null;
    }
  }, []);

  const runTranscription = useCallback(
    async (file: File) => {
      setError(null);
      setStatus("processing");
      startProcessingMessages();

      const result = await transcribeFile(file);
      stopProcessingMessages();

      if (!result.success) {
        setStatus("error");
        setError(result.error);
        return;
      }

      const text = result.transcript.trim();
      if (!text) {
        setStatus("error");
        setError(NO_SPEECH_ERROR);
        return;
      }

      setTranscript(result.transcript);
      setWordCount(result.wordCount);
      setStatus("complete");
    },
    [startProcessingMessages, stopProcessingMessages],
  );

  const handleFileSelect = useCallback(
    async (file: File) => {
      const validation = validateFile(file);
      if (!validation.valid) {
        setError(validation.error ?? "Invalid file.");
        return;
      }

      clearPreviewUrl();
      const selected = createSelectedFile(file);
      previewUrlRef.current = selected.previewUrl;
      setSelectedFile(selected);
      setView("workspace");
      setTranscript("");
      setWordCount(0);
      setError(null);

      await runTranscription(file);
    },
    [clearPreviewUrl, runTranscription],
  );

  const handleReplaceFile = useCallback(() => {
    resetState();
  }, [resetState]);

  useEffect(() => {
    return () => {
      clearPreviewUrl();
      stopProcessingMessages();
    };
  }, [clearPreviewUrl, stopProcessingMessages]);

  const showWorkspace = view === "workspace" && selectedFile;
  const isProcessing = status === "processing" || status === "uploading";

  return (
    <>
      <Navbar onNewTranscript={resetState} />

      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col space-y-xxl px-margin-mobile py-xxl pt-[80px] md:px-margin-desktop">
        {view === "empty" ? (
          <>
            <section className="relative flex flex-col items-center justify-center">
              <div className="pointer-events-none absolute inset-0 z-0 opacity-40">
                <div className="absolute top-[20%] left-[10%] h-96 w-96 rounded-full bg-primary-container/20 blur-[120px]" />
                <div className="absolute right-[10%] bottom-[20%] h-96 w-96 rounded-full bg-tertiary-container/20 blur-[120px]" />
              </div>
              <div className="relative z-10 w-full max-w-4xl">
                {error && (
                  <div className="mb-lg">
                    <ErrorBanner message={error} onDismiss={() => setError(null)} />
                  </div>
                )}
                <UploadZone onFileSelect={handleFileSelect} variant="landing" />
                <InspirationRow />
              </div>
            </section>
          </>
        ) : (
          <>
            <section className="space-y-md text-center">
              <h1 className="font-[family-name:var(--font-geist-sans)] text-[36px] leading-[44px] font-bold tracking-tight text-on-surface md:text-headline-xl md:leading-[56px]">
                Turn any video into text.
              </h1>
              <p className="mx-auto max-w-2xl font-[family-name:var(--font-inter)] text-body-lg text-on-surface-variant">
                The fastest way to transcribe, edit, and repurpose your video content.
                Powered by AI, built for creators.
              </p>
            </section>

            {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

            {!showWorkspace || status !== "complete" ? (
              <section className="mx-auto w-full max-w-2xl">
                <UploadZone
                  onFileSelect={handleFileSelect}
                  disabled={isProcessing}
                />
                <UrlInputRow />
              </section>
            ) : null}

            {showWorkspace && (
              <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
                <div className="space-y-gutter lg:col-span-5">
                  <FileCard
                    fileName={selectedFile.name}
                    fileSize={selectedFile.size}
                    previewUrl={selectedFile.previewUrl}
                    isVideo={isVideoFile(selectedFile.file)}
                    status={status}
                    processingMessage={processingMessage}
                    onReplace={handleReplaceFile}
                  />
                  {status === "complete" && (
                    <AiInsightsCard insights={insights} />
                  )}
                </div>

                <div className="flex flex-col lg:col-span-7">
                  {status === "complete" ? (
                    <TranscriptPanel
                      fileName={selectedFile.name}
                      transcript={transcript}
                      wordCount={wordCount}
                      durationSeconds={duration}
                      onTranscriptChange={setTranscript}
                    />
                  ) : (
                    <div className="bento-card flex min-h-[400px] flex-col items-center justify-center gap-md p-xxl text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-container/20">
                        <span className="material-symbols-outlined animate-spin text-[32px] text-primary">
                          sync
                        </span>
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-geist-sans)] text-headline-sm font-semibold text-on-surface">
                          {processingMessage}
                        </p>
                        <p className="mt-sm font-[family-name:var(--font-inter)] text-body-sm text-on-surface-variant">
                          Transcribing {selectedFile.name}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        <RecentTranscripts />
      </main>

      <Footer />
    </>
  );
}
