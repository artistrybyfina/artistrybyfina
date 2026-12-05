import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import video1 from "../../assets/image/video1.mp4";
import video2 from "../../assets/image/video2.mp4";
import video3 from "../../assets/image/video3.mp4";
import video4 from "../../assets/image/video8.mp4";
import video5 from "../../assets/image/video5.mp4";
import video6 from "../../assets/image/video6.mp4";
import video7 from "../../assets/image/video7.mp4";
import video8 from "../../assets/image/video14.mp4";
import video9 from "../../assets/image/video15.mp4";
import video10 from "../../assets/image/video13.mp4";
import video11 from "../../assets/image/video017.mp4";
import video12 from "../../assets/image/video019.mp4";
import video13 from "../../assets/image/video020.mp4";
import video14 from "../../assets/image/video021.mp4";
import video15 from "../../assets/image/video023.mp4";
import video16 from "../../assets/image/video028.mp4";

const loadVideoSource = (video: HTMLVideoElement) => {
  const source = video.dataset.src;
  if (!source) return;

  video.src = source;
  delete video.dataset.src;
  video.load();
};

const videos = [
  video16,
  video1,
  video8,
  video14,
  video4,
  video5,
  video11,
  video12,
  video13,
  video9,
  video10,
  video15
];

const getVideoLoopWidth = (row: HTMLDivElement) => {
  const track = row.firstElementChild;
  if (!(track instanceof HTMLElement)) return null;

  const firstVideo = track.children[0];
  const secondSetStart = track.children[videos.length];

  if (!(firstVideo instanceof HTMLElement) || !(secondSetStart instanceof HTMLElement)) return null;
  return secondSetStart.offsetLeft - firstVideo.offsetLeft;
};

