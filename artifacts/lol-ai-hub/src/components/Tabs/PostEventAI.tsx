import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { postEventData } from '@/lib/mockData';
import { Play, Loader2, Clock, Laugh, Star, Sparkles, Camera, Award, FileText, Share2, TrendingUp, Mail, ShoppingBag, Users, BrainCircuit, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const eventNames = Object.keys(postEventData);
const highlightIcons: Record<string, React.ReactNode> = {
  laugh: <Laugh className="w-5 h-5 text-yellow-400" />,
  star: <Star className="w-5 h-5 text-amber-400" />,
  surprise: <Sparkles className="w-5 h-5 text-purple-400" />,
  camera: <Camera className="w-5 h-5 text-pink-400" />,
  sponsor: <Award className="w-5 h-5 text-cyan-400" />
};

export function PostEventAI() {
  const [selectedEvent, setSelectedEvent] = useState(eventNames[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setShowResults(false);
    setTimeout(() => {
      setIsGenerating(false);
      setShowResults(true);
    }, 2000);
  };

  const data = postEventData[selectedEvent];
  const priorityColor = (p: string) => p === 'High' ? 'text-red-400 bg-red-500/10 border-red-500/20' : 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';

  return (
    <div className="space-y-10">
      <div className="flex items-center gap-4 mb-2">
        <div className="p-3 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-2xl border border-orange-500/30">
          <Play className="w-8 h-8 text-orange-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold font-display text-white">Post-Event AI</h2>
          <p className="text-gray-400 mt-1">Turn one event into weeks of content, insights, and commercial value.</p>
        </div>
      </div>

      <GlassCard className="p-8">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Select Event</label>
            <select
              value={selectedEvent}
              onChange={(e) => { setSelectedEvent(e.target.value); setShowResults(false); }}
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-primary outline-none appearance-none"
            >
              {eventNames.map(name => <option key={name}>{name}</option>)}
            </select>
          </div>
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold flex items-center gap-2 hover:shadow-[0_0_25px_-5px_rgba(255,120,50,0.5)] transition-all disabled:opacity-50 whitespace-nowrap"
          >
            {isGenerating ? <><Loader2 className="w-5 h-5 animate-spin" /> Generating assets...</> : <><Sparkles className="w-5 h-5" /> Generate Assets</>}
          </button>
        </div>
      </GlassCard>

      <AnimatePresence>
        {showResults && data && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <GlassCard className="p-8 border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-transparent">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-500/20 rounded-xl flex-shrink-0">
                  <FileText className="w-7 h-7 text-orange-400" />
                </div>
                <div>
                  <span className="text-[10px] text-orange-400 uppercase font-bold tracking-wider">AI Recap Summary</span>
                  <p className="text-gray-200 mt-2 leading-relaxed text-lg">{data.recap}</p>
                </div>
              </div>
            </GlassCard>

            <div>
              <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-400" /> Top 5 Highlight Moments
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {data.highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                  >
                    <GlassCard className="p-5 h-full flex flex-col" hoverEffect>
                      <div className="flex items-center justify-between mb-3">
                        {highlightIcons[h.icon]}
                        <span className="text-[10px] text-gray-500 font-mono">{h.timestamp}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white mb-2">{h.title}</h4>
                      <p className="text-xs text-gray-400 flex-1">{h.description}</p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <Share2 className="w-5 h-5 text-pink-400" /> Social Content Pack
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.socialContent.map((sc, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                  >
                    <GlassCard className="p-5 h-full">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] text-primary uppercase font-bold tracking-wider">{sc.platform}</span>
                        <button className="text-[10px] bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-white transition-colors">Copy</button>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed">{sc.content}</p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-400" /> Sponsor Report Snapshot
              </h3>
              <GlassCard className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: "Estimated Impressions", value: data.sponsorReport.impressions, icon: <TrendingUp className="w-4 h-4 text-cyan-400" /> },
                    { label: "Engagement Rate", value: data.sponsorReport.engagementRate, icon: <Users className="w-4 h-4 text-green-400" /> },
                    { label: "Branded Interactions", value: data.sponsorReport.brandedInteractions, icon: <Star className="w-4 h-4 text-yellow-400" /> },
                    { label: "Sponsor Recall Score", value: data.sponsorReport.recallScore, icon: <Award className="w-4 h-4 text-purple-400" /> }
                  ].map((kpi, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="p-4 rounded-xl bg-black/40 border border-white/5 text-center"
                    >
                      <div className="flex justify-center mb-2">{kpi.icon}</div>
                      <p className="text-2xl font-bold text-white">{kpi.value}</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">{kpi.label}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                  <p className="text-sm text-gray-200"><span className="text-cyan-400 font-bold">Sponsor Summary:</span> {data.sponsorReport.summary}</p>
                </div>
              </GlassCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-green-400" /> Fan Follow-Up Suggestions
                </h3>
                <div className="space-y-3">
                  {data.followUp.map((fu, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                    >
                      <GlassCard className="p-4 flex items-center gap-4">
                        <div className="flex items-center gap-3 flex-1">
                          <ArrowRight className="w-4 h-4 text-green-400 flex-shrink-0" />
                          <div>
                            <h5 className="text-sm font-bold text-white">{fu.title}</h5>
                            <p className="text-xs text-gray-400">{fu.description}</p>
                          </div>
                        </div>
                        <span className={`text-[10px] px-2 py-1 rounded-full border font-bold uppercase ${priorityColor(fu.priority)}`}>{fu.priority}</span>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-primary" /> AI Next Event Recommendation
                </h3>
                <GlassCard className="p-6 border-l-4 border-l-primary bg-gradient-to-r from-primary/10 to-transparent h-auto">
                  <p className="text-gray-200 leading-relaxed">{data.nextEventRecommendation}</p>
                </GlassCard>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
