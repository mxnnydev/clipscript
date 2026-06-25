import { Icon } from "@/components/ui/Icon";

const FOOTER_LINKS = ["Terms", "Privacy", "Support"] as const;

export function Footer() {
  return (
    <footer className="mt-auto border-t border-outline-variant bg-surface">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-md px-margin-mobile py-xl md:flex-row md:px-margin-desktop">
        <div className="flex items-center gap-2 font-[family-name:var(--font-geist-sans)] text-headline-sm font-bold text-on-surface">
          <Icon name="movie_edit" filled className="text-primary text-[24px]" />
          <span>ClipScript</span>
        </div>

        <p className="text-center font-[family-name:var(--font-inter)] text-body-sm text-on-surface-variant">
          © 2024 ClipScript AI. Built for the next generation of creators.
        </p>

        <div className="flex items-center gap-lg">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              className="font-[family-name:var(--font-inter)] text-body-sm text-on-surface-variant transition-colors hover:text-on-surface"
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
