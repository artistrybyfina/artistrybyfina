import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import video1 from "../../assets/image/video1.mp4";
import video2 from "../../assets/image/video2.mp4";
import video3 from "../../assets/image/video3.mp4";
import video8 from "../../assets/image/video8.mp4";
import video5 from "../../assets/image/video5.mp4";
import video6 from "../../assets/image/video6.mp4";
import video7 from "../../assets/image/video7.mp4";
import video9 from "../../assets/image/video9.mp4";
import video11 from "../../assets/image/video11.mp4";
import video12 from "../../assets/image/video12.mp4";
import video13 from "../../assets/image/video13.mp4";
import video14 from "../../assets/image/video14.mp4";
import video15 from "../../assets/image/video15.mp4";
import video16 from "../../assets/image/video016.mp4";
import video18 from "../../assets/image/video018.mp4";
import video19 from "../../assets/image/video024.mp4";
import video20 from "../../assets/image/video025.mp4";
import video22 from "../../assets/image/video022.mp4";
import video27 from "../../assets/image/video021.mp4";
import video28 from "../../assets/image/video027.mp4";

const videos1 = [
  { id: 1, src: video8 },
  { id: 2, src: video14 },
  { id: 3, src: video2 },
  { id: 4, src: video5 },
  { id: 5, src: video12 },
  { id: 6, src: video3 },
  { id: 7, src: video15 },
  { id: 8, src: video16 },
  { id: 9, src: video19 },
  { id: 10, src: video28 },
];

const videos2 = [
  { id: 1, src: video1 },
  { id: 2, src: video8 },
  { id: 3, src: video6 },
  { id: 4, src: video20 },
  { id: 5, src: video13 },
  { id: 6, src: video11 },
  { id: 7, src: video7 },
  { id: 8, src: video9 },
  { id: 9, src: video18 },
  { id: 10, src: video27 },
];

const getLoopWidth = (row: HTMLDivElement, itemCount: number) => {
  const track = row.firstElementChild;
  if (!(track instanceof HTMLElement)) return null;

  const firstItem = track.children[0];
  const repeatedItem = track.children[itemCount];
  if (!(firstItem instanceof HTMLElement) || !(repeatedItem instanceof HTMLElement)) return null;

  return repeatedItem.offsetLeft - firstItem.offsetLeft;
};

const useAutoScrollRow = (
  rowRef: React.RefObject<HTMLDivElement>,
  itemCount: number,
  isPaused: boolean,
  isMobile: boolean,
  direction: 1 | -1,
) => {
  useEffect(() => {
    const row = rowRef.current;
    if (isMobile || isPaused || !row || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const loopWidth = getLoopWidth(row, itemCount);
    if (!loopWidth) return;

    if (direction === -1 && row.scrollLeft === 0) row.scrollLeft = loopWidth;
    const scrollSpeed = loopWidth / 90_000;
    let previousTime = 0;
    let animationFrame = 0;

    const scroll = (time: number) => {
      if (previousTime !== 0) {
        const nextScrollLeft = row.scrollLeft + direction * scrollSpeed * (time - previousTime);
        row.scrollLeft = ((nextScrollLeft % loopWidth) + loopWidth) % loopWidth;
      }

      previousTime = time;
      animationFrame = requestAnimationFrame(scroll);
    };

    animationFrame = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrame);
  }, [isMobile, isPaused, itemCount, rowRef, direction]);
};

const loadVideoSource = (video: HTMLVideoElement) => {
  const source = video.dataset.src;
  if (!source) return;

  video.src = source;
  video.preload = "metadata";
  delete video.dataset.src;
  video.load();
};

interface VideoCardProps {
  video: { id: number; src: string };
  onHover: (id: number | null) => void;
  isHovered: boolean;
  isMobile?: boolean;
}

