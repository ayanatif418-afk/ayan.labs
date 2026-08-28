"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";
import type { WebProject } from "@/lib/data/webProjects";

interface BrowserMockupProps {
  project: WebProject;
}

export default function BrowserMockup({ project }: BrowserMockupProps) {
  const [live, setLive] = useState(false);
  const domain = project.url.replace(/^https?:\/\//, "");

  return (
    <div className="glass glass-edge overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 border-b border-ink/10 bg-elevated-2/60 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
        <span className="ml-3 truncate rounded-full bg-void/60 px-3 py-1 font-heading text-[11px] text-ink-faint">
          {domain}
        </span>
      </div>

      <div className="relative aspect-[16/9] w-full bg-elevated">
        {live ? (
          <>
            <iframe
              src={project.url}
              title={`Live preview of ${project.name}`}
              loading="lazy"
              className="h-full w-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-heading text-xs text-ink transition-colors duration-300 hover:text-gold"
            >
              Open directly <ExternalLink size={11} aria-hidden="true" />
            </a>
          </>
        ) : (
          <>
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.name} website preview`}
                width={project.width}
                height={project.height}
                className="h-full w-full object-cover object-top"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-elevated to-elevated-2">
                <span className="font-editorial text-2xl italic text-ink-faint">
                  {project.name}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setLive(true)}
              className="absolute inset-0 flex items-center justify-center bg-void/0 opacity-0 transition-all duration-300 hover:bg-void/50 hover:opacity-100 focus-visible:bg-void/50 focus-visible:opacity-100"
            >
              <span className="glass flex items-center gap-2 rounded-full px-5 py-2.5 font-heading text-sm text-ink">
                <Play size={14} aria-hidden="true" /> Launch Live Preview
              </span>
              <span className="sr-only">Launch live preview of {project.name}</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
