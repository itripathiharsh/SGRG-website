"use client";

import { useEffect, useRef, useState } from "react";
import {
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface StoryChapter {
  video: string;
  poster: string;
  tag: string;
  title: string;
  text: string;
}

export interface Story {
  heading: string;
  description: string;
  chapters: StoryChapter[];
}

/**
 * Pinned video that the visitor plays by scrolling: each chapter owns an equal
 * share of the section and its clip follows the scroll position, forwards and
 * back. With reduced motion the posters stay still.
 */
export function ScrollStory({ story }: { story: Story }) {
  const section = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const reduced = useReducedMotion();
  const near = useInView(section, { once: true, margin: "100% 0px" });
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const count = story.chapters.length;

  function seek(progress: number) {
    const index = Math.min(count - 1, Math.max(0, Math.floor(progress * count)));
    setActive(index);
    if (reduced) return;
    const video = videos.current[index];
    if (!video || !video.duration) return;
    const local = Math.min(1, Math.max(0, progress * count - index));
    const time = local * (video.duration - 0.05);
    // Waiting for the last seek to land keeps fast scrolling smooth.
    if (!video.seeking && Math.abs(video.currentTime - time) > 0.03) {
      video.currentTime = time;
    }
  }

  useMotionValueEvent(scrollYProgress, "change", seek);

  // iOS only paints seeked frames after a video has been started once.
  useEffect(() => {
    if (!near) return;
    for (const video of videos.current) {
      video
        ?.play()
        .then(() => {
          video.pause();
          seek(scrollYProgress.get());
        })
        .catch(() => {});
    }
  }, [near]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section
      ref={section}
      aria-label={story.heading}
      className="relative bg-[#0b1a2e] text-white"
      style={{ height: `${count * 170}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
        <div className="container">
          <div className="mx-auto w-full max-w-[min(1100px,calc((100vh-280px)*16/9))] max-lg:max-w-none">
            <h2 className="text-[clamp(24px,2.5vw,34px)] font-semibold leading-[1.15]">
              {story.heading}
            </h2>
            <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-white/75 md:text-[16px]">
              {story.description}
            </p>

            <div className="relative mt-6 aspect-video overflow-hidden rounded-[18px] border border-white/15 bg-[#14213d]">
              {story.chapters.map((chapter, i) => (
                <video
                  key={chapter.video}
                  ref={(node) => {
                    videos.current[i] = node;
                  }}
                  src={near ? chapter.video : undefined}
                  poster={chapter.poster}
                  muted
                  playsInline
                  preload="auto"
                  aria-hidden
                  onLoadedMetadata={() => seek(scrollYProgress.get())}
                  onSeeked={() => seek(scrollYProgress.get())}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                    i === active ? "opacity-100" : "opacity-0"
                  )}
                />
              ))}
              <div className="absolute bottom-0 right-0 flex h-[30%] w-[34%] flex-col justify-center rounded-tl-[18px] bg-[#0b1a2e] px-[2.5%]">
                <p className="text-[clamp(12px,1.6vw,24px)] font-semibold leading-tight text-[var(--color-brand-amber)]">
                  {story.chapters[active].tag}
                </p>
                <p className="mt-1 text-[14px] leading-snug text-white/85 max-md:hidden">
                  {story.chapters[active].title}
                </p>
              </div>
            </div>

            <p
              aria-live="polite"
              className="mt-4 min-h-[48px] text-[15px] leading-relaxed text-white/85 md:text-[17px]"
            >
              {story.chapters[active].text}
            </p>
            <div aria-hidden className="mt-4 flex gap-2">
              {story.chapters.map((chapter, i) => (
                <span
                  key={chapter.tag}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors duration-500",
                    i <= active ? "bg-[var(--color-brand-orange)]" : "bg-white/15"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
