import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { showDesignerOptions, showDesignerOutputs } from '@/lib/mockData';
import { Wand2, Loader2, TrendingUp, AlertTriangle, Target, DollarSign, Users, Zap, Shield, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ShowDesigner() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [resultIndex, setResultIndex] = useState(0);

  const handleGenerate = () => {
    setIsGenerating(true);
    setShowResults(false);
    setResultIndex(Math.floor(Math.random() * showDesignerOutputs.length));
    setTimeout(() => {
      setIsGenerating(false);
      setShowResults(true);
    }, 2200);
  };

  const output = showDesignerOutputs[resultIndex];
  const severityColor = (s: string) => s === 'High' ? 'text-red-400 bg-red-500/10 border-red-500/20' : s === 'Medium' ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' : 'text-green-400 bg-green-500/10 border-green-500/20';

  return (
    <div className="space-y-10">
      <div className="flex items-center gap-4 mb-2">
        <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl border border-primary/30">
          <Wand2 className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-bold font-display text-white">Design Your Next Show</h2>
          <p className="text-gray-400 mt-1">AI-assisted strategic recommendations to design better events before launch.</p>
        </div>
      </div>

      <GlassCard className="p-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-8">
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">City</label>
            <select className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:border-primary outline-none appearance-none">
              {showDesignerOptions.cities.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Audience Type</label>
            <select className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:border-primary outline-none appearance-none">
              {showDesignerOptions.audienceTypes.map(a => <option key={a}>{a}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Event Theme</label>
            <select className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:border-primary outline-none appearance-none">
              {showDesignerOptions.eventThemes.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Ticket Price Range</label>
            <select className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:border-primary outline-none appearance-none">
              {showDesignerOptions.ticketPriceRanges.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Venue Size</label>
            <select className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:border-primary outline-none appearance-none">
              {showDesignerOptions.venueSizes.map(v => <option key={v}>{v}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Format Type</label>
            <select className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:border-primary outline-none appearance-none">
              {showDesignerOptions.formatTypes.map(f => <option key={f}>{f}</option>)}
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-primary via-accent to-secondary text-white font-bold text-lg flex items-center justify-center gap-3 hover:shadow-[0_0_30px_-5px_rgba(176,38,255,0.5)] transition-all disabled:opacity-50"
        >
          {isGenerating ? <><Loader2 className="w-6 h-6 animate-spin" /> Analyzing market signals...</> : <><Zap className="w-6 h-6" /> Generate Strategy</>}
        </button>
      </GlassCard>

      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <GlassCard className="p-8 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-xl flex-shrink-0">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <span className="text-[10px] text-primary uppercase font-bold tracking-wider">Recommended Show Concept</span>
                  <h3 className="text-2xl font-bold text-white mt-1">{output.concept}</h3>
                </div>
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <GlassCard className="p-6" delay={0.1}>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-secondary" />
                  <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Ideal Lineup Type</span>
                </div>
                <p className="text-sm text-gray-200">{output.lineupType}</p>
              </GlassCard>

              <GlassCard className="p-6" delay={0.15}>
                <div className="flex items-center gap-2 mb-3">
                  <DollarSign className="w-5 h-5 text-green-400" />
                  <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Pricing Strategy</span>
                </div>
                <p className="text-sm text-gray-200">{output.pricingStrategy}</p>
              </GlassCard>

              <GlassCard className="p-6" delay={0.2}>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-accent" />
                  <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Audience Fit</span>
                </div>
                <p className="text-sm text-gray-200">{output.audienceFit}</p>
              </GlassCard>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard className="p-6" delay={0.25}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Demand Prediction</span>
                  </div>
                  <span className={`text-sm font-bold px-3 py-1 rounded-full border ${
                    output.demandPrediction.level === 'High' ? 'text-green-400 bg-green-500/10 border-green-500/30' :
                    output.demandPrediction.level === 'Medium' ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30' :
                    'text-blue-400 bg-blue-500/10 border-blue-500/30'
                  }`}>{output.demandPrediction.level}</span>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Confidence</span>
                    <span className="text-white font-bold">{output.demandPrediction.confidence}%</span>
                  </div>
                  <div className="h-3 bg-black/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${output.demandPrediction.confidence}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                    />
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6" delay={0.3}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-emerald-400" />
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Revenue Potential</span>
                  </div>
                  <span className={`text-sm font-bold px-3 py-1 rounded-full border ${
                    output.revenuePotential.level === 'Strong' ? 'text-green-400 bg-green-500/10 border-green-500/30' :
                    output.revenuePotential.level === 'Premium upside' ? 'text-purple-400 bg-purple-500/10 border-purple-500/30' :
                    'text-yellow-400 bg-yellow-500/10 border-yellow-500/30'
                  }`}>{output.revenuePotential.level}</span>
                </div>
                <p className="text-sm text-gray-300 mt-2">{output.revenuePotential.description}</p>
              </GlassCard>
            </div>

            <GlassCard className="p-6" delay={0.35}>
              <div className="flex items-center gap-2 mb-5">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Risk Factors</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {output.riskFactors.map((risk, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="p-4 rounded-xl bg-black/30 border border-white/5"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-white text-sm flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        {risk.title}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold uppercase ${severityColor(risk.severity)}`}>{risk.severity}</span>
                    </div>
                    <p className="text-xs text-gray-400">{risk.description}</p>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-8 border-l-4 border-l-primary bg-gradient-to-r from-primary/10 to-transparent" delay={0.5}>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/20 rounded-xl flex-shrink-0">
                  <BrainCircuit className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <span className="text-xs text-primary uppercase font-bold tracking-wider">AI Strategy Recommendation</span>
                  <p className="text-gray-200 mt-2 leading-relaxed">{output.summary}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
