import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, Pause, Heart, MessageCircle, Share2, Bookmark, 
  ChevronUp, ChevronDown, Sparkles, Video as VideoIcon, 
  Upload, X, ChevronLeft 
} from 'lucide-react';

export default function VideoFeed() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showGenerator, setShowGenerator] = useState(false);
  const [prompt, setPrompt] = useState('');

  const videos = [
    { id: 1, title: 'Market Trends 2024', author: 'By Finance Desk', likes: '12.4K', comments: '842', color: 'bg-zinc-800' },
    { id: 2, title: 'Tech Revolution', author: 'By Technology Editor', likes: '8.2K', comments: '421', color: 'bg-zinc-700' },
    { id: 3, title: 'Global Economy', author: 'By World News', likes: '15.1K', comments: '1.2K', color: 'bg-zinc-900' },
  ];

  const handleNext = () => setCurrentIndex(prev => (prev + 1) % videos.length);
  const handlePrev = () => setCurrentIndex(prev => (prev - 1 + videos.length) % videos.length);

  return (
    <div className="min-h-screen bg-editorial-bg flex flex-col items-center p-6 lg:p-12 pb-32 font-serif">
      <div className="w-full max-w-md mb-8 text-center">
        <h1 className="masthead text-4xl md:text-5xl mb-2">VIDEO DISPATCH</h1>
        <p className="text-caption-gray italic">Visual reports and AI-generated reels</p>
      </div>

      <div className="relative w-full max-w-md h-[70vh] bg-white border-4 border-black overflow-hidden shadow-sm">
        {/* Video Player Area */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentIndex}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className={`absolute inset-0 ${videos[currentIndex].color} flex items-center justify-center`}
          >
            <div className="text-center text-white p-10">
              <VideoIcon className="w-24 h-24 mx-auto mb-6 opacity-50" />
              <h2 className="text-4xl font-bold tracking-tight uppercase mb-2 font-serif">{videos[currentIndex].title}</h2>
              <p className="text-xl font-serif italic opacity-80">{videos[currentIndex].author}</p>
            </div>
            
            {/* Overlay Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-8 pt-20 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-white text-black flex items-center justify-center border border-black">
                  <VideoIcon className="w-4 h-4" />
                </div>
                <span className="font-sans font-bold uppercase tracking-widest text-xs">AI Generated Reel</span>
              </div>
              <h3 className="text-2xl font-bold font-serif mb-2 leading-tight">
                {videos[currentIndex].title}
              </h3>
              <p className="text-sm opacity-90 font-serif line-clamp-2">
                Analyzing the latest trends and market shifts using advanced NECTAR AI models.
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Interaction Sidebar */}
        <div className="absolute right-4 bottom-24 flex flex-col gap-6 items-center z-10">
          <button className="flex flex-col items-center gap-1 group">
            <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all">
              <Heart className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-bold text-white uppercase tracking-widest drop-shadow-md">{videos[currentIndex].likes}</span>
          </button>
          <button className="flex flex-col items-center gap-1 group">
            <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all">
              <MessageCircle className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-bold text-white uppercase tracking-widest drop-shadow-md">{videos[currentIndex].comments}</span>
          </button>
          <button className="flex flex-col items-center gap-1 group">
            <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all">
              <Share2 className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-bold text-white uppercase tracking-widest drop-shadow-md">Share</span>
          </button>
          <button className="flex flex-col items-center gap-1 group">
            <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all">
              <Bookmark className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-bold text-white uppercase tracking-widest drop-shadow-md">Save</span>
          </button>
        </div>

        {/* Navigation Controls */}
        <div className="absolute top-1/2 -translate-y-1/2 left-4 flex flex-col gap-4 z-10">
          <button onClick={handlePrev} className="p-2 bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-all">
            <ChevronUp className="w-6 h-6" />
          </button>
          <button onClick={handleNext} className="p-2 bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-all">
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>

        {/* AI Generator Button */}
        <button 
          onClick={() => setShowGenerator(true)}
          className="absolute top-6 right-6 bg-white border-2 border-black text-black px-4 py-2 font-sans font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] z-20"
        >
          <Sparkles className="w-4 h-4" /> Generate
        </button>
      </div>

      {/* AI Generator Modal */}
      <AnimatePresence>
        {showGenerator && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 font-serif"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-2xl bg-editorial-bg border-4 border-black p-8 md:p-12 relative shadow-2xl"
            >
              <button 
                onClick={() => setShowGenerator(false)}
                className="absolute top-6 right-6 p-2 border-2 border-transparent hover:border-black transition-all"
              >
                <X className="w-6 h-6 text-editorial-ink" />
              </button>

              <div className="flex items-center gap-4 mb-8 border-b-2 border-black pb-6">
                <div className="w-12 h-12 bg-black flex items-center justify-center text-white">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="main-headline text-3xl">AI Video Generator</h2>
                  <p className="text-body-gray italic">Transform text or images into cinematic news reels.</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-sans font-bold text-editorial-ink uppercase tracking-widest">Video Prompt</label>
                  <textarea 
                    placeholder="Describe the video you want to generate (e.g. A futuristic financial district with floating charts)..."
                    className="w-full bg-white border-2 border-black p-4 text-lg text-editorial-ink focus:outline-none focus:ring-0 transition-all min-h-[120px] resize-none font-serif"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <label className="p-6 bg-white border-2 border-black border-dashed flex flex-col items-center gap-3 text-editorial-ink hover:bg-zinc-100 transition-all group cursor-pointer">
                    <input type="file" className="hidden" accept="image/*,video/*" onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        alert(`Selected file: ${e.target.files[0].name}`);
                      }
                    }} />
                    <Upload className="w-8 h-8 group-hover:-translate-y-1 transition-transform" />
                    <span className="font-sans font-bold uppercase tracking-widest text-xs">Upload Reference</span>
                  </label>
                </div>

                <div className="pt-4">
                  <button className="w-full bg-black text-white font-sans font-bold py-4 text-lg uppercase tracking-widest hover:bg-zinc-800 transition-all flex items-center justify-center gap-3 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]">
                    <Sparkles className="w-5 h-5" /> Generate Cinematic Reel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
