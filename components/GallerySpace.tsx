
import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, GraduationCap, Layout, ChevronRight, ChevronLeft, Maximize2 } from 'lucide-react';
import { ART_COLLECTION } from '../constants';
import ArtPiece from './ArtPiece';

interface GallerySpaceProps {
  onBack: () => void;
}

const GallerySpace: React.FC<GallerySpaceProps> = ({ onBack }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedId, setZoomedId] = useState<string | null>(null);
  
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  
  const springConfig = { damping: 40, stiffness: 300 };
  const rotateY = useSpring(useTransform(pointerX, [-window.innerWidth/2, window.innerWidth/2], [3, -3]), springConfig);
  const rotateX = useSpring(useTransform(pointerY, [-window.innerHeight/2, window.innerHeight/2], [-1.5, 1.5]), springConfig);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (zoomedId) return;
    pointerX.set(e.clientX - window.innerWidth / 2);
    pointerY.set(e.clientY - window.innerHeight / 2);
  };

  const goToNext = () => {
    if (activeIndex < ART_COLLECTION.length - 1) setActiveIndex(prev => prev + 1);
  };

  const goToPrev = () => {
    if (activeIndex > 0) setActiveIndex(prev => prev - 1);
  };

  return (
    <div 
      className="perspective-view relative select-none touch-none overflow-hidden custom-cursor"
      onPointerMove={handlePointerMove}
    >
      {/* UI Overlay HUD */}
      <div className={`absolute top-0 left-0 w-full z-[100] pointer-events-none p-6 md:p-10 flex justify-between items-start transition-opacity duration-500 ${zoomedId ? 'opacity-0' : 'opacity-100'}`}>
        <div className="pointer-events-auto">
          <button 
            onClick={onBack}
            className="flex items-center gap-3 bg-white/90 backdrop-blur-xl px-6 py-3 rounded-full border border-[#5ebec4]/20 shadow-xl transition-all hover:bg-[#2c7873] hover:text-white group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] font-montserrat">Exit Archive</span>
          </button>
        </div>

        <div className="pointer-events-auto bg-white/95 backdrop-blur-xl px-10 py-5 rounded-[2.5rem] border border-[#5ebec4]/20 shadow-2xl flex flex-col items-center gap-1">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-5 h-5 text-[#5ebec4]" />
            <h2 className="text-[11px] font-black uppercase tracking-[0.3em] font-montserrat text-[#2c7873]">Exhibition Wing</h2>
          </div>
          <div className="text-[9px] uppercase tracking-[0.4em] text-[#5ebec4] font-black">TEAM ART • FTMART</div>
        </div>

        <div className="pointer-events-auto">
          <div className="bg-[#5ebec4] text-white px-8 py-3 rounded-full shadow-lg shadow-[#5ebec4]/20 flex items-center gap-3 border border-white/20">
            <Layout className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] font-montserrat">
              0{activeIndex + 1} / {ART_COLLECTION.length}
            </span>
          </div>
        </div>
      </div>

      {/* Main 3D Stage */}
      <motion.div 
        className={`gallery-room flex flex-col items-center justify-center transition-all duration-1000 ${zoomedId ? 'blur-2xl scale-[1.05] opacity-30 grayscale' : 'blur-0'}`}
        style={{ rotateY, rotateX }}
      >
        {/* Real-Looking Wall with texture */}
        <div className="absolute inset-0 bg-[#f4f7f4] flex flex-col">
          <div className="flex-1 bg-[#f0f3f0]" style={{ 
            backgroundImage: 'radial-gradient(#00000005 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}>
            {/* Wall panelling or shadow to make it look real */}
            <div className="absolute bottom-0 w-full h-1 bg-[#d9e1d9]" />
          </div>
          
          {/* Wooden Floor - Reduced Size */}
          <div 
            className="h-[12vh] w-full relative"
            style={{ 
              background: 'linear-gradient(to bottom, #bfa88c, #a18e76)',
              boxShadow: 'inset 0 30px 40px rgba(0,0,0,0.1)'
            }}
          >
            <div className="absolute inset-0 opacity-[0.08]" style={{ 
              backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 120px, #000 121px)',
              transform: 'skewX(-45deg)'
            }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>

        {/* Art Mounted on Wall */}
        <div className="relative z-10 w-full max-w-[1400px] h-[75vh] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {ART_COLLECTION.map((art, idx) => {
              if (idx !== activeIndex) return null;
              return (
                <motion.div 
                  key={art.id}
                  initial={{ opacity: 0, x: 80, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -80, filter: 'blur(8px)' }}
                  transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                  className="w-full h-full flex flex-col items-center justify-center"
                >
                  <div 
                    className="relative group cursor-pointer"
                    onClick={() => setZoomedId(art.id)}
                  >
                    {/* Real Frame Hanging Shadow */}
                    <div className="absolute -inset-2 md:-inset-4 bg-black/15 blur-2xl opacity-80 group-hover:opacity-100 transition-opacity rounded-sm translate-y-4" />
                    
                    <ArtPiece 
                      art={art} 
                      isActive={true} 
                      isZoomed={false}
                      onClose={() => setZoomedId(null)}
                    />
                  </div>
                  
                  {/* Detailed plate underneath the piece */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 py-3 px-8 bg-white/40 border border-[#5ebec4]/10 rounded-full backdrop-blur-sm shadow-sm"
                  >
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[#2c7873]">
                      {art.title} • {art.artist}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Subtle Room Branding */}
        <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 text-center opacity-10 z-20 pointer-events-none">
          <h4 className="text-[11px] font-black uppercase tracking-[2em] text-[#2c7873] font-montserrat">
            LEARN FROM COLLECTIONS
          </h4>
        </div>
      </motion.div>

      {/* Focus Mode Overlay (Art Pops Out) */}
      <AnimatePresence>
        {zoomedId && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-12 pointer-events-none">
            {/* Dimmed Background */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-auto bg-black/60 md:bg-black/80 backdrop-blur-sm" 
              onClick={() => setZoomedId(null)} 
            />
            
            {ART_COLLECTION.map((art) => (
              art.id === zoomedId ? (
                <motion.div 
                  key={art.id + "-zoomed"}
                  initial={{ opacity: 0, scale: 0.8, y: 40, rotateX: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 40, rotateX: 10 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 150 }}
                  className="relative z-10 w-full max-w-7xl h-full flex items-center justify-center pointer-events-auto"
                >
                  <ArtPiece 
                    art={art} 
                    isActive={true} 
                    isZoomed={true}
                    onClose={() => setZoomedId(null)}
                  />
                </motion.div>
              ) : null
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className={`absolute bottom-8 left-0 w-full z-[100] px-12 flex justify-between items-center pointer-events-none transition-opacity duration-500 ${zoomedId ? 'opacity-0' : 'opacity-100'}`}>
        <div className="pointer-events-auto flex items-center gap-4">
          <button 
            disabled={activeIndex === 0}
            onClick={goToPrev}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all bg-white shadow-lg border border-[#5ebec4]/20 ${activeIndex === 0 ? 'opacity-20 cursor-default' : 'hover:bg-[#5ebec4] hover:text-white'}`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="px-6 py-2.5 bg-white/60 backdrop-blur-md rounded-full border border-[#5ebec4]/10 flex items-center gap-3">
            {ART_COLLECTION.map((_, i) => (
              <div 
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-8 bg-[#5ebec4]' : 'w-1.5 bg-[#5ebec4]/20'}`}
              />
            ))}
          </div>

          <button 
            disabled={activeIndex === ART_COLLECTION.length - 1}
            onClick={goToNext}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all bg-[#5ebec4] text-white shadow-lg ${activeIndex === ART_COLLECTION.length - 1 ? 'opacity-20 cursor-default' : 'hover:bg-[#2c7873]'}`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="pointer-events-auto flex flex-col items-end gap-2">
          <div className="text-[9px] font-black uppercase tracking-widest text-[#2c7873]/60 font-montserrat flex items-center gap-2 px-4 py-2 bg-white/40 rounded-full backdrop-blur-sm">
             <Maximize2 className="w-3.5 h-3.5" />
             Inspect Artwork
          </div>
        </div>
      </div>
    </div>
  );
};

export default GallerySpace;
