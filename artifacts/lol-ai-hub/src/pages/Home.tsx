import React, { useState } from 'react';
import { Hero } from '@/components/Hero';
import { FanExperience } from '@/components/Tabs/FanExperience';
import { TeamStudio } from '@/components/Tabs/TeamStudio';
import { Insights } from '@/components/Tabs/Insights';
import { Sparkles, TerminalSquare, LineChart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'fan' | 'team' | 'insights';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('fan');

  const handleScrollToTabs = () => {
    document.getElementById('tabs-container')?.scrollIntoView({ behavior: 'smooth' });
  };

  const tabs = [
    { id: 'fan', label: 'Fan Experience', icon: Sparkles, color: 'text-primary' },
    { id: 'team', label: 'Team Studio', icon: TerminalSquare, color: 'text-secondary' },
    { id: 'insights', label: 'Insights Engine', icon: LineChart, color: 'text-accent' }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-t-0 border-l-0 border-r-0 border-b border-white/10 rounded-none px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-white font-display font-black text-xl leading-none">L</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-lg leading-tight">LOL AI Experience Hub</h1>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Concept Demo Platform</p>
          </div>
        </div>
        
        <div className="flex bg-black/40 p-1 rounded-xl border border-white/5">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as Tab);
                  handleScrollToTabs();
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-300 relative ${
                  isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeTab" 
                    className="absolute inset-0 bg-white/10 rounded-lg border border-white/10" 
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={`w-4 h-4 relative z-10 ${isActive ? tab.color : ''}`} />
                <span className="relative z-10 hidden md:block">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero 
          onExplore={() => { setActiveTab('fan'); handleScrollToTabs(); }} 
          onStudio={() => { setActiveTab('team'); handleScrollToTabs(); }} 
        />
        
        <div id="tabs-container" className="max-w-7xl mx-auto px-6 lg:px-8 py-20 min-h-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {activeTab === 'fan' && <FanExperience />}
              {activeTab === 'team' && <TeamStudio />}
              {activeTab === 'insights' && <Insights />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm glass-panel rounded-none">
        <p>Concept demo using mock data for presentation purposes only.</p>
        <p className="mt-2 text-xs">Designed for LOL Asia. Powered by AI.</p>
      </footer>
    </div>
  );
}
