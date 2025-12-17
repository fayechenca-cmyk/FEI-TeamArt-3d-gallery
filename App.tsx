
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Entrance from './components/Entrance';
import GallerySpace from './components/GallerySpace';
import { GalleryState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<GalleryState>('entrance');

  const enterGallery = () => {
    setView('space');
  };

  return (
    <div className="relative w-full h-screen bg-[#fcfcfc] overflow-hidden text-[#1a1a1a]">
      <AnimatePresence mode="wait">
        {view === 'entrance' ? (
          <motion.div
            key="entrance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="w-full h-full"
          >
            <Entrance onEnter={enterGallery} />
          </motion.div>
        ) : (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full"
          >
            <GallerySpace onBack={() => setView('entrance')} />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Persistent Audio/Ambient Overlay could be added here */}
    </div>
  );
};

export default App;
