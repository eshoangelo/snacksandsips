"use client";

import { useEffect, useRef } from "react";

/**
 * Muted, looping background video that behaves on phones.
 *
 * - It downloads and plays only while it is on screen, so opening a page
 *   doesn't load every video at once.
 * - It never takes over the screen. Some iPhone in-app browsers open any
 *   playing video full screen. If that happens, it is closed right away and
 *   every video on the site shows its still image for the rest of the visit.
 *
 * `name` picks /videos/<name>.mp4 and its still image /videos/posters/<name>.jpg.
 */

const STILL_KEY = "sns-videos-still";
const stopAll = new Set<() => void>();

function stillModeOn() {
  try {
    return sessionStorage.getItem(STILL_KEY) === "1";
  } catch {
    return false;
  }
}

function turnOnStillMode() {
  try {
    sessionStorage.setItem(STILL_KEY, "1");
  } catch {
    // private mode: still mode lasts for this page only
  }
  stopAll.forEach((stop) => stop());
}

type WebkitVideo = HTMLVideoElement & {
  webkitDisplayingFullscreen?: boolean;
  webkitExitFullscreen?: () => void;
  webkitPresentationMode?: string;
};

export default function SmartVideo({ name, className = "" }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current as WebkitVideo | null;
    if (!video) return;
    video.muted = true;

    if (stillModeOn() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stopped = false;
    const stop = () => {
      stopped = true;
      video.pause();
      if (video.webkitDisplayingFullscreen) video.webkitExitFullscreen?.();
      if (document.fullscreenElement === video) document.exitFullscreen().catch(() => {});
      if (document.pictureInPictureElement === video) document.exitPictureInPicture().catch(() => {});
    };
    const onTakeover = () => {
      stop();
      turnOnStillMode();
    };
    const onPresentationChange = () => {
      if (video.webkitPresentationMode && video.webkitPresentationMode !== "inline") onTakeover();
    };
    const onFullscreenChange = () => {
      if (document.fullscreenElement === video) onTakeover();
    };

    stopAll.add(stop);
    video.addEventListener("webkitbeginfullscreen", onTakeover);
    video.addEventListener("webkitpresentationmodechanged", onPresentationChange);
    video.addEventListener("enterpictureinpicture", onTakeover);
    document.addEventListener("fullscreenchange", onFullscreenChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (stopped) return;
        if (entry.isIntersecting) {
          video
            .play()
            .then(() => {
              if (video.webkitDisplayingFullscreen) onTakeover();
            })
            .catch(() => {
              // Autoplay blocked (e.g. Low Power Mode): the still image stays up.
            });
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      stopAll.delete(stop);
      video.removeEventListener("webkitbeginfullscreen", onTakeover);
      video.removeEventListener("webkitpresentationmodechanged", onPresentationChange);
      video.removeEventListener("enterpictureinpicture", onTakeover);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={`/videos/posters/${name}.jpg`}
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
      className={`bg-video ${className}`}
    >
      <source src={`/videos/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
