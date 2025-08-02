"use client";

import { useRef } from "react";
import type { Media } from "@/src/types/typesContent";

function checkSrcType(src: string): "image" | "video" {
  const extension = src.split(".").pop()!.toLowerCase();

  if (["jpg", "jpeg", "png", "gif", "webp"].includes(extension)) {
    return "image";
  } else {
    return "video";
  }
}

export default function Media({
  contentType,
  autoPlay,
  withAudio,
  objectContain,
  src,
  className = "",
  ...props
}: Media & { className?: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  function changeVideoMuted() {
    if (videoRef && videoRef.current) {
      const muted = videoRef.current.muted;

      if (muted) {
        const allVideos: NodeListOf<HTMLVideoElement> | undefined =
          document.querySelectorAll("[data-muted='false']");

        allVideos?.forEach((video) => {
          video.setAttribute("data-muted", `true`);
          video.muted = true;
        });

        videoRef.current.setAttribute("data-muted", `false`);
        videoRef.current.muted = false;
      } else {
        videoRef.current.setAttribute("data-muted", `true`);
        videoRef.current.muted = true;
      }
    }
  }

  return (
    <div
      {...(withAudio
        ? {
            onClick: () => {
              changeVideoMuted();
            },
          }
        : {})}
      {...(contentType
        ? {
            "data-media": contentType,
          }
        : {})}
      {...props}
      data-gsap="item"
      className={`media-wrapper group/media rounded-13 relative flex size-full items-center justify-center overflow-hidden [&:has(video:hover)_.volume-button]:opacity-100 ${className} `}
    >
      {checkSrcType(src) === "video" ? (
        <>
          {withAudio && (
            <div
              className={
                "mute-button text-gray pointer-events-none absolute top-12 left-12 flex size-32 items-center justify-center rounded-full bg-white/60 transition-opacity duration-300 group-hover/media:opacity-100"
              }
            >
              <svg
                className={
                  'size-20 group-has-[[data-muted="false"]]/media:opacity-0'
                }
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 9a5 5 0 0 1 .95 2.293" />
                <path d="M19.364 5.636a9 9 0 0 1 1.889 9.96" />
                <path d="m2 2 20 20" />
                <path d="m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11" />
                <path d="M9.828 4.172A.686.686 0 0 1 11 4.657v.686" />
              </svg>

              <svg
                className={
                  'absolute size-20 opacity-0 group-has-[[data-muted="false"]]/media:opacity-100'
                }
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                <path d="M16 9a5 5 0 0 1 0 6" />
                <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
              </svg>
            </div>
          )}
          <video
            ref={videoRef}
            {...(autoPlay
              ? {
                  autoPlay,
                  src: src,
                }
              : {
                  "data-media-src": src,
                })}
            data-muted="true"
            muted
            loop
            playsInline
            className={`media-element video-element rounded-13 block ${
              objectContain
                ? "max-h-full max-w-full object-contain"
                : "size-full object-cover"
            } ${withAudio ? "cursor-pointer" : ""}`}
          />
        </>
      ) : (
        <img
          {...(autoPlay
            ? {
                src: src,
              }
            : {
                "data-media-src": src,
              })}
          {...(contentType
            ? {
                "data-media": contentType,
              }
            : {})}
          alt="UnstableML"
          className={`media-element image-element rounded-13 block ${
            objectContain
              ? "max-h-full max-w-full object-contain"
              : "size-full object-cover"
          }`}
        />
      )}
    </div>
  );
}
