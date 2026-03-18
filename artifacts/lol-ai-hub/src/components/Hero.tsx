import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, PlayCircle } from 'lucide-react';

export function Hero({ onExplore, onStudio }: { onExplore: () => void, onStudio: () => void }) {
  return (
    <section className="relative pt-32 pb-20 px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
      {/* Background Image is handled via standard img tag absolute positioned or CSS. Using CSS in index.css body, but adding the specific generated image here */}
      <div className="absolute inset-0 z-[-1] overflow-hidden rounded-[3rem] opacity-30 mt-10">
         <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Hero Background"
            className="w-full h-full object-cover mix-blend-screen"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
         <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background"></div>
      </div>

      <div className="flex-1 text-center lg:text-left z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-6"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-gray-300">The Future of Live Entertainment</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl lg:text-7xl font-bold font-display leading-tight mb-6"
        >
          Reimagining Live <br />
          <span className="text-gradient">Entertainment</span> with AI
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg lg:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0"
        >
          A concept demo showing how AI can elevate fan journeys, hyper-personalize event marketing, and create unforgettable sponsor activations.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
        >
          <button 
            onClick={onExplore}
            className="px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-primary to-accent text-white shadow-[0_0_30px_-5px_rgba(176,38,255,0.5)] hover:shadow-[0_0_40px_-5px_rgba(176,38,255,0.7)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            Explore Fan Experience
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button 
            onClick={onStudio}
            className="px-8 py-4 rounded-xl font-semibold bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <PlayCircle className="w-5 h-5 text-secondary" />
            Open Team Studio
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="flex-1 relative w-full max-w-md lg:max-w-none hidden md:block z-10"
      >
        <div className="relative h-[500px] w-full perspective-1000">
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute top-10 left-10 right-10 bottom-10 glass-panel rounded-3xl p-6 border-t border-l border-white/20 shadow-2xl rotate-y-[-10deg] rotate-x-[5deg]"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white">AI Engine Active</h3>
                <p className="text-xs text-secondary">Analyzing fan sentiment...</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-accent w-[75%]"></div>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-secondary to-blue-500 w-[60%]"></div>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-pink-500 to-orange-400 w-[90%]"></div>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-black/40 rounded-xl border border-white/5">
              <p className="text-sm font-mono text-gray-400">
                {'>'} Generating personalized upsells...<br/>
                {'>'} 94% match found for User #891<br/>
                <span className="text-green-400">{'>'} Action ready.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
