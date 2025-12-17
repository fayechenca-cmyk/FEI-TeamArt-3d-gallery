
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArtPiece as ArtPieceType } from '../types';
import { RefreshCw, X, Info, CheckCircle2 } from 'lucide-react';

interface ArtPieceProps {
  art: ArtPieceType;
  isActive: boolean;
  isZoomed: boolean;
  onClose: () => void;
}

const ArtPiece: React.FC<ArtPieceProps> = ({ art, isActive, isZoomed, onClose }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Gallery View: Framed Artwork on Wall
  if (!isZoomed) {
    return (
      <div className="relative group p-4 md:p-6 bg-white border-[1px] border-black/5 shadow-[0_2px_15px_rgba(0,0,0,0.1)] rounded-sm transition-all duration-500 hover:-translate-y-1">
        {/* Frame Bevel Effect */}
        <div className="absolute inset-0 border-[8px] border-white shadow-inner pointer-events-none" />
        
        <div className="w-[300px] md:w-[450px] aspect-[4/5] md:aspect-[5/6] overflow-hidden bg-slate-100 shadow-inner flex items-center justify-center">
          <img 
            src={art.imageUrl} 
            alt={art.title} 
            className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
          />
        </div>
        
        {/* Gallery Label at the very bottom of the frame */}
        <div className="mt-4 pt-4 border-t border-black/5 flex justify-between items-center px-1">
          <h3 className="text-[10px] font-black font-montserrat uppercase tracking-[0.1em] text-[#2c7873]">{art.title}</h3>
          <p className="text-[8px] font-bold text-slate-400 uppercase">{art.year}</p>
        </div>
      </div>
    );
  }

  // Focus View: Art Pops Out to Front
  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-8 md:gap-20 items-center justify-center relative">
      {/* High-visibility Close Button */}
      <button 
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="absolute -top-4 -right-4 md:-top-12 md:-right-12 w-14 h-14 bg-white text-[#2c7873] rounded-full flex items-center justify-center hover:bg-[#5ebec4] hover:text-white transition-all z-[2100] shadow-2xl border-4 border-[#5ebec4]/20"
      >
        <X className="w-7 h-7" />
      </button>

      {/* 3D Flipping Interaction */}
      <motion.div 
        className="relative w-full max-w-[500px] aspect-[4/5] perspective-1000"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 120 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front Face: High Resolution Display */}
        <div className="absolute inset-0 backface-hidden rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-white shadow-[0_40px_100px_rgba(0,0,0,0.5)] p-5 md:p-8 border border-[#5ebec4]/10">
          <div className="w-full h-full rounded-[1.5rem] md:rounded-[2.2rem] overflow-hidden shadow-inner">
            <img src={art.imageUrl} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Back Face: Academic Insights */}
        <div 
          className="absolute inset-0 backface-hidden rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-[#2c7873] p-10 md:p-14 text-white flex flex-col shadow-2xl"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <div className="flex-1">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white/10 rounded-full mb-8 border border-white/5">
              <Info className="w-4 h-4 text-[#5ebec4]" />
              <span className="text-[9px] font-black uppercase tracking-widest font-montserrat">Academic Insight</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black font-montserrat tracking-tighter mb-8 leading-tight">{art.title}</h2>
            <div className="space-y-6">
              <p className="text-base md:text-lg font-medium leading-relaxed font-sans text-white/80">{art.description}</p>
              <div className="h-px w-full bg-white/10" />
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-[#5ebec4] shrink-0" />
                <p className="text-xs md:text-sm font-bold uppercase tracking-widest leading-relaxed font-montserrat italic opacity-70">{art.curatorInsight}</p>
              </div>
            </div>
          </div>
          <div className="text-[9px] font-black uppercase tracking-[0.5em] opacity-30 mt-8">FTMART SERIES • VOL. 1</div>
        </div>
      </motion.div>

      {/* Info Sidebar (Stand-out mode) */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col gap-8 max-w-sm text-center md:text-left bg-white/95 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] border border-[#5ebec4]/20 shadow-2xl"
      >
        <div className="space-y-4">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-[#5ebec4] font-montserrat">ARTIST PROFILE</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#2c7873] font-montserrat leading-none tracking-tighter">{art.artist}</h2>
          <div className="text-base font-bold text-slate-400 font-montserrat uppercase tracking-[0.2em]">{art.year} • {art.dimensions}</div>
        </div>

        <div className="p-8 bg-[#f9fbf9] rounded-[2rem] border border-[#5ebec4]/5 shadow-inner">
          <p className="text-sm font-bold text-[#2c7873]/50 leading-relaxed font-sans italic">
            "A curated exploration of color, light, and geometry from the FEI TEAM Collection."
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button 
            onClick={() => setIsFlipped(!isFlipped)}
            className="flex items-center justify-center gap-4 py-6 px-12 bg-[#5ebec4] text-white rounded-full text-[12px] font-black uppercase tracking-[0.4em] font-montserrat hover:bg-[#2c7873] transition-all shadow-xl shadow-[#5ebec4]/20"
          >
            {isFlipped ? 'View Image' : 'Curator Theory'}
            <RefreshCw className={`w-4 h-4 transition-transform duration-700 ${isFlipped ? 'rotate-180' : ''}`} />
          </button>
          
          <button 
            onClick={onClose}
            className="py-5 px-12 border-2 border-slate-200 text-slate-400 rounded-full text-[10px] font-black uppercase tracking-[0.4em] font-montserrat hover:border-[#2c7873] hover:text-[#2c7873] transition-all"
          >
            Return to Room
          </button>
        </div>
      </motion.div>

      <style>{`
        .perspective-1000 { perspective: 2000px; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
};

export default ArtPiece;