const VideoCard = ({ video, onHover, isHovered, isMobile = false }: VideoCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    const videoElement = videoRef.current;
    if (!card || !videoElement) return;

    if (typeof IntersectionObserver === "undefined") {
      loadVideoSource(videoElement);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      loadVideoSource(videoElement);
      observer.disconnect();
    }, { rootMargin: "400px" });

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const preparePreviewFrame = (videoElement: HTMLVideoElement) => {
    if (videoElement.duration <= 0 || videoElement.currentTime > 0) return;

    const handleSeeked = () => {
      videoElement.pause();
      videoElement.removeEventListener("seeked", handleSeeked);
    };

    videoElement.addEventListener("seeked", handleSeeked);

    try {
      videoElement.currentTime = 0.01;
    } catch {
      videoElement.removeEventListener("seeked", handleSeeked);
    }
  };

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      loadVideoSource(videoRef.current);
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      ref={cardRef}
      className="flex-shrink-0 w-[200px] h-[280px] lg:w-[260px] lg:h-[364px] mx-3 rounded-xl overflow-hidden relative group isolate border border-white bg-black/5 cursor-pointer shadow-[0_0_14px_2px_rgba(156,163,175,0.48)] transition-shadow duration-300 hover:shadow-[0_0_18px_3px_rgba(156,163,175,0.58)]"
      onMouseEnter={() => onHover(video.id)}
      onMouseLeave={() => onHover(null)}
    >
      <video
        ref={videoRef}
        data-src={video.src}
        className={`absolute inset-0 z-0 w-full h-full object-cover object-center pointer-events-none transition-transform duration-500 ${isHovered ? "scale-110" : "scale-100"}`}
        muted
        loop
        playsInline
        preload="none"
        onLoadedMetadata={(event) => preparePreviewFrame(event.currentTarget)}
        controls={false}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />
      {/* Play/Pause Button */}
      <button
        type="button"
        onClick={handlePlayPause}
        className={`absolute bottom-3 right-3 z-20 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center transition-opacity duration-300 pointer-events-auto ${
          isMobile || isHovered ? "opacity-100" : "opacity-0"
        }`}
      >
        {isPlaying ? (
          <Pause size={18} className="text-black" />
        ) : (
          <Play size={18} className="text-black ml-0.5" />
        )}
      </button>
    </div>
  );
};

const PortfolioVideos = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [isPaused1, setIsPaused1] = useState(false);
  const [isPaused2, setIsPaused2] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);

  useAutoScrollRow(row1Ref, videos1.length, isPaused1, isMobile, 1);
  useAutoScrollRow(row2Ref, videos2.length, isPaused2, isMobile, -1);

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>, itemCount: number) => {
    const row = event.currentTarget;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ? event.deltaX
      : event.deltaY;

    if (delta === 0) return;
    event.preventDefault();

    const loopWidth = getLoopWidth(row, itemCount);
    if (!loopWidth) return;

    row.scrollLeft = ((row.scrollLeft + delta) % loopWidth + loopWidth) % loopWidth;
  };

  // Detect screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // 768px is Tailwind's md breakpoint
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section className="py-20 overflow-hidden bg-[#FBF8F2]">
      <div className="max-w-6xl mx-auto px-4 mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-2xl md:text-5xl font-bold text-foreground"
        >
          Videos
        </motion.h2>
      </div>

      {/* First Row - Manual scroll on mobile, auto-scroll on desktop */}
      <div className="relative mb-6">
        {isMobile ? (
          /* Mobile: Manual scrolling container */
          <div className="overflow-x-auto scrollbar-hide py-4">
            <div className="flex pl-[1px] pr-[10px]">
              {videos1.map((video, index) => (
                <VideoCard
                  key={`row1-mobile-${index}`}
                  video={video}
                  onHover={setHoveredId}
                  isHovered={hoveredId === video.id}
                  isMobile={true}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Desktop: Auto-scroll with manual wheel control */
          <div
            ref={row1Ref}
            role="region"
            aria-label="Portfolio videos, first row"
            tabIndex={0}
            className="overflow-x-auto scrollbar-hide py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            onMouseEnter={() => setIsPaused1(true)}
            onMouseLeave={() => setIsPaused1(false)}
            onWheel={(event) => handleWheel(event, videos1.length)}
          >
            <div className="flex w-max">
              {[...videos1, ...videos1].map((video, index) => (
                <VideoCard
                  key={`row1-desktop-${index}`}
                  video={video}
                  onHover={setHoveredId}
                  isHovered={hoveredId === video.id}
                  isMobile={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Second Row - Auto-scroll with manual override on mobile */}
      <div className="relative">
        {isMobile ? (
          /* Mobile: Auto-scrolling with manual scroll capability */
          <div className="overflow-x-auto scrollbar-hide py-4">
            <div
              className="flex pl-[3px] pr-[3px]"
              style={{
                animation: isPaused2 ? "none" : "scroll-left 30s linear infinite",
              }}
              onTouchStart={() => setIsPaused2(true)}
              onTouchEnd={() => setIsPaused2(false)}
            >
              {[...videos2, ...videos2].map((video, index) => (
                <VideoCard
                  key={`row2-mobile-${index}`}
                  video={video}
                  onHover={setHoveredId}
                  isHovered={hoveredId === video.id}
                  isMobile={true}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Desktop: Auto-scroll with manual wheel control */
          <div
            ref={row2Ref}
            role="region"
            aria-label="Portfolio videos, second row"
            tabIndex={0}
            className="overflow-x-auto scrollbar-hide py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            onMouseEnter={() => setIsPaused2(true)}
            onMouseLeave={() => setIsPaused2(false)}
            onWheel={(event) => handleWheel(event, videos2.length)}
          >
            <div className="flex w-max">
              {[...videos2, ...videos2].map((video, index) => (
                <VideoCard
                  key={`row2-desktop-${index}`}
                  video={video}
                  onHover={setHoveredId}
                  isHovered={hoveredId === video.id}
                  isMobile={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioVideos;
