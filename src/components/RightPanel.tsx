import React from 'react';
import { motion } from 'motion/react';

const operations = [
  {
    code: 'Omega',
    desc: 'Track high-value target in Eastern Europe',
  },
  {
    code: 'n0va',
    desc: 'Infiltrate cybercrime network in Seoul',
  },
  {
    code: 'Silentfire',
    desc: 'Intercept illegal arms trade in Libya',
  },
  {
    code: 'Omega',
    desc: 'Track high-value target in Eastern Europe',
  }
];

export default function RightPanel() {
  return (
    <div className="flex flex-col h-full p-4 space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-start"
      >
        <div className="flex space-x-2 text-xs">
          <button className="text-[#FF3B30] border border-[#FF3B30] px-2 py-1 hover:bg-[#FF3B30] hover:text-black transition-colors duration-300">[ 1 Day ]</button>
          <button className="text-[#6B7280] border border-[#2A2A2A] px-2 py-1 hover:border-[#D1D5DB] hover:text-[#D1D5DB] transition-colors duration-300">[ 1 Week ]</button>
          <button className="text-[#6B7280] border border-[#2A2A2A] px-2 py-1 hover:border-[#D1D5DB] hover:text-[#D1D5DB] transition-colors duration-300">[ 1 Month ]</button>
        </div>
        <div className="text-right">
          <h2 className="text-sm text-[#D1D5DB] uppercase tracking-widest">Operations List <span className="text-[#FF3B30]">(20)</span></h2>
          <p className="text-[10px] text-[#6B7280] mt-1">4 updates in the previous 24 hours</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, ease: "easeInOut" }}
        className="w-full h-px bg-[#2A2A2A] my-2 origin-right"
      ></motion.div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {operations.map((op, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + (i * 0.1), duration: 0.4 }}
            className="flex flex-col space-y-2 pb-4 border-b border-[#2A2A2A] last:border-0"
          >
            <div className="text-[10px] text-[#6B7280]">
              Mission Code: <span className="text-[#D1D5DB]">{op.code}</span>
            </div>
            <div className="text-xs text-[#D1D5DB] leading-relaxed">
              {op.desc}
            </div>
            <div className="flex space-x-2 mt-2">
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "#2A2A2A" }}
                whileTap={{ scale: 0.95 }}
                className="text-[10px] text-[#D1D5DB] border border-[#2A2A2A] px-4 py-1 transition-colors"
              >
                Details
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "#2A2A2A", borderColor: "#FF3B30" }}
                whileTap={{ scale: 0.95 }}
                className="text-[10px] text-[#D1D5DB] border border-[#2A2A2A] px-4 py-1 transition-colors flex items-center space-x-1"
              >
                <span>Join Mission</span>
                <span className="text-[#6B7280]">»</span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
