import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Settings,
  Share2,
  Home,
  Search,
  User,
  Bookmark,
  Star,
  Clapperboard,
  Newspaper,
  ExternalLink,
  Sun,
  Moon
} from 'lucide-react';
import khalifaPoster from '../assets/images/khalifa_movie_poster_1786627482287.jpg';
import { InteractivePoll } from './InteractivePoll';
import { ImageGallerySlider } from './ImageGallerySlider';
import { FullGalleryCard } from './FullGalleryCard';
import { BackgroundArticleCard } from './BackgroundArticleCard';
import { InteractiveQuizCard } from './InteractiveQuizCard';
import { AppSettingsModal } from './AppSettingsModal';
import { ProfileSection } from './ProfileSection';
import { ArticleData } from './ArticleDetailView';

interface FeedViewProps {
  onOpenLogin: () => void;
  isLoggedIn?: boolean;
}

const INITIAL_SHORT_ARTICLES: ArticleData[] = [
  {
    id: 'mohanlal-shajohn-news',
    type: 'news',
    title: "'ഇരിക്ക് മോനെ.. നിനക്കു ഞാൻ മേക്കപ്പ് ചെയ്തു തരാം'; ഷാജോണിന് മേക്കപ്പിട്ട് മോഹൻലാൽ",
    category: 'CINEMA',
    genres: ['Cinema', 'Malayalam'],
    featureImage: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1000&auto=format&fit=crop',
    rating: 'Trending',
    author: 'Cinema Bureau',
    date: 'Just now',
    summary:
      "നടൻ കലാഭവൻ ഷാജോണിന് മേക്കപ്പ് ചെയ്യുന്ന മോഹൻലാലിന്റെ ചിത്രങ്ങളാണ് ഇപ്പോൾ ശ്രദ്ധ നേടുന്നത്. മോഹൻലാലിനൊപ്പം ഒരു ഷോയിൽ പങ്കെടുക്കാൻ പോയപ്പോൾ തനിക്കുണ്ടായ മനോഹരമായ നിമിഷം എന്നു കുറിച്ചുകൊണ്ടാണ് ഷാജോൺ ചിത്രം പങ്കുവെച്ചിരിക്കുന്നത്. ഷോയ്ക്ക് പോയപ്പോ...",
  },
  {
    id: 'cinema-trivia-quiz-1',
    type: 'quiz',
    title: 'Daily Cinema Quiz: Mohanlal National Award Trivia',
    category: 'QUIZ',
    genres: ['Quiz', 'Cinema', 'Trivia'],
    featureImage: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1000&auto=format&fit=crop',
    rating: 'Quiz Time',
    author: 'Trivia Master',
    date: 'Just now',
    summary: 'Test your Malayalam cinema knowledge with our daily interactive trivia quiz!',
    quizQuestion: 'ഏതു സിനിമയിലെ അഭിനയത്തിനാണ് മോഹൻലാലിന് മികച്ച നടനുള്ള ആദ്യ ദേശീയ ചലച്ചിത്ര അവാർഡ് ലഭിച്ചത്?',
    quizOptions: [
      { id: '1', text: 'കീരീടം (1989)' },
      { id: '2', text: 'ഭരതം (1991)' },
      { id: '3', text: 'വാനപ്രസ്ഥം (1999)' },
      { id: '4', text: 'ഇരുവർ (1997)' },
    ],
    quizCorrectId: '2',
    quizExplanation: '1991-ൽ റിലീസ് ചെയ്ത ഭരതം എന്ന ചിത്രത്തിലെ കല്ലൂർ ഗോപിനാഥൻ എന്ന സമാനതകളില്ലാത്ത അഭിനയത്തിനാണ് മോഹൻലാലിന് മികച്ച നടനുള്ള ആദ്യ ദേശീയ പുരസ്കാരം ലഭിച്ചത്.',
  },
  {
    id: 'rashmika-wedding-background',
    type: 'background',
    title: 'rasmika weeding photos',
    category: 'CELEBRITY',
    genres: ['Fashion', 'Wedding', 'Photos'],
    featureImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop',
    rating: 'Viral Photos',
    author: 'Glamour Desk',
    date: 'Just now',
    summary: 'Viral wedding photos featuring Rashmika Mandanna in traditional silk saree and gold jewellery.',
  },
  {
    id: 'full-photo-gallery-10',
    type: 'gallery',
    title: "10 Photos: Traditional Bridal Couture & Heritage Gold Shoot",
    category: 'PHOTO GALLERY',
    genres: ['Fashion', 'Celebrity', 'Gallery'],
    featureImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop',
    rating: '10 Photos',
    author: 'Fashion Desk',
    date: 'Just now',
    summary: 'Exclusive 10-photo high resolution portrait gallery featuring traditional gold craftsmanship and celebrity bridal styling.',
  },
  {
    id: 'ipl-sports-malayalam',
    type: 'news',
    title: "ഇന്ത്യൻ പ്രീമിയർ ലീഗിൽ വൻ മാറ്റങ്ങൾ: പുതിയ റൂളുകൾ പ്രാബല്യത്തിൽ",
    category: 'SPORTS',
    genres: ['Cricket', 'IPL 2026'],
    featureImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1000&auto=format&fit=crop',
    rating: 'Hot News',
    author: 'Sports Tak',
    date: '10 mins ago',
    summary:
      "വരുന്ന സീസൺ മുതൽ വൻ മാറ്റങ്ങളോടെ ഐപിഎൽ ആവേശം വീണ്ടും വരുന്നു. ഇംപാക്ട് പ്ലെയർ നിയമത്തിലും ടോസ് സമയത്തും മാറ്റങ്ങൾ വരുത്താൻ പുതിയ തീരുമാനമായിട്ടുണ്ട്.",
  },
  {
    id: 'mohanlal-cinema-malayalam',
    type: 'news',
    title: "മോഹൻലാലുമായി പുതിയ ചിത്രം പ്രഖ്യാപിച്ച് പ്രമുഖ സംവിധായകൻ",
    category: 'ENTERTAINMENT',
    genres: ['Cinema', 'Malayalam'],
    featureImage: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1000&auto=format&fit=crop',
    rating: 'Breaking',
    author: 'Cinema Express',
    date: '25 mins ago',
    summary:
      "പ്രേക്ഷകർ ഒന്നടങ്കം കാത്തിരുന്ന ആ വമ്പൻ അനൗൺസ്മെന്റ് ഒടുവിൽ എത്തി. റിക്കോർഡ് ബജറ്റിലൊരുങ്ങുന്ന പാാൻ ഇന്ത്യൻ ആക്ഷൻ ബിഗ് ബജറ്റ് ചിത്രമായിരിക്കും ഇത്.",
  },
  {
    id: 'ai-tech-malayalam',
    type: 'news',
    title: "ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസിൽ പുതിയ മുന്നേറ്റവുമായി ടെക് ലോകം",
    category: 'TECHNOLOGY',
    genres: ['AI', 'Tech'],
    featureImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    rating: 'Top Tech',
    author: 'Tech Crunch',
    date: '1 hour ago',
    summary:
      "മനുഷ്യന്റെ ദൈനംദിന ജോലികളെ അതിവേഗം ലളിതമാക്കാൻ കഴിവുള്ള പുതിയ AI മോഡലുകൾ വിപണിയിൽ അവതരിപ്പിച്ചു. സാങ്കേതിക വിദ്യയിലെ പ്രധാന മാറ്റമാണിതെന്ന് വിദഗ്ധർ.",
  },
  {
    id: 'khalifa-movie',
    type: 'movie',
    title: "'ഖലീഫ' (Khalifa) Movie Review",
    category: 'Cinema',
    genres: ['Mass Action', 'Drama'],
    featureImage: khalifaPoster,
    director: 'Vysakh',
    rating: '9 / 10',
    year: '2026',
    duration: '2h 30m',
    votesCount: '1.2k votes logged',
    summary:
      "അധികാരത്തിന്റെയും പ്രതികാരത്തിന്റെയും പശ്ചാത്തലത്തിൽ ദുബായിലും കേരളത്തിലുമായി നടക്കുന്ന ഒരു ഹൈ-വോൾട്ടേജ് മാസ് ആക്ഷൻ...",
  },
  {
    id: 'ipl-rules-poll',
    type: 'poll',
    title: "Ask Readers Poll: New IPL Impact Player Rules",
    category: 'Reader Poll',
    featureImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop',
    rating: 'Live Poll',
    pollQuestion: "പുതിയ ഐപിഎൽ നിയമങ്ങൾ കൊണ്ട് കളി കൂടുതൽ ആവേശകരമാകുമോ?",
    pollOptions: [
      { id: '1', text: 'തീർച്ചയായും', votes: 2410 },
      { id: '2', text: 'ഇല്ല', votes: 620 },
      { id: '3', text: 'പറയാൻ പറ്റില്ല', votes: 310 },
    ],
    summary:
      "Will the new Impact Player and toss regulations make the upcoming IPL season more exciting for fans?",
  },
  {
    id: 'space-standard-news',
    type: 'news',
    title: "Global Space Agency Prepares Artemis IV Lunar Habitat Launch",
    category: 'WORLD & SCIENCE',
    genres: ['Space', 'Science'],
    featureImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
    rating: 'Global News',
    author: 'Science Desk',
    date: '35 mins ago',
    summary:
      "Engineers have successfully completed final pressure testing on the lunar surface habitat module. Artemis IV is scheduled for launch late next month, marking humanity's longest planned stay on the Moon.",
  },
  {
    id: 'khalifa-poll',
    type: 'poll',
    title: "Ask Readers Poll: 'Khalifa' Box Office Records",
    category: 'Reader Poll',
    featureImage: 'https://images.unsplash.com/photo-1518676599626-5cd8c2d3f85f?q=80&w=1000&auto=format&fit=crop',
    rating: 'Live Poll',
    pollQuestion: "Will 'Khalifa' become the highest-grossing Malayalam film of 2026?",
    pollOptions: [
      { id: '1', text: 'Yes, 100% Mass Blockbuster!', votes: 1842 },
      { id: '2', text: 'Maybe, depends on word of mouth', votes: 490 },
      { id: '3', text: 'Unlikely, tough box office competition', votes: 118 },
    ],
    summary:
      "Cast your vote on whether Vysakh's high-octane action thriller 'Khalifa' will break all time box office records in Malayalam cinema history.",
  },
  {
    id: 'khalifa-gallery',
    type: 'gallery',
    title: "10-Photo Gallery: 'Khalifa' Dubai Desert Shooting",
    category: 'Photo Gallery',
    featureImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000&auto=format&fit=crop',
    rating: '10 Photos',
    summary:
      "Explore 10 high-resolution exclusive stills, camera setups, and desert chase sequence photos directly from the production sets of 'Khalifa'.",
  },
  {
    id: 'coolie-movie',
    type: 'movie',
    title: "'Coolie' Movie Review & Teaser First Look",
    category: 'Cinema',
    genres: ['Action', 'Thriller'],
    featureImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000&auto=format&fit=crop',
    director: 'Lokesh Kanagaraj',
    rating: '9.2 / 10',
    year: '2026',
    duration: '2h 45m',
    votesCount: '2.8k votes logged',
    summary:
      "Superstar Rajinikanth joins forces with Lokesh Kanagaraj for 'Coolie'. The teaser reveals a gritty gold-smuggling empire theme with Anirudh's pulsating score.",
  },
  {
    id: 'sports-standard-news',
    type: 'news',
    title: "Champions League Quarterfinals: Dramatic Extra-Time Winner Seals Historic Comeback",
    category: 'Sports',
    genres: ['Football', 'Sports'],
    featureImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1000&auto=format&fit=crop',
    rating: 'Breaking Sports',
    author: 'Sports Desk',
    date: '1 hour ago',
    summary:
      "In a thrilling night of European football, an underdog squad overturned a two-goal deficit in stoppage time before clinching victory with a stunning 30-yard volley in extra time.",
  },
  {
    id: 'empuraan-movie',
    type: 'movie',
    title: "'Empuraan' (L2) Movie Review & Schedule Wrap",
    category: 'Cinema',
    genres: ['Political', 'Action'],
    featureImage: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1000&auto=format&fit=crop',
    director: 'Prithviraj Sukumaran',
    rating: '9.5 / 10',
    year: '2026',
    duration: '2h 50m',
    votesCount: '3.1k votes logged',
    summary:
      "The massive international schedule for 'L2: Empuraan' has wrapped in Dubai and Abu Dhabi. Prithviraj Sukumaran promises a political action thriller on a global scale.",
  },
  {
    id: 'eco-standard-news',
    type: 'news',
    title: "Green Energy Milestone: Solar & Wind Power Cross 60% of National Grid Supply",
    category: 'Environment',
    genres: ['Green Tech', 'Policy'],
    featureImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop',
    rating: 'Top Story',
    author: 'Climate Bureau',
    date: '2 hours ago',
    summary:
      "New grid statistics show renewable energy generation hit an all-time high this quarter, driven by expanded offshore wind parks and residential solar adoption across key industrial states.",
  },
];

