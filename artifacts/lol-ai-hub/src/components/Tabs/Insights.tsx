import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { sentimentData, reactionThemes, audienceSegments } from '@/lib/mockData';
import { PieChart, Users, MessageCircle, ArrowUpRight, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

export function Insights() {
  return (
    <div className="space-y-8">
      {/* Top Level Summary */}
      <GlassCard className="p-8 border-l-4 border-l-primary bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/20 rounded-xl">
            <BrainCircuit className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Post-Event AI Executive Summary</h2>
            <p className="text-gray-300 leading-relaxed max-w-4xl">
              "Big PSC Show Anniversary Night" was highly successful, achieving an overall <strong>78% positive sentiment</strong>. The integration of the new QR ticketing system eliminated queue bottlenecks, frequently mentioned in social chatter. However, VIP patrons expected longer merchandise access hours post-show.
            </p>
            <div className="mt-4 flex gap-4">
              <span className="text-sm px-3 py-1 bg-green-500/20 text-green-400 rounded-full border border-green-500/30">Action: Extend merch operations by 45 mins</span>
              <span className="text-sm px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/30">Action: Pitch 5G Fast Lane to Telco sponsors</span>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-8">
          
          <GlassCard className="p-6">
            <h3 className="font-bold text-white mb-6 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-secondary" /> Global Sentiment
            </h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-green-400 font-bold">Positive</span>
                  <span className="text-white">{sentimentData.positive}%</span>
                </div>
                <div className="h-3 w-full bg-black/50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${sentimentData.positive}%` }} 
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-green-500" 
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400 font-bold">Neutral</span>
                  <span className="text-white">{sentimentData.neutral}%</span>
                </div>
                <div className="h-3 w-full bg-black/50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${sentimentData.neutral}%` }} 
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="h-full bg-gray-500" 
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-red-400 font-bold">Negative</span>
                  <span className="text-white">{sentimentData.negative}%</span>
                </div>
                <div className="h-3 w-full bg-black/50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${sentimentData.negative}%` }} 
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                    className="h-full bg-red-500" 
                  />
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-bold text-white mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" /> Audience Personas
            </h3>
            <div className="space-y-4">
              {audienceSegments.map((seg, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sm text-white">{seg.name}</span>
                    <span className="text-accent font-bold">{seg.percent}%</span>
                  </div>
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" /> Reaches via: {seg.channels}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>

        </div>

        {/* Right Column */}
        <div className="lg:col-span-2">
          <GlassCard className="p-6 h-full">
            <h3 className="font-bold text-white mb-6 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-primary" /> Key Conversation Themes
            </h3>
            <p className="text-sm text-gray-400 mb-6">Aggregated from social media, post-show surveys, and live chat logs.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reactionThemes.map((theme, i) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="p-5 rounded-xl bg-black/30 border border-white/10 flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-white font-medium">{theme.theme}</h4>
                    {theme.type === 'positive' && <span className="w-2 h-2 rounded-full bg-green-500 mt-2"></span>}
                    {theme.type === 'negative' && <span className="w-2 h-2 rounded-full bg-red-500 mt-2"></span>}
                    {theme.type === 'neutral' && <span className="w-2 h-2 rounded-full bg-gray-500 mt-2"></span>}
                  </div>
                  <div className="flex items-end justify-between mt-auto">
                    <span className="text-3xl font-bold font-display text-white/80">{theme.count}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">Mentions</span>
                  </div>
                </motion.div>
              ))}
              
              {/* Decorative extra card */}
              <div className="p-5 rounded-xl bg-gradient-to-br from-primary/20 to-transparent border border-primary/30 flex flex-col justify-center items-center text-center hover:bg-primary/30 transition-colors cursor-pointer">
                <BrainCircuit className="w-8 h-8 text-primary mb-2" />
                <span className="text-sm text-white font-medium">Generate Deep Dive Report</span>
              </div>
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}
