"use client";

import { useRef, useState } from "react";
import type { CaseVideo, Lang } from "../cases";

// The ads we made for one case. A tile shows its cover until clicked,
// then plays in place with sound and controls. Starting one video
// pauses any other on the page.
export default function CaseVideos({ videos, lang, realLabel }: { videos: CaseVideo[]; lang: Lang; realLabel: string }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
      {videos.map((v) => (
        <VideoTile key={v.id} v={v} lang={lang} realLabel={realLabel} />
      ))}
    </div>
  );
}

function VideoTile({ v, lang, realLabel }: { v: CaseVideo; lang: Lang; realLabel: string }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const title = v.title[lang];

  const pauseOthers = () => {
    document.querySelectorAll<HTMLVideoElement>("video[data-case-video]").forEach((el) => {
      if (el !== ref.current) el.pause();
    });
  };

  return (
    <figure className="flex flex-col gap-2.5 min-w-0">
      <div className="relative aspect-[9/16] overflow-hidden border-2 border-[#f4f4f4]/25 bg-[#111]">
        {playing ? (
          <video
            ref={ref}
            data-case-video
            src={`/videos/${v.id}.mp4`}
            poster={`/videos/thumbnails/${v.id}.webp`}
            controls
            autoPlay
            playsInline
            onPlay={pauseOthers}
            className="absolute inset-0 w-full h-full object-cover bg-black"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={title}
            className="group absolute inset-0 w-full h-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/videos/thumbnails/${v.id}.webp`}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#f4f4f4] text-black flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="w-6 h-6 ml-1" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="absolute bottom-2.5 right-2.5 font-mono text-[10px] font-bold tabular-nums text-white/85 bg-black/60 px-1.5 py-0.5">
              0:{String(v.duration).padStart(2, "0")}
            </span>
            {v.real && (
              <span className="absolute top-2.5 left-2.5 font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-[0.18em] text-black bg-[#f4f4f4] px-2 py-1">
                {realLabel}
              </span>
            )}
          </button>
        )}
      </div>
      <figcaption className="text-[13px] md:text-[14px] font-bold text-[#f4f4f4] leading-snug">{title}</figcaption>
    </figure>
  );
}
