import { cn } from "@/lib/cn";

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number;
}

export function Icon({ name, className, filled = false, size }: IconProps) {
  return (
    <span
      className={cn(
        "material-symbols-outlined leading-none",
        filled && "filled",
        className,
      )}
      style={size ? { fontSize: size } : undefined}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
