import React from 'react';
import { motion } from 'motion/react';

export default function LeftPanel() {
  return (
    <div className="flex flex-col h-full p-4 space-y-6">
      {/* Agent Details */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: "circOut" }}
        className="flex flex-col space-y-4"
      >
        <div>
          <h2 className="text-sm text-[#D1D5DB] uppercase tracking-widest">Agent Details</h2>
          <p className="text-[10px] text-[#6B7280] mt-1">Detailed dossier of intelligence personnel</p>
        </div>
        

        <div className="text-xs space-y-2 mt-2">
          <div className="text-[#D1D5DB] uppercase tracking-wider mb-3">AGENT 009X3312</div>
          <div className="grid grid-cols-[80px_1fr] gap-2 text-[#6B7280]">
            <span>» AGE</span>
            <motion.span 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="text-[#D1D5DB]"
            >: null</motion.span>
            <span>» CODE NAME</span>
            <motion.span 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="text-[#D1D5DB]"
            >: WHISSPERIA</motion.span>
            <span>» ACTIVE UNTIL</span>
            <motion.span 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="text-[#D1D5DB]"
            >: 19/02/2040</motion.span>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, ease: "easeInOut" }}
        className="w-full h-px bg-[#2A2A2A] my-2 origin-left"
      ></motion.div>

      {/* Agent Activity */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.5, ease: "circOut" }}
        className="flex flex-col space-y-4"
      >
        <h2 className="text-sm text-[#D1D5DB] uppercase tracking-widest">Agent Activity</h2>
        
        <div className="grid grid-cols-3 gap-4 text-xs">
          <div className="flex flex-col">
            <span className="text-[#6B7280] mb-1">Total <span className="text-[#FF3B30] text-[8px]">▼</span></span>
            <span className="text-3xl text-[#D1D5DB]">72</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[#6B7280] mb-1">Success <span className="text-[#FF3B30] text-[8px]">▼</span></span>
            <span className="text-3xl text-[#D1D5DB]">45</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[#6B7280] mb-1">Failed <span className="text-[#FF3B30] text-[8px]">▼</span></span>
            <span className="text-3xl text-[#D1D5DB]">27</span>
          </div>
        </div>

        {/* Risk Bars */}
        <div className="space-y-3 mt-4">
          <RiskRow label="HIGH RISK" count="30" activeBlocks={12} totalBlocks={15} color="#FF3B30" delay={0.4} />
          <RiskRow label="MEDIUM RISK" count="34" activeBlocks={8} totalBlocks={15} color="#FF3B30" delay={0.5} />
          <RiskRow label="LOW RISK" count="08" activeBlocks={3} totalBlocks={15} color="#FF3B30" delay={0.6} />
        </div>
      </motion.div>

      <motion.div 
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.2, duration: 0.8, ease: "easeInOut" }}
        className="w-full h-px bg-[#2A2A2A] my-2 origin-left"
      ></motion.div>

      {/* Brief Announcement */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.5, ease: "circOut" }}
        className="flex flex-col flex-1"
      >
        <h2 className="text-sm text-[#D1D5DB] uppercase tracking-widest">Brief Announcement..</h2>
        
        <div className="relative flex-1 min-h-full flex items-center">
          {/* Overlapping Circles */}
          <div className="absolute left-0 bottom-0 w-32 h-32">
            <motion.svg 
              viewBox="0 0 100 100" 
              className="w-full h-full overflow-visible"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <circle cx="30" cy="70" r="20" fill="none" stroke="#2A2A2A" strokeWidth="1" />
              <circle cx="50" cy="50" r="25" fill="none" stroke="#2A2A2A" strokeWidth="1" />
              <circle cx="70" cy="80" r="15" fill="none" stroke="#2A2A2A" strokeWidth="1" />
              <motion.line 
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.5 }}
                x1="30" y1="70" x2="50" y2="50" stroke="#2A2A2A" strokeWidth="1" 
              />
              <motion.line 
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.5 }}
                x1="50" y1="50" x2="70" y2="80" stroke="#2A2A2A" strokeWidth="1" 
              />
            </motion.svg>
          </div>
          

        </div>
      </motion.div>
    </div>
  );
}

function RiskRow({ label, count, activeBlocks, totalBlocks, color, delay = 0 }: { label: string, count: string, activeBlocks: number, totalBlocks: number, color: string, delay?: number }) {
  return (
    <div className="flex items-center space-x-3 text-[10px]">
      <div className="w-6 text-[#FF3B30] border border-[#2A2A2A] p-1 text-center">{count}</div>
      <div className="w-24 text-[#6B7280] border border-[#2A2A2A] p-1 text-center">{label}</div>
      <div className="flex-1 grid grid-cols-5 gap-1">
        {Array.from({ length: totalBlocks }).map((_, i) => (
          <motion.div 
            key={i} 
            className="h-2" 
            style={{ backgroundColor: i < activeBlocks ? color : '#2A2A2A' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + (i * 0.02), duration: 0.1 }}
          />
        ))}
      </div>
    </div>
  );
}
