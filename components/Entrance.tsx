
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, Eye } from 'lucide-react';

interface EntranceProps {
  onEnter: () => void;
}

const Entrance: React.FC<EntranceProps> = ({ onEnter }) => {
  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#f9fbf9]">
      <motion.div 
        className="absolute inset-0 opacity-[0.15]"
        animate={{ 
          background: [
            'radial-gradient(circle at 20% 20%, #5ebec4 0%, transparent 50%)',
            'radial-gradient(circle at 80% 80%, #5ebec4 0%, transparent 50%)',
            'radial-gradient(circle at 20% 20%, #5ebec4 0%, transparent 50%)'
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <div className="z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#5ebec4] rounded-full mb-12 shadow-xl shadow-[#5ebec4]/20 border border-white/50">
            <GraduationCap className="w-4 h-4 text-white" />
            <span className="text-[10px] uppercase tracking-[0.5em] font-black text-white font-montserrat">FTMART Virtual Archive</span>
          </div>
          
          <h1 className="text-6xl md:text-[8rem] font-black font-montserrat text-[#2c7873] mb-8 tracking-tighter leading-[0.9] drop-shadow-sm">
            Learn from Collections
          </h1>
          
          <p className="text-base md:text-xl text-slate-500 font-bold tracking-tight mb-20 max-w-2xl mx-auto leading-relaxed font-sans uppercase">
            Contemporary Digital Space for <br/>
            <span className="text-[#2c7873]">FEI TEAM ART</span> Explorations.
          </p>
        </motion.div>

        <motion.button
          onClick={onEnter}
          whileHover={{ scale: 1.05, backgroundColor: '#2c7873' }}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-flex items-center justify-center gap-8 py-8 px-28 bg-[#5ebec4] text-white text-[14px] uppercase tracking-[0.5em] transition-all duration-300 rounded-full font-black font-montserrat shadow-2xl shadow-[#5ebec4]/30"
        >
          Enter Gallery
          <Eye className="w-5 h-5 transition-transform group-hover:scale-125" />
        </motion.button>
      </div>

      <div className="absolute bottom-12 flex items-center gap-6">
        <div className="w-12 h-px bg-[#5ebec4]/30" />
        <span className="text-[10px] font-black text-[#2c7873]/40 uppercase tracking-[0.4em] font-montserrat">FTMART ARCHIVE © 2024</span>
        <div className="w-12 h-px bg-[#5ebec4]/30" />
      </div>
    </div>
  );
};

export default Entrance;