export const FeedView: React.FC<FeedViewProps> = ({ onOpenLogin, isLoggedIn = false }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'profile'>('home');
  const [articlesList, setArticlesList] = useState<ArticleData[]>(INITIAL_SHORT_ARTICLES);
  const [currentArticleIndex, setCurrentArticleIndex] = useState<number>(0);
  const [selectedArticle, setSelectedArticle] = useState<ArticleData | null>(null);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isWhiteMode, setIsWhiteMode] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Velocity-aware swipe state & drag physics
  const [slideDirection, setSlideDirection] = useState<number>(1); // 1 = swipe up (next), -1 = swipe down (prev)
  const [animSpeed, setAnimSpeed] = useState<number>(0.3); // Dynamic animation duration in seconds
  const [dragY, setDragY] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);
  const isMouseDown = useRef<boolean>(false);
  const mouseStartY = useRef<number | null>(null);
  const mouseStartTime = useRef<number>(0);
  const wheelCooldown = useRef<boolean>(false);

  const currentArticle = articlesList[currentArticleIndex] || articlesList[0];
  const prevArticle = articlesList[(currentArticleIndex - 1 + articlesList.length) % articlesList.length];
  const nextArticle = articlesList[(currentArticleIndex + 1) % articlesList.length];

  const renderArticleCard = (article: typeof currentArticle) => {
    if (article.type === 'quiz') {
      return (
        <InteractiveQuizCard
          featureImage={article.featureImage}
          isWhiteMode={isWhiteMode}
          quiz={{
            question: article.quizQuestion || article.title,
            options: article.quizOptions || [
              { id: '1', text: 'Option A' },
              { id: '2', text: 'Option B' },
              { id: '3', text: 'Option C' },
              { id: '4', text: 'Option D' },
            ],
            correctOptionId: article.quizCorrectId || '1',
            explanation: article.quizExplanation || 'Correct answer feedback',
          }}
          onShare={handleShare}
        />
      );
    }
    if (article.type === 'background') {
      return (
        <BackgroundArticleCard
          image={article.featureImage}
          title={article.title}
          isWhiteMode={isWhiteMode}
          onShare={handleShare}
        />
      );
    }
    if (article.type === 'gallery') {
      return <FullGalleryCard onShare={handleShare} />;
    }
    return (
      <div
        className={`rounded-[24px] overflow-hidden border shadow-xl flex flex-col flex-1 h-full ${
          isWhiteMode
            ? 'bg-white border-slate-200 text-slate-900'
            : 'bg-zinc-900/90 border-zinc-800 text-white'
        }`}
      >
        {/* 1. Featured Image Container (Flush to top, no bottom curve) */}
        <div className="relative w-full h-[200px] sm:h-[225px] rounded-t-[24px] rounded-b-none overflow-hidden bg-zinc-900 group shrink-0 shadow-sm">
          <img
            src={article.featureImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

          {/* Top Left Category Badge */}
          {article.category && (
            <div className="absolute top-3.5 left-3.5 bg-emerald-600/90 text-white font-extrabold text-[10px] tracking-wider uppercase px-3 py-1 rounded-full backdrop-blur-md shadow-sm border border-white/20">
              {article.category}
            </div>
          )}

          {/* Top Right Share Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleShare();
            }}
            className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md flex items-center justify-center text-white transition-all shadow-md cursor-pointer border border-white/10"
            title="Share Story"
          >
            <Share2 className="w-5 h-5" />
          </button>

          {/* Bottom Left Time Badge */}
          <div className="absolute bottom-3.5 left-3.5 bg-black/70 backdrop-blur-md text-white font-medium text-xs px-3.5 py-1.5 rounded-full border border-white/10">
            {article.date || 'Just now'}
          </div>
        </div>

        {/* Card Body Content */}
        <div className="p-4 sm:p-4.5 space-y-3 flex flex-col flex-1 overflow-hidden">
          {/* 2. Article Title */}
          <div className="space-y-1.5">
            <h2
              className={`text-lg sm:text-xl font-extrabold leading-snug tracking-normal ${
                isWhiteMode ? 'text-slate-900' : 'text-white'
              }`}
            >
              {article.title}
            </h2>
          </div>

          {/* 3. Full Story / Poll Content inside the Card (No Scrolling) */}
          <div className="flex-1 overflow-hidden space-y-2">
            {article.type === 'poll' ? (
              <div className="animate-fade-in">
                <InteractivePoll
                  question={article.pollQuestion}
                  initialOptions={article.pollOptions}
                  isWhiteMode={isWhiteMode}
                />
              </div>
            ) : (
              <p
                className={`text-xs sm:text-sm leading-relaxed font-normal ${
                  isWhiteMode ? 'text-slate-700' : 'text-zinc-200'
                }`}
              >
                {article.summary}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Touch Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = performance.now();
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const currentY = e.touches[0].clientY;
    const delta = currentY - touchStartY.current;
    setDragY(delta);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaY = touchEndY - touchStartY.current;
    const duration = Math.max(performance.now() - touchStartTime.current, 1);
    const velocity = Math.abs(deltaY) / duration; // px/ms

    processSwipeGesture(deltaY, velocity);

    touchStartY.current = null;
    setIsDragging(false);
    setDragY(0);
  };

  // Mouse Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isMouseDown.current = true;
    mouseStartY.current = e.clientY;
    mouseStartTime.current = performance.now();
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown.current || mouseStartY.current === null) return;
    const delta = e.clientY - mouseStartY.current;
    setDragY(delta);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isMouseDown.current || mouseStartY.current === null) return;
    isMouseDown.current = false;
    const deltaY = e.clientY - mouseStartY.current;
    const duration = Math.max(performance.now() - mouseStartTime.current, 1);
    const velocity = Math.abs(deltaY) / duration; // px/ms

    processSwipeGesture(deltaY, velocity);

    mouseStartY.current = null;
    setIsDragging(false);
    setDragY(0);
  };

  // Wheel Handler
  const handleWheel = (e: React.WheelEvent) => {
    if (wheelCooldown.current) return;
    const deltaY = e.deltaY;
    if (Math.abs(deltaY) > 25) {
      wheelCooldown.current = true;
      const velocity = Math.abs(deltaY) / 100;
      const calculatedDuration = Math.max(0.18, Math.min(0.38, 0.32 / Math.max(velocity, 0.5)));
      setAnimSpeed(calculatedDuration);

      if (deltaY > 0) {
        setSlideDirection(1);
        handleNextArticle();
      } else {
        setSlideDirection(-1);
        handlePrevArticle();
      }

      setTimeout(() => {
        wheelCooldown.current = false;
      }, 380);
    }
  };

  // Velocity-based decision logic
  const processSwipeGesture = (deltaY: number, velocity: number) => {
    // High velocity flick (|velocity| > 0.3 px/ms) requires smaller deltaY (|deltaY| > 15px)
    // Low velocity drag (|velocity| <= 0.3 px/ms) requires larger deltaY (|deltaY| > 50px)
    const isFlick = velocity > 0.35;
    const threshold = isFlick ? 15 : 55;

    // Calculate dynamic animation speed based on velocity
    // Faster swipe -> shorter snappy transition (0.16s - 0.22s)
    // Slower drag -> longer smooth transition (0.32s - 0.42s)
    const calculatedDuration = Math.max(
      0.16,
      Math.min(0.42, 0.35 / (velocity > 0 ? Math.max(velocity, 0.4) : 1))
    );

    setAnimSpeed(calculatedDuration);

    if (deltaY < -threshold) {
      // Swiped UP -> Next Article
      setSlideDirection(1);
      handleNextArticle();
    } else if (deltaY > threshold) {
      // Swiped DOWN -> Previous Article
      setSlideDirection(-1);
      handlePrevArticle();
    }
  };

  const handleNextArticle = () => {
    if (currentArticleIndex < articlesList.length - 1) {
      setCurrentArticleIndex((prev) => prev + 1);
    } else {
      loadMoreStories();
    }
  };

  const handlePrevArticle = () => {
    if (currentArticleIndex > 0) {
      setCurrentArticleIndex((prev) => prev - 1);
    }
  };

  const loadMoreStories = () => {
    const timestamp = Date.now();
    const moreStories: ArticleData[] = [
      {
        id: `more-news-${timestamp}-1`,
        type: 'news',
        title: "കേരളത്തിൽ സ്റ്റാർട്ടപ്പുകൾക്ക് വൻ നിക്ഷേപം: $50M പുതിയ ഫണ്ട് പ്രഖ്യാപിച്ചു",
        category: 'BUSINESS',
        genres: ['Kerala', 'Startups'],
        featureImage: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=1000&auto=format&fit=crop',
        rating: 'Investment News',
        author: 'Business Bureau',
        date: '5 mins ago',
        summary:
          "സാങ്കേതികവിദ്യ, ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് മേഖലയിൽ പ്രവർത്തിക്കുന്ന മലയാളി സ്റ്റാർട്ടപ്പുകൾക്ക് കരുത്തേകാൻ പുതിയ വെഞ്ച്വർ ഫണ്ട് രൂപീകരിച്ചു.",
      },
      {
        id: `more-movie-${timestamp}-2`,
        type: 'movie',
        title: "'ലോകാ' (Lokah) Mass Teaser & Movie Review",
        category: 'Cinema',
        genres: ['Action', 'Epic'],
        featureImage: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1000&auto=format&fit=crop',
        director: 'Midhun Manuel Thomas',
        rating: '9.3 / 10',
        year: '2026',
        duration: '2h 35m',
        votesCount: '1.8k votes logged',
        summary:
          "The grand cinematic teaser for Lokah breaks social media viewing records with over 20 Million views in under 24 hours.",
      },
      {
        id: `more-poll-${timestamp}-3`,
        type: 'poll',
        title: "Ask Readers Poll: T20 World Cup Favorites",
        category: 'Reader Poll',
        featureImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop',
        rating: 'Sports Poll',
        pollQuestion: "വരുന്ന ടി20 ലോകകപ്പിൽ ഇന്ത്യ കിരീടം നിലനിർത്തുമോ?",
        pollOptions: [
          { id: '1', text: 'തീർച്ചയായും സാധിക്കും', votes: 3120 },
          { id: '2', text: 'കടുത്ത മത്സരമുണ്ടാകും', votes: 1240 },
          { id: '3', text: 'മറ്റ് ടീമുകൾക്ക് സാധ്യത', votes: 410 },
        ],
        summary:
          "Cast your vote on Team India's prospects for defending their T20 World Cup title.",
      },
      {
        id: `more-news-${timestamp}-4`,
        type: 'news',
        title: "Global Economy: Markets Rally as Inflation Drops to 3-Year Low",
        category: 'Economy',
        genres: ['Finance', 'Markets'],
        featureImage: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=1000&auto=format&fit=crop',
        rating: 'Market Watch',
        author: 'Financial Times',
        date: 'Just now',
        summary:
          "Central banks signal potential rate cuts following cooler consumer price index data, driving major indices higher across European and Asian markets.",
      },
      {
        id: `more-tech-${timestamp}-5`,
        type: 'news',
        title: "Next-Gen Solid State Batteries Reach Commercial Production Milestone",
        category: 'TECHNOLOGY',
        genres: ['EV', 'Tech'],
        featureImage: 'https://images.unsplash.com/photo-1558441719-670b357021bc?q=80&w=1000&auto=format&fit=crop',
        rating: 'EV Tech',
        author: 'Tech Desk',
        date: '15 mins ago',
        summary:
          "EV battery makers announce 1,000 km range solid-state packs rolling out in late 2026 models with sub-10 minute rapid charging support.",
      },
    ];

    setArticlesList((prev) => [...prev, ...moreStories]);
    setCurrentArticleIndex((prev) => prev + 1);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentArticle.title,
        text: currentArticle.summary,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between min-h-full animate-fade-in relative overflow-hidden font-sans transition-colors duration-300 bg-[#08090C] text-white">
      {/* App Settings Modal (Screenshot 1) */}
      <AppSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        isWhiteMode={isWhiteMode}
        onToggleWhiteMode={setIsWhiteMode}
      />

      {/* Top Controls: Theme Toggle & Settings Gear */}
      <div className="pt-3 px-4 flex items-center justify-between z-20">
        <button
          onClick={() => setIsWhiteMode(!isWhiteMode)}
          className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold transition-all shadow-md cursor-pointer border ${
            isWhiteMode
              ? 'bg-white text-amber-600 border-slate-300 hover:bg-slate-50'
              : 'bg-zinc-800/80 text-emerald-300 border-zinc-700/60 hover:bg-zinc-700'
          }`}
          title="Toggle White Mode / Dark Mode"
        >
          {isWhiteMode ? (
            <>
              <Sun className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>White Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              <span>Dark Mode</span>
            </>
          )}
        </button>

        <button
          onClick={() => setIsSettingsOpen(true)}
          className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer shadow-md ${
            isWhiteMode
              ? 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
              : 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60 hover:bg-zinc-700'
          }`}
          title="Open App Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content Area - Touch Swipable Card */}
      <div className="flex-1 flex flex-col relative overflow-hidden pb-[60px]">
        {activeTab === 'home' && (
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={() => {
              if (isMouseDown.current) {
                isMouseDown.current = false;
                setIsDragging(false);
                setDragY(0);
              }
            }}
            onWheel={handleWheel}
            className="flex-1 flex flex-col p-3 sm:p-4 overflow-hidden cursor-grab active:cursor-grabbing select-none relative touch-pan-x w-full h-full"
          >
            {/* Real-time Drag Preview Card (Adjacent card attached during drag) */}
            {isDragging && dragY < 0 && (
              <div
                className="absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 bottom-3 sm:bottom-4 flex flex-col justify-start z-0 pointer-events-none"
                style={{ transform: `translateY(calc(100% + ${dragY}px))` }}
              >
                {renderArticleCard(nextArticle)}
              </div>
            )}
            {isDragging && dragY > 0 && (
              <div
                className="absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 bottom-3 sm:bottom-4 flex flex-col justify-start z-0 pointer-events-none"
                style={{ transform: `translateY(calc(-100% + ${dragY}px))` }}
              >
                {renderArticleCard(prevArticle)}
              </div>
            )}

            <AnimatePresence custom={slideDirection} mode="popLayout">
              <motion.div
                key={currentArticle.id}
                custom={slideDirection}
                initial={{
                  y: slideDirection * 100 + '%',
                  opacity: 1,
                  scale: 1,
                }}
                animate={{
                  y: isDragging ? `${dragY}px` : '0%',
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  y: slideDirection * -100 + '%',
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 450,
                  damping: 32,
                  mass: 0.5,
                }}
                className="absolute inset-x-3 sm:inset-x-4 top-3 sm:top-4 bottom-3 sm:bottom-4 flex flex-col justify-start z-10"
              >
                {renderArticleCard(currentArticle)}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Search Tab */}
        {activeTab === 'search' && (
          <div className="p-4 space-y-4">
            <h2
              className={`text-base font-extrabold ${
                isWhiteMode ? 'text-slate-900' : 'text-white'
              }`}
            >
              Search News Shorts
            </h2>
            <div
              className={`rounded-full px-4 py-3 flex items-center gap-2 border ${
                isWhiteMode
                  ? 'bg-white border-slate-300 text-slate-900'
                  : 'bg-zinc-900 border-zinc-800 text-white'
              }`}
            >
              <Search
                className={`w-4 h-4 ${
                  isWhiteMode ? 'text-slate-400' : 'text-zinc-400'
                }`}
              />
              <input
                type="text"
                placeholder="Search news, movies, polls, galleries..."
                className={`bg-transparent text-xs focus:outline-none w-full ${
                  isWhiteMode
                    ? 'text-slate-900 placeholder-slate-400'
                    : 'text-white placeholder-zinc-500'
                }`}
              />
            </div>
          </div>
        )}

        {/* Profile Tab (Matching Screenshot 2) */}
        {activeTab === 'profile' && (
          <ProfileSection
            onClose={() => setActiveTab('home')}
            isWhiteMode={isWhiteMode}
            onToggleWhiteMode={setIsWhiteMode}
            onLogout={onOpenLogin}
          />
        )}
      </div>

      {/* Bottom Navigation Bar */}
      <div
        className={`absolute bottom-0 left-0 right-0 z-40 backdrop-blur-lg border-t py-2.5 px-8 flex items-center justify-around transition-colors ${
          isWhiteMode
            ? 'bg-white/95 border-slate-200 text-slate-700 shadow-lg'
            : 'bg-[#060709]/95 border-zinc-900/80 text-zinc-400'
        }`}
      >
        <button
          onClick={() => {
            setActiveTab('home');
            setSelectedArticle(null);
          }}
          className="flex flex-col items-center gap-1 cursor-pointer group"
          aria-label="Home"
        >
          <Home
            className={`w-5 h-5 transition-colors ${
              activeTab === 'home'
                ? isWhiteMode
                  ? 'text-emerald-700'
                  : 'text-white'
                : isWhiteMode
                ? 'text-slate-400 group-hover:text-slate-700'
                : 'text-zinc-500 group-hover:text-zinc-300'
            }`}
          />
          <div
            className={`w-5 h-0.5 rounded-full transition-all ${
              activeTab === 'home'
                ? isWhiteMode
                  ? 'bg-emerald-600 opacity-100 scale-100'
                  : 'bg-white opacity-100 scale-100'
                : 'opacity-0 scale-0'
            }`}
          />
        </button>

        <button
          onClick={() => setActiveTab('search')}
          className="flex flex-col items-center gap-1 cursor-pointer group"
          aria-label="Search"
        >
          <Search
            className={`w-5 h-5 transition-colors ${
              activeTab === 'search'
                ? isWhiteMode
                  ? 'text-emerald-700'
                  : 'text-white'
                : isWhiteMode
                ? 'text-slate-400 group-hover:text-slate-700'
                : 'text-zinc-500 group-hover:text-zinc-300'
            }`}
          />
          <div
            className={`w-5 h-0.5 rounded-full transition-all ${
              activeTab === 'search'
                ? isWhiteMode
                  ? 'bg-emerald-600 opacity-100 scale-100'
                  : 'bg-white opacity-100 scale-100'
                : 'opacity-0 scale-0'
            }`}
          />
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className="flex flex-col items-center gap-1 cursor-pointer group"
          aria-label="Profile"
        >
          <User
            className={`w-5 h-5 transition-colors ${
              activeTab === 'profile'
                ? isWhiteMode
                  ? 'text-emerald-700'
                  : 'text-white'
                : isWhiteMode
                ? 'text-slate-400 group-hover:text-slate-700'
                : 'text-zinc-500 group-hover:text-zinc-300'
            }`}
          />
          <div
            className={`w-5 h-0.5 rounded-full transition-all ${
              activeTab === 'profile'
                ? isWhiteMode
                  ? 'bg-emerald-600 opacity-100 scale-100'
                  : 'bg-white opacity-100 scale-100'
                : 'opacity-0 scale-0'
            }`}
          />
        </button>
      </div>
    </div>
  );
};
