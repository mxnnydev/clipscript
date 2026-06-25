import { cn } from "@/lib/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "neutral" | "success";
  className?: string;
  icon?: React.ReactNode;
}

const variantStyles: Record<NonNullable<BadgeProps["variant"]>, string> = {
  accent: "bg-primary-container text-on-primary-container",
  neutral: "bg-secondary-container text-on-secondary-container",
  success: "bg-primary-container text-on-primary-container",
};

export function Badge({
  children,
  variant = "neutral",
  className,
  icon,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-lg px-sm py-xs text-label-sm font-bold",
        variantStyles[variant],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
