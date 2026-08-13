import React, { useState } from 'react';
import { ArrowLeft, Share2, Bookmark, Heart, Clock, User, MessageCircle, Tag, Eye, Clapperboard, Star } from 'lucide-react';
import { ImdbMovieReviewSection } from './ImdbMovieReviewSection';
import { InteractivePoll } from './InteractivePoll';
import { ImageGallerySlider } from './ImageGallerySlider';

export interface ArticleData {
  id: string;
  type?: 'movie' | 'news' | 'poll' | 'gallery' | 'background' | 'quiz';
  title: string;
  category: string;
  genres?: string[];
  featureImage: string;
  summary: string;
  director?: string;
  author?: string;
  date?: string;
  rating?: string;
  year?: string;
  duration?: string;
  votesCount?: string;
  pollQuestion?: string;
  pollOptions?: { id: string; text: string; votes: number }[];
  quizQuestion?: string;
  quizOptions?: { id: string; text: string }[];
  quizCorrectId?: string;
  quizExplanation?: string;
}

interface ArticleDetailViewProps {
  article: ArticleData;
  onBack: () => void;
  onOpenLogin: () => void;
}

export const ArticleDetailView: React.FC<ArticleDetailViewProps> = ({
  article,
  onBack,
  onOpenLogin,
}) => {
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [likesCount, setLikesCount] = useState<number>(3420);
  const [isLiked, setIsLiked] = useState<boolean>(false);

  const handleLike = () => {
    if (!isLiked) {
      setLikesCount((p) => p + 1);
      setIsLiked(true);
    } else {
      setLikesCount((p) => p - 1);
      setIsLiked(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.summary,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Article link copied to clipboard!');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between bg-[#08090C] text-white min-h-full animate-slide-from-right relative overflow-hidden font-sans">
      {/* Top Header Bar with Back Arrow */}
      <div className="sticky top-0 z-30 bg-[#08090C]/90 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-zinc-800/80">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs font-bold">Back to Feed</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className="w-8 h-8 rounded-full bg-zinc-800/80 flex items-center justify-center text-zinc-300 hover:text-white transition-all cursor-pointer"
          >
            <Bookmark
              className={`w-4 h-4 ${
                isBookmarked ? 'text-[#A2D5B1] fill-[#A2D5B1]' : 'text-zinc-300'
              }`}
            />
          </button>
          <button
            onClick={handleShare}
            className="w-8 h-8 rounded-full bg-zinc-800/80 flex items-center justify-center text-zinc-300 hover:text-white transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-zinc-300" />
          </button>
        </div>
      </div>

      {/* Main Detailed Article Scroll Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-5 pb-24">
        {/* Article Meta Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-[#A2D5B1] text-slate-950 font-black text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md">
              FEATURED STORY
            </span>
            <span className="bg-zinc-800 text-zinc-300 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-zinc-700/60">
              Cinema
            </span>
            <span className="bg-zinc-800 text-zinc-300 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-zinc-700/60">
              Action
            </span>
          </div>

          <h1 className="text-2xl sm:text-28 font-black text-white leading-snug tracking-tight">
            {article.title}
          </h1>

          {/* Journalist Bio & Timestamp */}
          <div className="flex items-center justify-between pt-1 border-b border-zinc-800/80 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-400 to-[#A2D5B1] p-0.5">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
                  alt="Author"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">Anandakrishnan R.</p>
                <p className="text-[10px] text-zinc-400">Senior Film Critic • Uproll Cinema</p>
              </div>
            </div>

            <div className="text-right text-[10px] text-zinc-400 font-medium space-y-0.5">
              <p className="flex items-center gap-1 justify-end">
                <Clock className="w-3 h-3 text-zinc-500" />
                <span>Aug 13, 2026</span>
              </p>
              <p className="flex items-center gap-1 justify-end text-zinc-300">
                <Eye className="w-3 h-3 text-zinc-500" />
                <span>24.8k reads</span>
              </p>
            </div>
          </div>
        </div>

        {/* Feature Image Passed From Main Card */}
        <div className="relative w-full h-[260px] sm:h-[320px] rounded-2xl overflow-hidden border border-zinc-800/90 shadow-2xl">
          <img
            src={article.featureImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

          {/* Rating Badge Overlay */}
          <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-400/40 text-amber-400 font-extrabold text-xs flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{article.rating || 'IMDb Rating: 8.8 / 10'}</span>
          </div>
        </div>

        {/* Article Body - Paragraphs & Content */}
        <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
          <p className="text-sm font-semibold text-zinc-200 leading-relaxed bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
            {article.summary}
          </p>

          <p>
            Director Vysakh delivers a cinematic spectacle that blends international action scale with deeply rooted emotional stakes. The storyline moves at a breakneck pace from the glittery skyscrapers of Dubai to the rugged backdrops of Kerala.
          </p>

          {/* Pull Quote Box */}
          <blockquote className="my-3 p-4 bg-[#121A15] border-l-4 border-[#A2D5B1] rounded-r-xl italic text-xs sm:text-sm text-zinc-200 font-medium">
            "The desert chase sequence during the pre-climax sets a new benchmark for technical excellence in South Indian cinema."
          </blockquote>

          <p>
            Jakes Bejoy's score acts as the spine of the narrative, giving every hero entry and confrontation scene an adrenaline surge. Shaji Kumar's camera work captures both ultra-modern urban landscapes and rain-soaked rural fights with stunning texture.
          </p>
        </div>

        {/* Story Type Specific Embedded Widget */}
        {article.type === 'poll' && (
          <div className="pt-2">
            <InteractivePoll question={article.pollQuestion} initialOptions={article.pollOptions} />
          </div>
        )}

        {article.type === 'gallery' && (
          <div className="pt-2">
            <ImageGallerySlider />
          </div>
        )}

        {(!article.type || article.type === 'movie') && (
          <div className="pt-2">
            <ImdbMovieReviewSection />
          </div>
        )}

        {/* Tags Row */}
        <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-zinc-800/80">
          <Tag className="w-3.5 h-3.5 text-zinc-500" />
          {['Khalifa', 'Vysakh', 'MalayalamCinema', 'DubaiShooting', 'MassEntertainer'].map((tag) => (
            <span
              key={tag}
              className="bg-zinc-900 text-zinc-400 hover:text-white text-[11px] font-medium px-2.5 py-1 rounded-full border border-zinc-800 cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Likes & Share Action Bar */}
        <div className="bg-zinc-900/90 rounded-2xl p-4 border border-zinc-800 flex items-center justify-between">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
              isLiked
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                : 'bg-zinc-800 text-zinc-300 hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{likesCount.toLocaleString()} Likes</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#A2D5B1] text-slate-950 font-extrabold text-xs cursor-pointer hover:bg-[#92C8A1]"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Article</span>
          </button>
        </div>
      </div>
    </div>
  );
};
