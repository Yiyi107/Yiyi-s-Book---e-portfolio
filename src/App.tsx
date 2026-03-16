import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cursor } from './components/Cursor';
import { IntroScene } from './components/IntroScene';
import { Page, pagesData } from './components/Book';
import { playPageTurn } from './utils/audio';

export default function App() {
  const [scene, setScene] = useState<'intro' | 'book'>('intro');
  const [currentPage, setCurrentPage] = useState(0);

  const openBook = () => {
    playPageTurn();
    setScene('book');
    setTimeout(() => {
      setCurrentPage(1);
    }, 1000); // Open the cover after transitioning to the book scene
  };

  const turnPage = (newPage: number) => {
    if (newPage >= 0 && newPage <= pagesData.length) {
      playPageTurn();
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="w-full h-screen bg-[#05050a] overflow-hidden font-body text-ink selection:bg-gold/30">
      <Cursor />
      
      <AnimatePresence>
        {scene === 'intro' && (
          <IntroScene onOpen={openBook} key="intro" />
        )}
      </AnimatePresence>

      {scene === 'book' && (
        <motion.div 
          className="w-full h-full flex items-center justify-center relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Ambient background for the reading interface */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(44,24,16,0.4)_0%,rgba(5,5,10,1)_100%)]" />
          
          {/* The Book */}
          <div className="relative w-[90vw] max-w-[1000px] h-[75vh] max-h-[700px] perspective-2500">
            {pagesData.map((page, i) => (
              <Page 
                key={i} 
                index={i} 
                currentPage={currentPage} 
                front={page.front} 
                back={page.back} 
                turnPage={turnPage} 
              />
            ))}
          </div>

          {/* Navigation Hints */}
          <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-8 text-gold/50 font-title text-sm tracking-widest pointer-events-none">
            <span className={`transition-opacity duration-500 ${currentPage > 0 ? 'opacity-100' : 'opacity-0'}`}>&larr; Click left to go back</span>
            <span className={`transition-opacity duration-500 ${currentPage < pagesData.length ? 'opacity-100' : 'opacity-0'}`}>Click right to turn &rarr;</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
