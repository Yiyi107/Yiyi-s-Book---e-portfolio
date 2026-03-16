import React from 'react';
import { PageFront, PageBack, ChapterTitle, ProjectPage } from './PageComponents';

export const pagesData = [
  // Page 0
  {
    front: (
      <PageFront isCover>
        <div className="flex-1 flex flex-col items-center justify-center border-2 border-gold/30 rounded-lg p-4 m-4">
          <h1 className="font-title text-4xl md:text-6xl text-gold font-bold tracking-widest text-center drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">
            YIYI'S<br/>BOOK
          </h1>
          <div className="mt-12 w-16 h-16 border-t-2 border-l-2 border-gold/50 rotate-45" />
        </div>
      </PageFront>
    ),
    back: (
      <PageBack>
        <div className="flex-1 flex items-center justify-center opacity-30">
          <div className="w-32 h-32 rounded-full border border-ink flex items-center justify-center">
            <span className="font-script text-2xl text-ink">Ex Libris</span>
          </div>
        </div>
      </PageBack>
    )
  },
  // Page 1
  {
    front: (
      <PageFront>
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <h1 className="font-script text-5xl md:text-7xl text-ink mb-4">Yiyi's Book</h1>
          <p className="font-title text-ink/60 tracking-widest uppercase text-sm">A Portfolio of Magic & Logic</p>
          <div className={`mt-16 w-12 h-12 opacity-50 bg-[url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%233e2723" stroke-width="1"><path d="M12 2L2 22h20L12 2z"/></svg>')] bg-no-repeat bg-center`} />
        </div>
      </PageFront>
    ),
    back: (
      <PageBack>
        <div className="flex-1 flex flex-col justify-center px-8">
          <p className="font-body italic text-ink/70 text-lg leading-relaxed text-center">
            "Design is not just what it looks like and feels like.<br/>Design is how it works."
          </p>
        </div>
      </PageBack>
    )
  },
  // Page 2
  {
    front: (
      <PageFront>
        <div className="flex-1 flex flex-col">
          <h2 className="font-title text-2xl text-ink border-b border-ink/20 pb-4 mb-8 text-center">Index</h2>
          <ul className="space-y-6 font-body text-lg text-ink/80 px-4">
            <li className="flex justify-between items-center interactive hover:text-gold transition-colors">
              <span>I. Learning Journey</span>
              <span className="text-sm">Pg 3</span>
            </li>
            <li className="flex justify-between items-center interactive hover:text-gold transition-colors">
              <span>II. Product Projects</span>
              <span className="text-sm">Pg 5</span>
            </li>
            <li className="flex justify-between items-center interactive hover:text-gold transition-colors">
              <span>III. Research & Thinking</span>
              <span className="text-sm">Pg 9</span>
            </li>
            <li className="flex justify-between items-center interactive hover:text-gold transition-colors">
              <span>IV. Skills & Tools</span>
              <span className="text-sm">Pg 11</span>
            </li>
            <li className="flex justify-between items-center interactive hover:text-gold transition-colors">
              <span>V. Vision</span>
              <span className="text-sm">Pg 13</span>
            </li>
          </ul>
        </div>
      </PageFront>
    ),
    back: (
      <PageBack>
        <ChapterTitle title="Learning Journey" quote="Every journey begins with curiosity." />
      </PageBack>
    )
  },
  // Page 3
  {
    front: (
      <PageFront>
        <div className="flex-1 flex flex-col space-y-4 font-body text-ink/80 leading-relaxed">
          <p className="first-letter:text-5xl first-letter:font-script first-letter:text-gold first-letter:float-left first-letter:mr-2">
            My journey into design and technology began with a simple fascination for how things work and how people interact with them. Over the years, I have cultivated a deep understanding of human-centered design principles.
          </p>
          <p>
            I believe that the best products are those that seamlessly blend functionality with aesthetic elegance. This philosophy has guided my academic pursuits and professional endeavors.
          </p>
          <p>
            Through rigorous study and hands-on experience, I have developed a versatile skill set that spans user research, interaction design, and front-end development.
          </p>
        </div>
      </PageFront>
    ),
    back: (
      <PageBack>
        <ChapterTitle title="Product Projects" quote="Ideas transformed into reality." />
      </PageBack>
    )
  },
  // Page 4
  {
    front: (
      <PageFront>
        <ProjectPage 
          title="FreshU" 
          story="University students often struggle to find healthy, affordable, and convenient food options on campus."
          problem="Existing dining apps were clunky, lacked nutritional transparency, and had poor ordering workflows."
          thinking="We designed a streamlined mobile experience focusing on quick reordering, clear nutritional tags, and a social recommendation system."
          outcome="Increased daily active users by 40% and reduced average order time from 3 minutes to 45 seconds."
        />
      </PageFront>
    ),
    back: (
      <PageBack>
        <ProjectPage 
          title="AI Math Learning Game" 
          story="Children often find abstract mathematical concepts difficult to grasp through traditional teaching methods."
          problem="Engagement drops significantly when math is presented purely as equations without context or immediate feedback."
          thinking="Integrated an LLM-driven tutor within a gamified environment. The AI adapts the difficulty and narrative based on the child's real-time performance."
          outcome="Pilot testing showed a 60% increase in voluntary practice time and significant improvements in concept retention."
        />
      </PageBack>
    )
  },
  // Page 5
  {
    front: (
      <PageFront>
        <ProjectPage 
          title="MTalk AI PD Platform" 
          story="Professional development for teachers is often generic and disconnected from their specific classroom challenges."
          problem="Teachers needed personalized, actionable feedback on their instructional strategies without the pressure of formal evaluations."
          thinking="Developed an AI platform that analyzes classroom transcripts to provide constructive, private feedback on teacher-student discourse patterns."
          outcome="Empowered over 500 educators to reflect on their teaching practices, leading to more student-centered classroom discussions."
        />
      </PageFront>
    ),
    back: (
      <PageBack>
        <ChapterTitle title="Research & Thinking" quote="Seeking truth in the noise." />
      </PageBack>
    )
  },
  // Page 6
  {
    front: (
      <PageFront>
        <div className="flex-1 flex flex-col space-y-6 font-body text-ink/80">
          <h3 className="font-title text-xl font-bold border-b border-ink/10 pb-2">Human-AI Interaction</h3>
          <p>
            My research focuses on how to design AI interfaces that build trust rather than replace human agency. I explore patterns of "co-creation" where the AI acts as a collaborative partner.
          </p>
          <h3 className="font-title text-xl font-bold border-b border-ink/10 pb-2">Cognitive Load in UX</h3>
          <p>
            Through empirical studies, I've investigated how micro-interactions and spatial layouts affect cognitive load, particularly in complex data dashboards.
          </p>
        </div>
      </PageFront>
    ),
    back: (
      <PageBack>
        <ChapterTitle title="Skills & Tools" quote="The instruments of creation." />
      </PageBack>
    )
  },
  // Page 7
  {
    front: (
      <PageFront>
        <div className="flex-1 flex flex-col space-y-8 font-body text-ink/80">
          <div>
            <h3 className="font-title text-lg font-bold mb-3 text-gold">Design</h3>
            <div className="flex flex-wrap gap-2">
              {['UI/UX Design', 'Interaction Design', 'Prototyping', 'User Research', 'Wireframing', 'Design Systems'].map(s => (
                <span key={s} className="px-3 py-1 border border-ink/20 rounded-full text-sm">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-title text-lg font-bold mb-3 text-gold">Development</h3>
            <div className="flex flex-wrap gap-2">
              {['HTML/CSS', 'JavaScript', 'React', 'Tailwind', 'Framer Motion', 'Three.js'].map(s => (
                <span key={s} className="px-3 py-1 border border-ink/20 rounded-full text-sm">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-title text-lg font-bold mb-3 text-gold">Tools</h3>
            <div className="flex flex-wrap gap-2">
              {['Figma', 'Adobe CC', 'Webflow', 'VS Code', 'Git'].map(s => (
                <span key={s} className="px-3 py-1 border border-ink/20 rounded-full text-sm">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </PageFront>
    ),
    back: (
      <PageBack>
        <ChapterTitle title="Vision" quote="Looking beyond the horizon." />
      </PageBack>
    )
  },
  // Page 8
  {
    front: (
      <PageFront>
        <div className="flex-1 flex flex-col justify-center text-center space-y-6 font-body text-ink/80 leading-relaxed px-4">
          <p>
            I envision a future where technology feels less like a tool and more like magic—intuitive, invisible, and empowering.
          </p>
          <p>
            My goal is to continue crafting experiences that not only solve complex problems but also evoke a sense of wonder and delight.
          </p>
          <p className="font-script text-3xl text-gold mt-8">
            Let's create magic together.
          </p>
        </div>
      </PageFront>
    ),
    back: (
      <PageBack>
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <p className="font-script text-4xl text-gold">The End</p>
        </div>
      </PageBack>
    )
  },
  // Page 9 (Back Cover)
  {
    front: (
      <PageFront>
        <div className="flex-1 flex items-center justify-center opacity-30">
          <div className="w-24 h-24 border border-ink rotate-45 flex items-center justify-center">
            <div className="w-20 h-20 border border-ink" />
          </div>
        </div>
      </PageFront>
    ),
    back: (
      <PageBack isCover>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-16 h-16 border-b-2 border-r-2 border-gold/50 rotate-45" />
        </div>
      </PageBack>
    )
  }
];

export const Page = ({ index, currentPage, front, back, turnPage }: { index: number, currentPage: number, front: React.ReactNode, back: React.ReactNode, turnPage: (page: number) => void, key?: React.Key }) => {
  const isTurned = currentPage > index;
  const zIndex = isTurned ? index : 100 - index;

  return (
    <div 
      className="absolute top-0 right-0 w-1/2 h-full preserve-3d transition-transform duration-[1200ms] ease-in-out origin-left"
      style={{ 
        transform: isTurned ? 'rotateY(-180deg)' : 'rotateY(0deg)',
        zIndex 
      }}
    >
      {/* Front */}
      <div 
        className="absolute inset-0 backface-hidden flex flex-col cursor-none interactive"
        onClick={() => !isTurned && turnPage(index + 1)}
      >
        {front}
      </div>
      {/* Back */}
      <div 
        className="absolute inset-0 backface-hidden flex flex-col cursor-none interactive"
        style={{ transform: 'rotateY(180deg)' }}
        onClick={() => isTurned && turnPage(index)}
      >
        {back}
      </div>
    </div>
  );
};
