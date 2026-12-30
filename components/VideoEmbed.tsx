"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

// The player is large, so it arrives after the page, and only on stories that have a video.
const MuxPlayer = dynamic(() => import("@mux/mux-player-react"), { ssr: false });

// DBGI brand mapped onto Mux Player's theming API:
// accentColor = interactive highlights (progress fill, hover), primaryColor = icon color,
// secondaryColor = control bar background.
// Do not set --controls-backdrop-color: Mux paints it over the whole frame on hover and pause.
export function VideoEmbed({
  playbackId,
  title,
  children,
}: {
  playbackId: string;
  title?: string;
  /** The cover picture. It shows at once, and the player then uses the same file. */
  children?: ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [cover, setCover] = useState<string | null>(null);

  useEffect(() => {
    const picture = frame.current?.querySelector("img");
    if (!picture) return setCover("");
    const ready = () => setCover(picture.currentSrc);
    if (picture.complete) return ready();
    picture.addEventListener("load", ready, { once: true });
    picture.addEventListener("error", ready, { once: true });
    return () => {
      picture.removeEventListener("load", ready);
      picture.removeEventListener("error", ready);
    };
  }, []);

  return (
    <div className="video-frame" ref={frame}>
      {children}
      {cover !== null && (
        <MuxPlayer
          streamType="on-demand"
          playbackId={playbackId}
          metadata={{ video_title: title }}
          poster={cover || undefined}
          accentColor="#F24C27"
          primaryColor="#FCFBFA"
          secondaryColor="#0D2617"
          style={{
            fontFamily: "var(--font-public-sans, 'Public Sans'), sans-serif",
            // The cover picture fills the frame, so the paused video never shows around it.
            "--media-object-fit": "cover",
            "--media-object-position": "50% 55%",
          }}
        />
      )}
    </div>
  );
}
