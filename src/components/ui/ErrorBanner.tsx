import { Icon } from "@/components/ui/Icon";

interface ErrorBannerProps {
  message: string;
  onDismiss?: () => void;
}

export function ErrorBanner({ message, onDismiss }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex items-start gap-md rounded-xl border border-error/20 bg-error-container px-lg py-md text-on-error-container"
    >
      <Icon name="error" className="mt-0.5 shrink-0 text-error" />
      <p className="flex-1 font-[family-name:var(--font-inter)] text-body-sm">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 rounded-lg p-1 transition-colors hover:bg-error/10"
          aria-label="Dismiss error"
        >
          <Icon name="close" size={18} />
        </button>
      )}
    </div>
  );
}
