import React from 'react';

export const PageFront = ({ children, isCover = false }: { children: React.ReactNode, isCover?: boolean }) => (
  <div className={`w-full h-full relative ${isCover ? 'bg-cover' : 'bg-parchment'}`}>
    {!isCover && <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/20 to-transparent pointer-events-none z-20" />}
    <div className="w-full h-full p-8 md:p-12 relative z-10 flex flex-col">
      {children}
    </div>
  </div>
);

export const PageBack = ({ children, isCover = false }: { children: React.ReactNode, isCover?: boolean }) => (
  <div className={`w-full h-full relative ${isCover ? 'bg-cover' : 'bg-parchment'}`}>
    {!isCover && <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/20 to-transparent pointer-events-none z-20" />}
    <div className="w-full h-full p-8 md:p-12 relative z-10 flex flex-col">
      {children}
    </div>
  </div>
);

export const ChapterTitle = ({ title, quote }: { title: string, quote: string }) => (
  <div className="flex-1 flex flex-col items-center justify-center text-center interactive">
    <p className="font-body italic text-ink/60 mb-6 text-sm md:text-base">"{quote}"</p>
    <h2 className="font-script text-4xl md:text-6xl text-gold drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
      {title}
    </h2>
    <div className="mt-8 w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
  </div>
);

export const ProjectPage = ({ title, story, problem, thinking, outcome }: { title: string, story: string, problem: string, thinking: string, outcome: string }) => (
  <div className="flex flex-col h-full interactive">
    <h3 className="font-title text-2xl text-ink font-bold mb-4 border-b border-ink/10 pb-2">{title}</h3>
    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar text-sm md:text-base font-body text-ink/80 space-y-4">
      <div>
        <h4 className="font-bold text-ink mb-1 font-title text-sm">Story</h4>
        <p>{story}</p>
      </div>
      <div>
        <h4 className="font-bold text-ink mb-1 font-title text-sm">Problem</h4>
        <p>{problem}</p>
      </div>
      <div>
        <h4 className="font-bold text-ink mb-1 font-title text-sm">Product Thinking</h4>
        <p>{thinking}</p>
      </div>
      <div>
        <h4 className="font-bold text-ink mb-1 font-title text-sm">Outcome</h4>
        <p>{outcome}</p>
      </div>
    </div>
  </div>
);
