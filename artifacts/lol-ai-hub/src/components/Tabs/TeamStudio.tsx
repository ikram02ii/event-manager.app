import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { sponsorCategories, sponsorIdeas, kpiData, marketingOutputs } from '@/lib/mockData';
import { Wand2, Zap, Sparkles, TrendingUp, Presentation, CheckCircle2, Loader2, Lightbulb, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function TeamStudio() {
  const [activeCategory, setActiveCategory] = useState(sponsorCategories[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleGenerateContent = () => {
    setIsGenerating(true);
    setShowContent(false);
    setTimeout(() => {
      setIsGenerating(false);
      setShowContent(true);
    }, 2000);
  };

  const activeIdeas = sponsorIdeas[activeCategory as keyof typeof sponsorIdeas] || [];

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Section: AI Content Generator */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/20 rounded-lg border border-primary/30">
              <Wand2 className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold font-display text-white">Marketing Copilot</h2>
          </div>
          <GlassCard className="p-6">
            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Event</label>
                  <input type="text" defaultValue="Morgan Jay Live" className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Target Audience</label>
                  <input type="text" defaultValue="Gen Z & Millennials" className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-primary outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Tone</label>
                  <select className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-primary outline-none appearance-none">
                    <option>Playful & Premium</option>
                    <option>High Energy</option>
                    <option>Urgent (FOMO)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Language</label>
                  <input type="text" defaultValue="English + Malay" className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Platform</label>
                  <select className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-primary outline-none appearance-none">
                    <option>Instagram / TikTok / Email</option>
                    <option>Facebook / LinkedIn</option>
                    <option>All Platforms</option>
                  </select>
                </div>
              </div>
              <button 
                onClick={handleGenerateContent}
                disabled={isGenerating}
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_-5px_rgba(176,38,255,0.6)] transition-all disabled:opacity-50"
              >
                {isGenerating ? <><Loader2 className="w-5 h-5 animate-spin" /> Generating Magic...</> : <><Sparkles className="w-5 h-5" /> Generate Campaign Assets</>}
              </button>
            </div>

            <AnimatePresence>
              {showContent && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-4 pt-6 border-t border-white/10"
                >
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl relative group">
                    <button className="absolute top-3 right-3 text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-white transition-colors">Copy</button>
                    <span className="text-[10px] text-primary uppercase font-bold tracking-wider mb-2 block">Instagram Caption</span>
                    <p className="text-sm text-gray-200">{marketingOutputs.instagram}</p>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl relative group">
                    <button className="absolute top-3 right-3 text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-white transition-colors">Copy</button>
                    <span className="text-[10px] text-accent uppercase font-bold tracking-wider mb-2 block">TikTok Promo Hook</span>
                    <p className="text-sm text-gray-200">{marketingOutputs.tiktok}</p>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl relative group">
                    <button className="absolute top-3 right-3 text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-white transition-colors">Copy</button>
                    <span className="text-[10px] text-secondary uppercase font-bold tracking-wider mb-2 block">Email Subject Lines</span>
                    <ul className="text-sm text-gray-200 list-disc list-inside pl-4 space-y-1">
                      {marketingOutputs.emailSubjects.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl relative group">
                    <button className="absolute top-3 right-3 text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-white transition-colors">Copy</button>
                    <span className="text-[10px] text-yellow-400 uppercase font-bold tracking-wider mb-2 block">Sponsor Pitch Angle</span>
                    <p className="text-sm text-gray-200">{marketingOutputs.sponsorPitch}</p>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl relative group">
                    <button className="absolute top-3 right-3 text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-white transition-colors">Copy</button>
                    <span className="text-[10px] text-green-400 uppercase font-bold tracking-wider mb-2 block">Multilingual Promo Copy</span>
                    <p className="text-sm text-gray-200">{marketingOutputs.multilingualPromo}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </section>

        {/* Section: Sponsor Activation */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-secondary/20 rounded-lg border border-secondary/30">
              <Presentation className="w-6 h-6 text-secondary" />
            </div>
            <h2 className="text-2xl font-bold font-display text-white">Sponsor Pitch Deck Gen</h2>
          </div>
          <GlassCard className="p-6">
            <p className="text-sm text-gray-400 mb-4">Select an industry to instantly generate contextual experiential ideas to pitch to sponsors.</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {sponsorCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat 
                      ? 'bg-secondary text-black shadow-[0_0_15px_rgba(0,229,255,0.4)]' 
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {activeIdeas.map((idea, i) => (
                    <div key={i} className="p-5 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-secondary/30 transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-bold text-lg text-white flex items-center gap-2">
                          <Lightbulb className="w-4 h-4 text-yellow-400" />
                          {idea.title}
                        </h3>
                        <span className="text-[10px] px-2 py-1 rounded bg-secondary/20 text-secondary border border-secondary/30 font-bold uppercase tracking-wider">
                          {idea.level} Engagement
                        </span>
                      </div>
                      <p className="text-sm text-gray-300 mb-4">{idea.desc}</p>
                      <div className="flex gap-4 border-t border-white/5 pt-3">
                        <div className="flex-1">
                          <span className="block text-[10px] text-gray-500 uppercase">Sponsor Benefit</span>
                          <span className="text-xs text-white font-medium">{idea.benefit}</span>
                        </div>
                        <div className="flex-1">
                          <span className="block text-[10px] text-gray-500 uppercase">Audience Impact</span>
                          <span className="text-xs text-white font-medium">{idea.impact}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </GlassCard>
        </section>
      </div>

      {/* Section: Campaign Performance */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/20 rounded-lg border border-accent/30">
              <BarChart3 className="w-6 h-6 text-accent" />
            </div>
            <h2 className="text-2xl font-bold font-display text-white">Campaign Velocity</h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +24% vs Last Event
          </span>
        </div>
        
        <GlassCard className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="p-4 rounded-xl bg-black/40 border border-white/5">
              <p className="text-sm text-gray-400 mb-1">Content Engagement</p>
              <p className="text-3xl font-bold text-white">12.4%</p>
              <p className="text-xs text-green-400 mt-2 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Industry avg: 4%</p>
            </div>
            <div className="p-4 rounded-xl bg-black/40 border border-white/5">
              <p className="text-sm text-gray-400 mb-1">Ticket Conversion Lift</p>
              <p className="text-3xl font-bold text-white">+18%</p>
              <p className="text-xs text-gray-500 mt-2">Driven by AI Upsells</p>
            </div>
            <div className="p-4 rounded-xl bg-black/40 border border-white/5">
              <p className="text-sm text-gray-400 mb-1">Sponsor Visibility Score</p>
              <p className="text-3xl font-bold text-white">89/100</p>
              <p className="text-xs text-gray-500 mt-2">Based on social tags</p>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <p className="text-sm text-primary mb-1 font-bold">AI Insight</p>
              <p className="text-sm text-white mt-1">Short-form videos featuring audience interaction are driving 60% of current conversions.</p>
            </div>
          </div>

          <div className="h-[300px] w-full mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={kpiData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val: number) => `${val/1000}k`} />
                <Tooltip 
                  cursor={{fill: '#ffffff05'}}
                  contentStyle={{ backgroundColor: '#13131A', borderColor: '#ffffff20', borderRadius: '8px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="engagement" name="Social Engagement" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="conversion" name="Ticket Sales" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">Top Performing Format</span>
              <span className="text-sm text-white font-bold">Short-form Vertical Video</span>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">Best Audience Segment</span>
              <span className="text-sm text-white font-bold">23-34 Urban Social Groups</span>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <span className="text-[10px] text-primary uppercase tracking-wider font-bold block mb-1">AI Summary</span>
              <span className="text-xs text-gray-200">Short-form vertical video outperformed static creatives by 3.2x. Group-focused messaging drove the strongest conversions among 23-34 urban audiences.</span>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
