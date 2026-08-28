"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";

function InstagramIcon({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const ICONS = {
  instagram: InstagramIcon,
  whatsapp: MessageCircle,
  mail: Mail,
};

interface MagneticCardProps {
  href: string;
  icon: keyof typeof ICONS;
  label: string;
  value: string;
}

export function MagneticCard({ href, icon, label, value }: MagneticCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const Icon = ICONS[icon];

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 200, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    x.set((relX - rect.width / 2) * 0.15);
    y.set((relY - rect.height / 2) * 0.15);
    el.style.setProperty("--mx", `${(relX / rect.width) * 100}%`);
    el.style.setProperty("--my", `${(relY / rect.height) * 100}%`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={icon === "mail" ? undefined : "_blank"}
      rel={icon === "mail" ? undefined : "noopener noreferrer"}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      className="glass glass-edge group relative flex flex-col gap-4 overflow-hidden rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]"
    >
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(160px circle at var(--mx, 50%) var(--my, 50%), rgba(212,175,55,0.18), transparent 70%)",
        }}
      />
      <div className="relative flex items-center justify-between">
        <Icon size={20} className="text-gold" aria-hidden="true" />
        <ArrowUpRight
          size={16}
          className="text-ink-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
          aria-hidden="true"
        />
      </div>
      <div className="relative">
        <div className="font-heading text-xs uppercase tracking-[0.15em] text-ink-faint">
          {label}
        </div>
        <div className="mt-1 font-heading text-sm font-medium text-ink">{value}</div>
      </div>
    </motion.a>
  );
}
