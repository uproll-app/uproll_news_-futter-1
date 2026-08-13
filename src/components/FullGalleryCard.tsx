import React, { useState, useRef } from 'react';
import { Bookmark, Share2, ChevronLeft, ChevronRight } from 'lucide-react';

export interface GalleryPhoto {
  id: string;
  url: string;
  title?: string;
  caption?: string;
}

const DEFAULT_FULL_GALLERY_IMAGES: GalleryPhoto[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop',
    title: 'Traditional Bridal Elegance',
    caption: 'Rashmika Mandanna in traditional gold jewellery & silk saree for bridal shoot',
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop',
    title: 'Heritage Gold Craftsmanship',
    caption: 'Intricate temple jewellery and layered gold necklace styling',
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
    title: 'Cinematic Portrait',
    caption: 'Expressive close-up capturing radiant smile and royal bridal glow',
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop',
    title: 'Royal Wedding Couture',
    caption: 'Designer crimson lehenga with antique zari embroidery details',
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
    title: 'High Fashion Still',
    caption: 'Editorial portrait shot under warm studio spotlighting',
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
    title: 'Behind the Scenes',
    caption: 'Celebrity stylist touch-up before the grand red carpet entry',
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop',
    title: 'Sunset Outdoor Session',
    caption: 'Golden hour outdoor portraits highlighting intricate gold ornaments',
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000&auto=format&fit=crop',
    title: 'Contemporary Ethnic Look',
    caption: 'Modern fusion drape paired with antique kundan nose ring & maang tikka',
  },
  {
    id: 'g9',
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop',
    title: 'Festive Celebration Stills',
    caption: 'Candid smiles during the ceremonial grand feast gathering',
  },
  {
    id: 'g10',
    url: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1000&auto=format&fit=crop',
    title: 'Grand Finale Pose',
    caption: 'Full length couture display featuring signature South Indian handloom silk',
  },
];

interface FullGalleryCardProps {
  images?: GalleryPhoto[];
  onShare?: () => void;
}

export const FullGalleryCard: React.FC<FullGalleryCardProps> = ({
  images = DEFAULT_FULL_GALLERY_IMAGES,
  onShare,
}) => {
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  const touchStartX = useRef<number | null>(null);

  const handleNextImg = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImgIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImg = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Horizontal touch swipe handling for sliding gallery images
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX < -35) {
      handleNextImg();
    } else if (deltaX > 35) {
      handlePrevImg();
    }
    touchStartX.current = null;
  };

  const currentPhoto = images[activeImgIndex] || images[0];

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[580px] sm:h-[620px] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-black shadow-2xl select-none group border border-zinc-800/80"
    >
      {/* 1. Full Display Image */}
      <img
        src={currentPhoto.url}
        alt={currentPhoto.caption || 'Gallery photo'}
        className="w-full h-full object-cover transition-all duration-500 ease-out"
      />

      {/* Vignette Overlay for top/bottom contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent via-60% to-black/70 pointer-events-none" />

      {/* 2. Top-Right Action Controls (Bookmark & Share buttons) */}
      <div className="absolute top-4 right-4 flex items-center gap-2.5 z-20">
        {/* Bookmark Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsBookmarked(!isBookmarked);
          }}
          className="w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md flex items-center justify-center text-white transition-all shadow-lg border border-white/15 cursor-pointer active:scale-95"
          title="Bookmark Gallery"
        >
          <Bookmark
            className={`w-4 h-4 ${
              isBookmarked ? 'text-[#A2D5B1] fill-[#A2D5B1]' : 'text-white'
            }`}
          />
        </button>

        {/* Share Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (onShare) onShare();
          }}
          className="w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md flex items-center justify-center text-white transition-all shadow-lg border border-white/15 cursor-pointer active:scale-95"
          title="Share Gallery"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* 3. Subtle Tap Navigation Zones (Left / Right half) */}
      <div
        onClick={handlePrevImg}
        className="absolute top-16 left-0 bottom-16 w-1/3 z-10 cursor-pointer flex items-center justify-start pl-2 opacity-0 hover:opacity-100 transition-opacity"
      >
        <div className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center border border-white/20">
          <ChevronLeft className="w-5 h-5" />
        </div>
      </div>
      <div
        onClick={handleNextImg}
        className="absolute top-16 right-0 bottom-16 w-1/3 z-10 cursor-pointer flex items-center justify-end pr-2 opacity-0 hover:opacity-100 transition-opacity"
      >
        <div className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center border border-white/20">
          <ChevronRight className="w-5 h-5" />
        </div>
      </div>

      {/* 4. Bottom Horizontal Pagination Dots / Pill Indicator Bar (Matching image.png) */}
      <div className="absolute bottom-5 inset-x-0 flex items-center justify-center gap-1.5 z-20 px-4">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => {
              e.stopPropagation();
              setActiveImgIndex(idx);
            }}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === activeImgIndex
                ? 'w-7 h-2 bg-[#A2D5B1] shadow-md shadow-[#A2D5B1]/30'
                : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`}
            title={`Go to photo ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
