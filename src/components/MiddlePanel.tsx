import React from 'react';
import GlobeVisualizer from './GlobeVisualizer';
import TypingText from './TypingText';
import { motion } from 'motion/react';

export default function MiddlePanel() {
  return (
    <div className="relative flex flex-col h-full w-full overflow-hidden bg-black">
      {/* Background Globe */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
      >
         <GlobeVisualizer />
      </motion.div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#1A1A1A 1px, transparent 1px), linear-gradient(90deg, #1A1A1A 1px, transparent 1px)', 
              backgroundSize: '40px 40px',
              opacity: 0.2 
            }}>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col h-full w-full pointer-events-none">
        
        {/* Top Left - USA Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="absolute top-8 left-8 w-64 pointer-events-auto"
        >
          <div className="text-xs text-[#D1D5DB] mb-2 font-mono tracking-wide">Target Operation ...</div>
          
          {/* USA Map SVG */}
          <div className="relative mb-4">
            <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Simplified USA Outline */}
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                d="M10,20 L40,15 L60,15 L70,25 L120,20 L130,40 L120,70 L80,80 L50,75 L20,80 L5,50 Z" 
                stroke="#6B7280" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke" 
              />
              
              {/* Grid lines inside map */}
              <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 1 }} d="M20,20 L120,70" stroke="#2A2A2A" strokeWidth="0.5" />
              <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 1 }} d="M40,15 L80,80" stroke="#2A2A2A" strokeWidth="0.5" />
              <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.4, duration: 1 }} d="M10,50 L130,40" stroke="#2A2A2A" strokeWidth="0.5" />

              {/* Target Point */}
              <motion.rect 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.3 }}
                x="35" y="35" width="6" height="6" stroke="#FF3B30" strokeWidth="1" fill="none" 
              />
              <motion.circle 
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                cx="38" cy="38" r="1" fill="#FF3B30" 
              />
              
              {/* Connecting Line to Globe */}
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.5 }}
                transition={{ delay: 2, duration: 1 }}
                d="M41,38 L250,150" stroke="#6B7280" strokeWidth="0.5" strokeDasharray="4 2" 
              />
            </svg>
          </div>

          <h3 className="text-[#FF3B30] text-sm font-bold tracking-widest mb-2">USA</h3>
          <p className="text-[10px] text-[#6B7280] leading-relaxed font-mono min-h-[40px]">
            <TypingText text="Intelligence confirms the world's most notorious drug trafficker was last seen in this area 30 minutes ago. Surveillance teams are on high alert." speed={15} />
          </p>
        </motion.div>

        {/* Center Right - Africa Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="absolute bottom-32 right-8 w-64 text-right pointer-events-auto flex flex-col items-end"
        >
          <div className="text-xs text-[#D1D5DB] mb-2 font-mono tracking-wide">Target Operation</div>
          
          {/* Africa Map SVG */}
          <div className="relative mb-4">
            <svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Simplified Africa Outline */}
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
                d="M40,20 L100,20 L140,60 L130,120 L90,160 L50,110 L20,70 Z" 
                stroke="#6B7280" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke" 
              />
              
              {/* Grid lines inside map */}
              <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.5, duration: 1 }} d="M40,20 L130,120" stroke="#2A2A2A" strokeWidth="0.5" />
              <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.7, duration: 1 }} d="M100,20 L50,110" stroke="#2A2A2A" strokeWidth="0.5" />
              <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.9, duration: 1 }} d="M20,70 L140,60" stroke="#2A2A2A" strokeWidth="0.5" />

              {/* Target Point */}
              <motion.rect 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2, duration: 0.3 }}
                x="100" y="80" width="6" height="6" stroke="#FF3B30" strokeWidth="1" fill="none" 
              />
              <motion.circle 
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                cx="103" cy="83" r="1" fill="#FF3B30" 
              />

              {/* Connecting Line to Globe (reverse direction visual) */}
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.5 }}
                transition={{ delay: 2.5, duration: 1 }}
                d="M100,83 L-50,-50" stroke="#6B7280" strokeWidth="0.5" strokeDasharray="4 2" 
              />
            </svg>
          </div>

          <h3 className="text-[#FF3B30] text-sm font-bold tracking-widest mb-2">AFRICA</h3>
          <p className="text-[10px] text-[#6B7280] leading-relaxed font-mono min-h-[40px]">
            <TypingText text="A high-level cyberattack was traced back to a hidden server farm in this district just 20 minutes ago. Counterintelligence teams are mobilizing." speed={15} delay={1000} />
          </p>
        </motion.div>

        {/* Bottom Timeline Section */}
        <div className="absolute bottom-0 left-0 w-full h-24 border-t border-[#2A2A2A] bg-black/80 flex flex-col justify-end pb-2">
           {/* Bars Container */}
           <div className="flex items-end justify-between px-8 h-12 w-full space-x-[2px]">
             {Array.from({ length: 60 }).map((_, i) => {
               // Generate a base curve so it still looks like structured data
               const baseHeight = Math.sin(i * 0.5) * 20 + 25;
               
               // Create 3 random keyframes around the base height for the music bar effect
               const h1 = Math.max(5, baseHeight + (Math.random() * 20 - 10));
               const h2 = Math.max(5, baseHeight + (Math.random() * 30 - 5));
               const h3 = Math.max(5, baseHeight + (Math.random() * 15 - 15));
               
               const isActive = i > 45 && i < 55; // Highlight a section

               return (
                 <div key={i} className="flex-1 flex flex-col justify-end group h-full">
                   <motion.div 
                      initial={{ height: 0 }}
                      // Pass the keyframes array here. It starts at 0 to grow in, then cycles through the random heights
                      animate={{ height: ["0%", `${h1}%`, `${h2}%`, `${h3}%`, `${h1}%`] }}
                      transition={{ 
                        delay: 0.5 + (i * 0.01), // Staggered entry
                        duration: 1.5 + (Math.random() * 1), // Randomize duration so they don't sync up perfectly
                        repeat: Infinity, 
                        repeatType: "mirror",
                        ease: "easeInOut"
                      }}
                      className={`w-full transition-colors duration-300 ${isActive ? 'bg-[#D1D5DB]' : 'bg-[#2A2A2A] group-hover:bg-[#FF3B30]'}`}
                   ></motion.div>
                 </div>
               )
             })}
           </div>
           
           {/* Date Labels */}
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1.5, duration: 0.5 }}
             className="flex justify-between px-8 mt-2 text-[9px] text-[#6B7280] font-mono w-full"
           >
              <span>06/22</span>
              <span>06/23</span>
              <span>06/24</span>
              <span>06/25</span>
              <span>06/26</span>
              <span>06/27</span>
              <span>06/28</span>
              <span>06/29</span>
           </motion.div>
        </div>
      </div>
    </div>
  );
}