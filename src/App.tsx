import React from 'react';
import LeftPanel from './components/LeftPanel';
import MiddlePanel from './components/MiddlePanel';
import RightPanel from './components/RightPanel';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="w-screen h-screen bg-black text-[#D1D5DB] font-mono overflow-hidden flex items-center justify-center p-0 md:p-4">
      {/* Main Container with 1px border */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "circOut" }}
        className="w-full h-full max-w-[1600px] border-0 md:border md:border-[#2A2A2A] grid grid-cols-1 lg:grid-cols-[300px_1fr] xl:grid-cols-[300px_1fr_300px] relative overflow-y-auto md:overflow-hidden"
      >
        
        {/* Corner Accents for the main container (Desktop only) */}
        <div className="hidden md:block absolute -top-[1px] -left-[1px] w-4 h-4 border-t border-l border-[#D1D5DB] z-50"></div>
        <div className="hidden md:block absolute -top-[1px] -right-[1px] w-4 h-4 border-t border-r border-[#D1D5DB] z-50"></div>
        <div className="hidden md:block absolute -bottom-[1px] -left-[1px] w-4 h-4 border-b border-l border-[#D1D5DB] z-50"></div>
        <div className="hidden md:block absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b border-r border-[#D1D5DB] z-50"></div>

        {/* Left Panel */}
        <div className="h-auto md:h-full border-b md:border-b-0 md:border-r border-[#2A2A2A]">
          <LeftPanel />
        </div>

        {/* Middle Panel (Main) */}
        <div className="h-[500px] md:h-[90vh] relative border-b md:border-b-0 xl:border-r border-[#2A2A2A]">
          <MiddlePanel />
        </div>

        {/* Right Panel */}
        <div className="h-auto md:h-full col-span-1 lg:col-span-2 xl:col-span-1 border-t lg:border-t-0 border-[#2A2A2A]">
          <RightPanel />
        </div>
      </motion.div>
    </div>
  );
}
