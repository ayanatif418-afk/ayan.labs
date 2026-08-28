"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Download, X, ZoomIn, ZoomOut } from "lucide-react";

interface LightboxProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  onClose: () => void;
  downloadable?: boolean;
}

export function Lightbox({ src, alt, width, height, onClose, downloadable }: LightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-void/92 p-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="absolute right-6 top-6 flex gap-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setZoomed((z) => !z);
          }}
          aria-label={zoomed ? "Zoom out" : "Zoom in"}
          className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:text-gold"
        >
          {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
        </button>
        {downloadable && (
          <a
            href={src}
            download
            onClick={(e) => e.stopPropagation()}
            aria-label="Download"
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:text-gold"
          >
            <Download size={18} />
          </a>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:text-gold"
        >
          <X size={20} />
        </button>
      </div>

      <div
        className={`relative overflow-auto ${zoomed ? "max-h-[92vh] max-w-[92vw] cursor-zoom-out" : "max-h-[85vh] max-w-3xl cursor-zoom-in"}`}
        onClick={(e) => {
          e.stopPropagation();
          setZoomed((z) => !z);
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={
            zoomed
              ? "h-auto w-auto max-w-none rounded-lg object-contain"
              : "h-auto max-h-[85vh] w-auto rounded-lg object-contain transition-transform duration-300"
          }
        />
      </div>
    </div>
  );
}
