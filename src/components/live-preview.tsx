"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const FRAME_W = 1280;
const FRAME_H = 800;

// Browser frame around a live site. The iframe mounts only when the frame is near the viewport.
// Without an embed it shows the screenshot. The "Open live" link is always there.
export function LivePreview({ name, host, href, embedUrl, image }: { name: string; host: string; href: string; embedUrl?: string; image?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / FRAME_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    if (!embedUrl) return () => ro.disconnect();
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [embedUrl]);

  return (
    <div className="preview-frame border border-line bg-[#18181b]">
      <div className="flex items-center justify-between gap-2 border-b border-line px-2 py-1">
        <span className="flex items-center gap-[6px]" aria-hidden>
          <i className="dot block h-[7px] w-[7px] rounded-full bg-line" />
          <i className="dot block h-[7px] w-[7px] rounded-full bg-line" />
          <i className="dot block h-[7px] w-[7px] rounded-full bg-line" />
        </span>
        <span className="label truncate">{host}</span>
        <a href={href} target="_blank" rel="noopener noreferrer" className="label shrink-0 !text-accent">
          Open live <span className="arrow">↗</span>
        </a>
      </div>
      <a href={href} target="_blank" rel="noopener noreferrer" data-cursor="Open" tabIndex={-1} aria-hidden="true" className="block">
        <div ref={box} className="relative w-full overflow-hidden" style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}` }}>
          {embedUrl ? (
            near && (
              <iframe
                src={embedUrl}
                title={`${name} live preview`}
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                tabIndex={-1}
                className="pointer-events-none absolute left-0 top-0 origin-top-left border-0 bg-white"
                style={{
                  width: FRAME_W,
                  height: FRAME_H,
                  transform: `scale(${scale})`,
                }}
              />
            )
          ) : image ? (
            <Image src={image} alt={`${name} homepage`} fill sizes="(min-width: 1024px) 720px, 100vw" quality={70} className="object-cover object-top" />
          ) : null}
        </div>
      </a>
    </div>
  );
}
