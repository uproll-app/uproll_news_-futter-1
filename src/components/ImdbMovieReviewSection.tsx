import React, { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, MessageSquare, Award, CheckCircle } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  likes: number;
  dislikes: number;
  userLiked?: boolean;
}

const CATEGORY_SCORES = [
  { name: 'Action & Choreography', score: 9.6 },
  { name: 'Lead Performance', score: 9.4 },
  { name: 'Music & Background Score', score: 9.2 },
  { name: 'Direction & Execution', score: 8.8 },
  { name: 'Screenplay & Pace', score: 8.4 },
];

const CAST_MEMBERS = [
  {
    name: 'Vysakh',
    role: 'Director',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  },
  {
    name: 'Unni Mukundan',
    role: 'Lead Actor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
  },
  {
    name: 'Jakes Bejoy',
    role: 'Music Director',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
  },
  {
    name: 'Shaji Kumar',
    role: 'Cinematographer',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=200&auto=format&fit=crop',
  },
];

const SAMPLE_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Rahul Nair',
    rating: 10,
    title: 'Pure Mass Theatre Experience! 💥',
    comment: 'Vysakh delivers his finest mass action entertainer after Pulimurugan! The interval sequence and climax action in Dubai deserts are Hollywood level.',
    date: '2 hours ago',
    likes: 184,
    dislikes: 12,
  },
  {
    id: 'r2',
    author: 'Anjali Menon',
    rating: 9,
    title: 'High energy BGM and stellar direction',
    comment: 'Jakes Bejoy bgm elevates every single scene. The screenplay keeps you hooked throughout 2.5 hours without any boring moments.',
    date: '5 hours ago',
    likes: 142,
    dislikes: 8,
  },
  {
    id: 'r3',
    author: 'Kiran Kumar',
    rating: 8,
    title: 'Solid action thriller with great visuals',
    comment: 'Great production values and cinematography. A must watch on big screen for all action lovers.',
    date: '1 day ago',
    likes: 95,
    dislikes: 6,
  },
];

