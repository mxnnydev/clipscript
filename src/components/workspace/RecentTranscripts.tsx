import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { RECENT_TRANSCRIPTS } from "@/lib/constants";

export function RecentTranscripts() {
  return (
    <section className="space-y-lg">
      <div className="flex items-center justify-between">
        <h3 className="font-[family-name:var(--font-geist-sans)] text-headline-md font-semibold text-on-surface">
          Recent transcripts
        </h3>
        <button
          type="button"
          className="flex items-center gap-1 font-[family-name:var(--font-geist-sans)] text-label-md font-semibold text-primary transition-opacity hover:opacity-80"
        >
          View all history
          <Icon name="arrow_forward" size={18} />
        </button>
      </div>

      <div className="bento-card divide-y divide-outline-variant overflow-hidden">
        {RECENT_TRANSCRIPTS.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-md p-lg transition-colors hover:bg-surface-container-low"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-container">
              <Icon
                name={item.type === "video" ? "videocam" : "mic"}
                className="text-on-surface-variant"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-[family-name:var(--font-geist-sans)] text-body-md font-semibold text-on-surface">
                {item.name}
              </p>
              <p className="font-[family-name:var(--font-inter)] text-body-sm text-on-surface-variant">
                {item.timeAgo} · {item.duration}
              </p>
            </div>

            <Badge variant="neutral" className="hidden shrink-0 sm:inline-flex">
              {item.tag}
            </Badge>

            <button
              type="button"
              className="shrink-0 rounded-lg p-2 text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface"
              aria-label={`Open ${item.name}`}
            >
              <Icon name="open_in_new" size={20} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
