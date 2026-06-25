import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const NAV_ITEMS: { label: string; href: string; active?: boolean }[] = [
  { label: "Dashboard", href: "#", active: true },
  { label: "History", href: "#" },
  { label: "Pricing", href: "#" },
];

interface NavbarProps {
  onNewTranscript?: () => void;
}

export function Navbar({ onNewTranscript }: NavbarProps) {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-outline-variant bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-margin-mobile py-sm md:px-margin-desktop">
        <div className="flex items-center gap-2 font-[family-name:var(--font-geist-sans)] text-headline-sm font-bold text-on-surface">
          <Icon name="movie_edit" filled className="text-primary text-[32px]" />
          <span>ClipScript</span>
        </div>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-xl md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`relative font-[family-name:var(--font-geist-sans)] text-label-md font-medium transition-colors ${
                item.active
                  ? "text-on-surface after:absolute after:right-0 after:-bottom-[21px] after:left-0 after:h-[2px] after:rounded-full after:bg-primary-container after:content-['']"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-sm md:gap-md">
          <button
            type="button"
            className="rounded-full p-sm text-on-surface-variant transition-colors hover:bg-surface-container-low active:scale-95"
            aria-label="Notifications"
          >
            <Icon name="notifications" />
          </button>

          <Button
            variant="primary"
            icon={<Icon name="add" size={20} />}
            onClick={onNewTranscript}
            className="hidden px-md py-sm text-label-sm sm:flex"
          >
            New transcript
          </Button>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-primary-container font-[family-name:var(--font-geist-sans)] text-label-sm font-bold text-on-primary-container"
            aria-label="User profile"
          >
            CS
          </button>
        </div>
      </div>
    </header>
  );
}
