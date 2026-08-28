import { clsx } from "clsx";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return <div className={clsx("glass glass-edge rounded-2xl", className)}>{children}</div>;
}
