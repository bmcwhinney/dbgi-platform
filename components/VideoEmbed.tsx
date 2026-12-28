"use client";

import MuxPlayer from "@mux/mux-player-react";

// DBGI brand mapped onto Mux Player's theming API:
// accentColor = interactive highlights (progress fill, hover), primaryColor = icon color,
// secondaryColor = control bar background.
// Do not set --controls-backdrop-color: Mux paints it over the whole frame on hover and pause.
export function VideoEmbed({
  playbackId,
  title,
  poster,
}: {
  playbackId: string;
  title?: string;
  poster?: string;
}) {
  return (
    <MuxPlayer
      streamType="on-demand"
      playbackId={playbackId}
      metadata={{ video_title: title }}
      poster={poster}
      accentColor="#F24C27"
      primaryColor="#FCFBFA"
      secondaryColor="#0D2617"
      style={{
        width: "100%",
        aspectRatio: "16 / 9",
        display: "block",
        fontFamily: "var(--font-public-sans, 'Public Sans'), sans-serif",
        // The cover picture fills the frame, so the paused video never shows around it.
        "--media-object-fit": "cover",
        "--media-object-position": "50% 55%",
      }}
    />
  );
}
