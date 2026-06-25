import { Icon } from "@/components/ui/Icon";

const INSPIRATION_ITEMS = [
  {
    icon: "auto_fix_high",
    title: "Auto-Captions",
    description: "Frame-perfect timing with creative styles.",
  },
  {
    icon: "article",
    title: "Smart Scripts",
    description: "Extract the core hook and structure in seconds.",
  },
  {
    icon: "translate",
    title: "Global Reach",
    description: "Localize your message in 30+ languages.",
  },
] as const;

export function InspirationRow() {
  return (
    <div className="mt-xl grid grid-cols-1 gap-lg opacity-80 md:grid-cols-3">
      {INSPIRATION_ITEMS.map((item) => (
        <div key={item.title} className="flex flex-col gap-xs p-md">
          <Icon name={item.icon} className="mb-2 text-primary" />
          <h3 className="font-[family-name:var(--font-geist-sans)] text-label-md font-bold text-on-surface">
            {item.title}
          </h3>
          <p className="font-[family-name:var(--font-inter)] text-body-sm text-on-surface-variant">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}
