import React, { useState } from 'react';
import { GlassCard } from '../ui/GlassCard';
import { upcomingEvents, aiRecommendations, chatMessages, upsells } from '@/lib/mockData';
import { Calendar, MapPin, Tag, MessageSquare, Send, Sparkles, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export function FanExperience() {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState(chatMessages);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    setMessages([...messages, { role: 'user', content: chatInput }]);
    setChatInput('');
    setIsTyping(true);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: "That sounds great! I've noted that down. Is there anything else you need to know about the venue or merchandise?" 
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="space-y-12">
      {/* Section: Events Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold font-display text-white">Upcoming Events</h2>
          <button className="text-sm text-secondary hover:text-white transition-colors">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingEvents.map((event, i) => (
            <GlassCard key={event.id} hoverEffect delay={i * 0.1} className="flex flex-col h-full">
              <div className={`h-32 -mx-6 -mt-6 mb-4 bg-gradient-to-br ${event.imageColor} opacity-50 relative`}>
                <div className="absolute top-4 right-4 flex gap-2">
                  {event.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-wider font-bold bg-black/60 text-white px-2 py-1 rounded border border-white/10 backdrop-blur-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2 leading-tight flex-1">{event.title}</h3>
              <div className="space-y-2 text-sm text-gray-400 mb-4">
                <div className="flex items-center gap-2"><Tag className="w-4 h-4 text-primary" /> {event.category}</div>
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-secondary" /> {event.venue}</div>
                <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-accent" /> {event.date}</div>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
                <span className="font-semibold text-white">{event.priceRange}</span>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors">Book</button>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Section: AI Matcher */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <Sparkles className="text-primary" /> AI Event Matcher
            </h2>
            <GlassCard className="p-8 border-primary/20">
              <div className="bg-black/30 rounded-xl p-4 mb-6 border border-white/5">
                <p className="text-lg text-gray-300 italic">"{aiRecommendations.prompt}"</p>
              </div>
              
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Recommended Matches</h4>
              <div className="space-y-4">
                {aiRecommendations.matches.map((match, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    key={match.eventId} 
                    className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex-shrink-0">
                      <span className="text-xl font-bold text-white">{match.matchScore}%</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-lg text-white mb-2">{match.title}</h5>
                      <div className="flex flex-wrap gap-2">
                        {match.chips.map(chip => (
                          <span key={chip} className="text-xs px-2 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </section>

          {/* Section: Upsells */}
          <section>
            <h2 className="text-2xl font-bold font-display text-white mb-6">Personalized Add-ons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upsells.map((upsell, i) => (
                <GlassCard key={i} className="border-accent/20 overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Star className="w-16 h-16 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{upsell.title}</h3>
                  <p className="text-sm text-gray-400 mb-4">{upsell.explanation}</p>
                  <div className="p-3 bg-accent/10 rounded-lg border border-accent/20 mb-4">
                    <p className="text-xs text-accent-foreground/90 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      {upsell.reason}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="font-bold text-white">{upsell.price}</span>
                    <button className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-semibold hover:bg-accent/80 transition-colors shadow-[0_0_15px_-3px_rgba(255,38,185,0.4)]">
                      Add to Cart
                    </button>
                  </div>
                </GlassCard>
              ))}
            </div>
          </section>
        </div>

        {/* Section: Smart Chat */}
        <div className="lg:col-span-1">
          <section className="h-full flex flex-col">
            <h2 className="text-2xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <MessageSquare className="text-secondary" /> Smart Assistant
            </h2>
            <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden border-secondary/20 h-[600px]">
              <div className="p-4 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-secondary to-primary flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">LOL Concierge</h3>
                    <p className="text-xs text-green-400">Online • AI Powered</p>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {messages.map((msg, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={i} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white rounded-tr-sm' 
                        : 'bg-white/10 text-gray-200 border border-white/10 rounded-tl-sm'
                    }`}>
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                    <div className="bg-white/10 border border-white/10 rounded-2xl rounded-tl-sm p-4 flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="p-4 border-t border-white/10 bg-black/20">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about venues, parking, tickets..." 
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-gray-500"
                  />
                  <button 
                    type="submit"
                    className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-white hover:bg-secondary/80 transition-colors flex-shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </GlassCard>
          </section>
        </div>
      </div>
    </div>
  );
}
