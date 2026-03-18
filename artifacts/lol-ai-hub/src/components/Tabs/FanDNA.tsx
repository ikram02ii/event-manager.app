import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { fanPersonas } from '@/lib/mockData';
import { User, Heart, Target, Megaphone, TrendingUp, Star, ArrowRight, RefreshCw, BrainCircuit, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function FanDNA() {
  const [personaIndex, setPersonaIndex] = useState(0);
  const persona = fanPersonas[personaIndex];

  const cyclePersona = () => {
    setPersonaIndex((prev) => (prev + 1) % fanPersonas.length);
  };

  const likelihoodColor = (l: number) =>
    l >= 80 ? 'from-green-500 to-emerald-400' :
    l >= 60 ? 'from-yellow-500 to-amber-400' :
    'from-orange-500 to-red-400';

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-2xl border border-pink-500/30">
            <User className="w-8 h-8 text-pink-400" />
          </div>
          <div>
            <h2 className="text-3xl font-bold font-display text-white">Fan DNA Engine</h2>
            <p className="text-gray-400 mt-1">AI-powered personalization for every fan persona in your audience.</p>
          </div>
        </div>
        <button
          onClick={cyclePersona}
          className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" /> View Another Persona
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={personaIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-4 space-y-6">
            <GlassCard className="p-6 border-pink-500/20">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${persona.color} flex items-center justify-center text-white text-2xl font-bold`}>
                  {persona.avatar}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{persona.name}, {persona.age}</h3>
                  <span className="text-sm text-pink-400 font-medium">{persona.profileType}</span>
                </div>
              </div>
              <div className="space-y-2">
                {persona.preferences.map((pref, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <Heart className="w-3.5 h-3.5 text-pink-400 mt-0.5 flex-shrink-0" />
                    {pref}
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h4 className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-4 flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" /> Loyalty Status
              </h4>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Current Level</span>
                  <span className="text-sm text-white font-bold">{persona.loyaltyLevel}</span>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <span className="text-[10px] text-primary uppercase tracking-wider block">Growth Potential</span>
                  <span className="text-sm text-white font-bold">{persona.loyaltyPotential}</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h4 className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-4 flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-secondary" /> Best Marketing Channels
              </h4>
              <div className="space-y-3">
                {persona.bestChannels.map((ch, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{ch.channel}</span>
                      <span className="text-white font-bold">{ch.effectiveness}%</span>
                    </div>
                    <div className="h-2 bg-black/50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${ch.effectiveness}%` }}
                        transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                        className="h-full bg-gradient-to-r from-secondary to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <GlassCard className="p-6">
              <h4 className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-5 flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" /> Event Match Scores
              </h4>
              <div className="space-y-4">
                {persona.eventMatches.map((match, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-lg font-bold text-white">{match.score}%</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-white">{match.title}</h5>
                      <div className="h-2 bg-black/50 rounded-full overflow-hidden mt-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${match.score}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                          className={`h-full rounded-full bg-gradient-to-r ${match.score >= 90 ? 'from-green-500 to-emerald-400' : match.score >= 80 ? 'from-blue-500 to-cyan-400' : 'from-purple-500 to-pink-400'}`}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h4 className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-5 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-accent" /> Recommended Add-ons
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {persona.recommendedAddOns.map((addon, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    className="p-4 rounded-xl bg-black/30 border border-white/5 hover:border-accent/30 transition-colors"
                  >
                    <h5 className="font-bold text-white text-sm mb-2">{addon.title}</h5>
                    <p className="text-xs text-gray-400 mb-3">{addon.reason}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Conversion likelihood</span>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-20 h-1.5 bg-black/50 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full bg-gradient-to-r ${likelihoodColor(addon.likelihood)}`} style={{ width: `${addon.likelihood}%` }} />
                          </div>
                          <span className="text-xs text-white font-bold">{addon.likelihood}%</span>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-1 rounded bg-white/5 text-gray-400 border border-white/5">{addon.timing}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h4 className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" /> Content Preference
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">{persona.contentPreference}</p>
            </GlassCard>

            <GlassCard className="p-6 border-l-4 border-l-pink-500 bg-gradient-to-r from-pink-500/10 to-transparent">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-pink-500/20 rounded-xl flex-shrink-0">
                  <BrainCircuit className="w-6 h-6 text-pink-400" />
                </div>
                <div>
                  <span className="text-xs text-pink-400 uppercase font-bold tracking-wider">AI Segment Summary</span>
                  <p className="text-gray-200 mt-2 leading-relaxed">{persona.segmentSummary}</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center gap-2">
        {fanPersonas.map((_, i) => (
          <button
            key={i}
            onClick={() => setPersonaIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${i === personaIndex ? 'bg-pink-500 scale-125' : 'bg-white/20 hover:bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
}
