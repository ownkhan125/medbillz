"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/cn";

/*
  A YouTube video that loads only when it is clicked. Until then it is a
  local poster image with a play button, so the page stays light and the
  scroll stays smooth. Styles are in styles/pages.css.

  Usage:
    <YouTubeVideo id="tVVB7y0gMOo" title="Hashim walks through a real report"
      poster="/images/weekly-reporting/weekly-report-video.jpg" />
*/
export default function YouTubeVideo({ id, title, poster, className }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cn("video-frame", className)}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="video-poster" onClick={() => setPlaying(true)}>
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" />
          <span className="video-play">
            <Play aria-hidden="true" />
          </span>
          <span className="sr-only">Play video: {title}</span>
        </button>
      )}
    </div>
  );
}
