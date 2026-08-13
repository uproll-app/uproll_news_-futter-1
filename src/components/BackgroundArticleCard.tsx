import React, { useState, useRef } from 'react';
import { Bookmark, Share2, ChevronLeft, ChevronRight } from 'lucide-react';

const DEFAULT_BACKGROUND_IMAGES: string[] = [
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1000&auto=format&fit=crop',
];

interface BackgroundArticleCardProps {
  image?: string;
  images?: string[];
  bgImage?: string;
  title?: string;
  isWhiteMode?: boolean;
  onShare?: () => void;
  onSelect?: () => void;
}

export const BackgroundArticleCard: React.FC<BackgroundArticleCardProps> = ({
  image,
  images = DEFAULT_BACKGROUND_IMAGES,
  bgImage,
  title = 'Rasmika Weeding Photos',
  isWhiteMode = false,
  onShare,
  onSelect,
}) => {
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  // Combine fallback image or full images list
  const photoList = images && images.length >= 10 ? images : [image || DEFAULT_BACKGROUND_IMAGES[0], ...DEFAULT_BACKGROUND_IMAGES.slice(1)];
  const currentPhoto = photoList[activeImgIndex] || photoList[0];
  const displayBg = bgImage || currentPhoto;

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImgIndex((prev) => (prev + 1) % photoList.length);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImgIndex((prev) => (prev - 1 + photoList.length) % photoList.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX < -35) {
      handleNext();
    } else if (deltaX > 35) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={onSelect}
      className={`relative w-full flex-1 h-full rounded-[24px] overflow-hidden shadow-2xl select-none group border cursor-pointer flex flex-col justify-between transition-colors ${
        isWhiteMode ? 'bg-slate-900 border-slate-300' : 'bg-black border-zinc-800/80'
      }`}
    >
      {/* 1. Blurred Background Image Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={displayBg}
          alt="Background visual"
          className="w-full h-full object-cover scale-110 filter blur-md brightness-[0.65] transform transition-all duration-700"
        />
        {/* Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/85" />
      </div>

      {/* 2. Top Right Floating Controls (Bookmark & Share Buttons) */}
      <div className="relative z-20 p-4 flex justify-between items-center">
        {/* Photo Counter Pill */}
        <div className="bg-black/50 backdrop-blur-md text-white font-extrabold text-xs px-3 py-1.5 rounded-full border border-white/15">
          {activeImgIndex + 1} / {photoList.length}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsBookmarked(!isBookmarked);
            }}
            className="w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md flex items-center justify-center text-white transition-all shadow-lg border border-white/15 cursor-pointer active:scale-95"
            title="Bookmark"
          >
            <Bookmark
              className={`w-4 h-4 ${
                isBookmarked ? 'text-[#A2D5B1] fill-[#A2D5B1]' : 'text-white'
              }`}
            />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onShare) onShare();
            }}
            className="w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md flex items-center justify-center text-white transition-all shadow-lg border border-white/15 cursor-pointer active:scale-95"
            title="Share"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. Centered Inner Featured Image Card with Left/Right Touch Tap Controls */}
      <div className="relative z-10 px-5 flex-1 flex items-center justify-center">
        <div className="relative w-full h-[360px] sm:h-[400px] rounded-[32px] overflow-hidden shadow-2xl border border-white/15 group-hover:scale-[1.01] transition-transform duration-500">
          <img
            src={currentPhoto}
            alt={title}
            className="w-full h-full object-cover transition-all duration-500"
          />

          {/* Left Arrow Tap Overlay */}
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-white flex items-center justify-center border border-white/10 opacity-70 hover:opacity-100 transition-opacity cursor-pointer z-20"
            title="Previous Photo"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Tap Overlay */}
          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-white flex items-center justify-center border border-white/10 opacity-70 hover:opacity-100 transition-opacity cursor-pointer z-20"
            title="Next Photo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 4. Bottom Title & 10 Pagination Indicator Dots */}
      <div className="relative z-20 pb-6 pt-3 px-6 flex flex-col items-center space-y-3.5 text-center">
        {/* Title */}
        <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-wide capitalize drop-shadow-md">
          {title}
        </h2>

        {/* 10 Pagination Dots Indicator (Matching image.png: Active Lime pill + remaining dots) */}
        <div className="flex items-center justify-center gap-1.5 max-w-full overflow-x-auto no-scrollbar py-1">
          {photoList.map((_, idx) => {
            const isActive = idx === activeImgIndex;
            return (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImgIndex(idx);
                }}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  isActive
                    ? 'w-7 h-2 bg-[#A2D5B1] shadow-md shadow-[#A2D5B1]/40'
                    : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                }`}
                title={`Go to photo ${idx + 1}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

