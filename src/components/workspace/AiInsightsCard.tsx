"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { AiInsights } from "@/lib/insights";

interface AiInsightsCardProps {
  insights: AiInsights;
}

export function AiInsightsCard({ insights }: AiInsightsCardProps) {
  const [copiedField, setCopiedField] = useState<"hook" | "quote" | null>(null);

  const handleCopy = useCallback(async (text: string, field: "hook" | "quote") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // clipboard unavailable
    }
  }, []);

  const hookText = insights.summary.split(/[.!?]/)[0]?.trim() ?? insights.summary;

  return (
    <div className="bento-card p-lg">
      <div className="mb-md flex items-center gap-sm">
        <Icon name="auto_awesome" className="text-primary text-[20px]" />
        <h4 className="font-[family-name:var(--font-geist-sans)] text-headline-sm font-semibold text-on-surface">
          AI Insights
        </h4>
      </div>

      <div className="space-y-lg">
        <div>
          <p className="mb-sm font-[family-name:var(--font-geist-sans)] text-label-sm font-bold tracking-wider text-on-surface-variant uppercase">
            Summary
          </p>
          <p className="font-[family-name:var(--font-inter)] text-body-md leading-relaxed text-on-surface">
            {insights.summary}
          </p>
        </div>

        <div className="rounded-lg border-l-4 border-primary-container bg-primary-container/10 p-md">
          <p className="font-[family-name:var(--font-inter)] text-body-md leading-relaxed text-on-surface italic">
            &ldquo;{insights.quote}&rdquo;
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-md border-t border-outline-variant pt-md">
          <span className="font-[family-name:var(--font-inter)] text-body-sm text-on-surface-variant">
            Reading time: ~{insights.readingTimeMinutes} min
            {insights.readingTimeMinutes !== 1 ? "s" : ""}
          </span>
          <div className="flex items-center gap-sm">
            <Button
              variant="secondary"
              className="px-md py-sm text-label-sm"
              onClick={() => handleCopy(hookText, "hook")}
            >
              {copiedField === "hook" ? "Copied!" : "Copy hook"}
            </Button>
            <Button
              variant="secondary"
              className="px-md py-sm text-label-sm"
              onClick={() => handleCopy(insights.quote, "quote")}
            >
              {copiedField === "quote" ? "Copied!" : "Copy quote"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