const FeaturedVideos = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const desktopRowRef = useRef<HTMLDivElement | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktopRowHovered, setIsDesktopRowHovered] = useState(false);

  const preparePreviewFrame = (video: HTMLVideoElement) => {
    if (video.duration <= 0 || video.currentTime > 0) return;

    const handleSeeked = () => {
      video.pause();
      video.removeEventListener("seeked", handleSeeked);
    };

    video.addEventListener("seeked", handleSeeked);

    try {
      video.currentTime = 0.01;
    } catch {
      video.removeEventListener("seeked", handleSeeked);
    }
  };

  // Detect screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const videoElements = section.querySelectorAll<HTMLVideoElement>("video[data-src]");
    if (typeof IntersectionObserver === "undefined") {
      videoElements.forEach(loadVideoSource);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLVideoElement)) return;

        const video = entry.target;
        loadVideoSource(video);
        observer.unobserve(video);
      });
    }, { rootMargin: "400px" });

    videoElements.forEach((video) => observer.observe(video));

    return () => observer.disconnect();
  }, [isMobile]);

  useEffect(() => {
    const row = desktopRowRef.current;
    if (
      isMobile ||
      isDesktopRowHovered ||
      playingIndex !== null ||
      !row ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const loopWidth = getVideoLoopWidth(row);
    if (!loopWidth) return;
    const scrollSpeed = loopWidth / 90_000;
    let previousTime = 0;
    let animationFrame = 0;

    const scroll = (time: number) => {
      if (previousTime !== 0) {
        row.scrollLeft += scrollSpeed * (time - previousTime);
        if (row.scrollLeft >= loopWidth) row.scrollLeft -= loopWidth;
      }

      previousTime = time;
      animationFrame = requestAnimationFrame(scroll);
    };

    animationFrame = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrame);
  }, [isDesktopRowHovered, isMobile, playingIndex]);

  // Disable scrolling when video is playing
  useEffect(() => {
    if (playingIndex === null) return;

    const previousDocumentOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = previousDocumentOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [playingIndex]);

  const handlePlayPause = (idx: number) => {
    videoRefs.current.forEach((video, i) => {
      if (video) {
        if (i === idx) {
          if (video.paused) {
            video.play().then(() => {
              setPlayingIndex(idx);
            }).catch(err => {
              console.log('Play error:', err);
              setPlayingIndex(null);
            });
          } else {
            video.pause();
            setPlayingIndex(null);
          }
        } else {
          video.pause();
        }
      }
    });
  };

  return (
    <section ref={sectionRef} className="py-20 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 mb-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-foreground text-center"
        >
          Videos
        </motion.h2>
      </div>

      {/* Videos Row - Conditional rendering based on screen size */}
      <div className="relative">
        {isMobile ? (
          /* Mobile: Manual scrolling container */
          <div className="overflow-x-auto scrollbar-hide px-[8px] py-4">
            <div className="flex gap-6 pb-2">
              {videos.map((videoSrc, index) => (
                <div
                  key={`video-mobile-${index}`}
                  className="flex-shrink-0 w-[260px] h-[280px] rounded-3xl overflow-hidden relative group isolate border border-white bg-black/5 shadow-[0_0_14px_2px_rgba(156,163,175,0.48)] transition-shadow duration-300 hover:shadow-[0_0_18px_3px_rgba(156,163,175,0.58)]"
                >
                  <video
                    ref={el => (videoRefs.current[index] = el)}
                    data-src={videoSrc}
                    className="absolute inset-0 z-0 w-full h-full object-cover object-center pointer-events-none"
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(event) => preparePreviewFrame(event.currentTarget)}
                    controls={false}
                  />
                  <button
                    type="button"
                    aria-label={playingIndex === index ? 'Pause video' : 'Play video'}
                    onClick={() => handlePlayPause(index)}
                    className="absolute bottom-3 right-3 z-20 focus:outline-none pointer-events-auto"
                    tabIndex={0}
                  >
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                      {playingIndex === index ? (
                        // Pause icon
                        <div className="w-4 h-4 flex items-center justify-center">
                          <div className="w-1.5 h-4 bg-black mx-0.5 inline-block" />
                          <div className="w-1.5 h-4 bg-black mx-0.5 inline-block" />
                        </div>
                      ) : (
                        // Play icon
                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-black border-b-[8px] border-b-transparent ml-1" />
                      )}
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Desktop: Scroll horizontally with the mouse wheel */
          <>
            {/* Left Fade */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-12 z-10 bg-gradient-to-r from-white/100 to-transparent" />
            {/* Right Fade */}
            <div className="pointer-events-none absolute right-0 top-0 h-full w-12 z-10 bg-gradient-to-l from-white/100 to-transparent" />
            <div
              ref={desktopRowRef}
              role="region"
              aria-label="Featured videos"
              tabIndex={0}
              className="overflow-x-auto scrollbar-hide py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              onMouseEnter={() => setIsDesktopRowHovered(true)}
              onMouseLeave={() => setIsDesktopRowHovered(false)}
              onWheel={(event) => {
                const row = event.currentTarget;
                if (row.scrollWidth <= row.clientWidth) return;

                const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
                  ? event.deltaX
                  : event.deltaY;

                if (delta !== 0) {
                  event.preventDefault();
                  const loopWidth = getVideoLoopWidth(row);
                  if (!loopWidth) return;

                  row.scrollLeft = ((row.scrollLeft + delta) % loopWidth + loopWidth) % loopWidth;
                }
              }}
            >
              <div className="flex w-max gap-6">
                {[...videos, ...videos].map((videoSrc, index) => (
                  <div
                    key={`video-desktop-${index}`}
                    className="flex-shrink-0 w-[260px] h-[400px] rounded-3xl overflow-hidden relative group isolate border border-white bg-black/5 shadow-[0_0_14px_2px_rgba(156,163,175,0.48)] transition-shadow duration-300 hover:shadow-[0_0_18px_3px_rgba(156,163,175,0.58)]"
                  >
                    <video
                      ref={el => (videoRefs.current[index] = el)}
                      data-src={videoSrc}
                      className="absolute inset-0 z-0 w-full h-full object-cover object-center pointer-events-none group-hover:scale-110 transition-transform duration-500"
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onLoadedMetadata={(event) => preparePreviewFrame(event.currentTarget)}
                      controls={false}
                    />
                    <button
                      type="button"
                      aria-label={playingIndex === index ? 'Pause video' : 'Play video'}
                      onClick={() => handlePlayPause(index)}
                      className="absolute bottom-3 right-3 z-20 focus:outline-none pointer-events-auto"
                      tabIndex={0}
                    >
                      <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                        {playingIndex === index ? (
                          // Pause icon
                          <div className="w-4 h-4 flex items-center justify-center">
                            <div className="w-1.5 h-4 bg-black mx-0.5 inline-block" />
                            <div className="w-1.5 h-4 bg-black mx-0.5 inline-block" />
                          </div>
                        ) : (
                          // Play icon
                          <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-black border-b-[8px] border-b-transparent ml-1" />
                        )}
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default FeaturedVideos;