export const ImdbMovieReviewSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(SAMPLE_REVIEWS);
  const [userRating, setUserRating] = useState<number | null>(null);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [showReviewForm, setShowReviewForm] = useState<boolean>(false);
  const [newReviewText, setNewReviewText] = useState<string>('');
  const [newReviewTitle, setNewReviewTitle] = useState<string>('');

  const handleVoteHelpful = (id: string, isLike: boolean) => {
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          if (isLike) {
            return { ...r, likes: r.likes + 1 };
          } else {
            return { ...r, dislikes: r.dislikes + 1 };
          }
        }
        return r;
      })
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    const created: Review = {
      id: Date.now().toString(),
      author: 'You (Verified Viewer)',
      rating: userRating || 9,
      title: newReviewTitle || 'Great Watch!',
      comment: newReviewText,
      date: 'Just now',
      likes: 1,
      dislikes: 0,
    };

    setReviews([created, ...reviews]);
    setNewReviewText('');
    setNewReviewTitle('');
    setShowReviewForm(false);
  };

  return (
    <div className="bg-[#11141A] rounded-2xl p-4 sm:p-5 border border-zinc-800 shadow-xl space-y-5 my-3 text-white">
      {/* IMDb Score Banner Header */}
      <div className="bg-gradient-to-r from-yellow-500/10 via-zinc-900 to-amber-500/10 p-4 rounded-xl border border-yellow-500/30 flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase text-amber-400 tracking-wider">
            <Award className="w-4 h-4 text-amber-400" />
            <span>IMDb Movie Rating</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">8.8</span>
            <span className="text-sm text-zinc-400 font-bold">/ 10</span>
          </div>
          <p className="text-[11px] text-zinc-400 font-medium">
            Based on <span className="text-zinc-200 font-extrabold">14,320 ratings</span>
          </p>
        </div>

        {/* Big Yellow Star */}
        <div className="flex flex-col items-center justify-center bg-amber-400/20 p-3 rounded-2xl border border-amber-400/40">
          <Star className="w-8 h-8 text-amber-400 fill-amber-400" />
          <span className="text-[10px] font-extrabold text-amber-300 mt-1 uppercase">MUST WATCH</span>
        </div>
      </div>

      {/* Category Breakdown Progress Bars */}
      <div className="space-y-2.5 pt-1">
        <h3 className="text-xs font-extrabold uppercase text-zinc-400 tracking-wider">
          Category Score Breakdown
        </h3>
        <div className="space-y-2">
          {CATEGORY_SCORES.map((cat) => (
            <div key={cat.name} className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-zinc-300">
                <span>{cat.name}</span>
                <span className="font-extrabold text-amber-400">{cat.score} / 10</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-[#A2D5B1]"
                  style={{ width: `${(cat.score / 10) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Reader Rating Star Picker (1 to 10) */}
      <div className="bg-zinc-900/90 rounded-xl p-4 border border-zinc-800 space-y-2 text-center">
        <h4 className="text-xs font-extrabold text-zinc-300 uppercase tracking-wider">
          {userRating ? `Your Rating: ${userRating} / 10 Stars` : 'Rate This Movie'}
        </h4>

        {/* 10 Stars Row */}
        <div className="flex items-center justify-center gap-1 sm:gap-1.5 py-1">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((starVal) => {
            const active = (hoverRating || userRating || 0) >= starVal;
            return (
              <button
                key={starVal}
                onMouseEnter={() => setHoverRating(starVal)}
                onMouseLeave={() => setHoverRating(null)}
                onClick={() => {
                  setUserRating(starVal);
                  setShowReviewForm(true);
                }}
                className="p-1 hover:scale-125 transition-transform cursor-pointer"
                title={`Rate ${starVal} / 10`}
              >
                <Star
                  className={`w-4 h-4 sm:w-5 sm:h-5 ${
                    active ? 'text-amber-400 fill-amber-400' : 'text-zinc-700'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {userRating && (
          <p className="text-xs text-[#A2D5B1] font-bold flex items-center justify-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>You rated this {userRating}/10</span>
          </p>
        )}
      </div>

      {/* Write Review Modal / Inline Form */}
      {showReviewForm && (
        <form onSubmit={handleAddReview} className="bg-zinc-900 rounded-xl p-4 border border-[#A2D5B1]/50 space-y-3 animate-fade-in">
          <h4 className="text-xs font-extrabold text-[#A2D5B1] uppercase">Write Your Review</h4>
          <input
            type="text"
            placeholder="Review Title (e.g. Awesome BGM & Action!)"
            value={newReviewTitle}
            onChange={(e) => setNewReviewTitle(e.target.value)}
            className="w-full bg-zinc-800 text-xs text-white rounded-lg p-2.5 border border-zinc-700 focus:outline-none focus:border-[#A2D5B1]"
          />
          <textarea
            rows={3}
            placeholder="Share your thoughts about direction, action, performance..."
            value={newReviewText}
            onChange={(e) => setNewReviewText(e.target.value)}
            className="w-full bg-zinc-800 text-xs text-white rounded-lg p-2.5 border border-zinc-700 focus:outline-none focus:border-[#A2D5B1]"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-2 rounded-lg bg-[#A2D5B1] text-slate-950 font-bold text-xs"
            >
              Post Review
            </button>
            <button
              type="button"
              onClick={() => setShowReviewForm(false)}
              className="px-3 py-2 rounded-lg bg-zinc-800 text-zinc-300 font-bold text-xs"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Cast & Crew Section */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-extrabold uppercase text-zinc-400 tracking-wider">
          Top Cast & Crew
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {CAST_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-2.5 bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800/80"
            >
              <img
                src={member.avatar}
                alt={member.name}
                className="w-9 h-9 rounded-full object-cover border border-zinc-700"
              />
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-white truncate">{member.name}</p>
                <p className="text-[10px] text-zinc-400 font-medium">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Audience Reviews */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase text-zinc-400 tracking-wider flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
            <span>Audience Reviews ({reviews.length})</span>
          </h3>
          <button
            onClick={() => setShowReviewForm(true)}
            className="text-xs text-[#A2D5B1] font-bold hover:underline cursor-pointer"
          >
            + Write Review
          </button>
        </div>

        <div className="space-y-2.5">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-zinc-900/70 p-3.5 rounded-xl border border-zinc-800/80 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-white">{rev.author}</span>
                  <span className="text-[10px] text-zinc-500">• {rev.date}</span>
                </div>
                <div className="flex items-center gap-1 bg-amber-400/10 text-amber-400 font-extrabold text-xs px-2 py-0.5 rounded-full border border-amber-400/20">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <span>{rev.rating}/10</span>
                </div>
              </div>

              <h4 className="text-xs font-bold text-zinc-200">{rev.title}</h4>
              <p className="text-xs text-zinc-300 font-normal leading-relaxed">{rev.comment}</p>

              <div className="flex items-center gap-4 pt-1 text-[11px] text-zinc-400">
                <button
                  onClick={() => handleVoteHelpful(rev.id, true)}
                  className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{rev.likes}</span>
                </button>
                <button
                  onClick={() => handleVoteHelpful(rev.id, false)}
                  className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                  <span>{rev.dislikes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
