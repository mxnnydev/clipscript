import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "dark";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  icon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-container text-on-primary-container font-semibold hover:opacity-95 active:scale-[0.98]",
  secondary:
    "bg-surface-container-lowest text-on-surface border border-outline-variant font-semibold hover:bg-surface-container-low active:scale-[0.98]",
  ghost:
    "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface active:scale-[0.95]",
  dark: "bg-on-surface text-surface font-semibold hover:opacity-90 active:scale-[0.98]",
};

export function Button({
  variant = "primary",
  icon,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xxl px-lg py-md text-label-md transition-all duration-150 disabled:pointer-events-none disabled:opacity-50",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
