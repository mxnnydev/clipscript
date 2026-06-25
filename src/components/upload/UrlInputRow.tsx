"use client";

import { Icon } from "@/components/ui/Icon";

export function UrlInputRow() {
  return (
    <div className="mt-lg flex flex-col gap-md sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <input
          type="url"
          placeholder="Or paste a YouTube or Vimeo link"
          disabled
          className="w-full rounded-xxl border border-outline-variant bg-surface-container-lowest px-lg py-md font-[family-name:var(--font-inter)] text-body-md text-on-surface placeholder:text-on-surface-variant/50 outline-none transition-colors focus:border-outline disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>
      <div className="flex shrink-0 items-center gap-2 rounded-full bg-tertiary-container px-md py-sm">
        <Icon name="photo_camera" size={16} className="text-on-tertiary-container" />
        <span className="whitespace-nowrap font-[family-name:var(--font-geist-sans)] text-label-sm font-medium text-on-tertiary-container">
          Instagram links coming soon
        </span>
      </div>
    </div>
  );
}
