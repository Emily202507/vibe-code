import { ArrowDown } from "lucide-react";

export function HeroStory({ onScrollToNext }) {
  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-6 animate-in fade-in zoom-in-95 duration-1000 overflow-visible">
      
      <div className="max-w-3xl mx-auto space-y-6 z-10 relative">
        <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium leading-relaxed">
          You've worked hard for four years. <br className="hidden md:block"/>
          Now everyone's asking the same question.
        </p>
        
        <h1 className="text-6xl md:text-8xl font-display text-[var(--text-primary)] tracking-tighter drop-shadow-sm pb-2 uppercase">
          Is Grad School <span className="opacity-70 italic font-sans font-black lowercase tracking-tight">really</span> worth it?
        </h1>
        
        <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium leading-relaxed">
          The answer depends entirely on your field — <br className="hidden md:block"/>
          and the data might surprise you.
        </p>

        <div className="pt-6">
          <button 
            onClick={onScrollToNext}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full mindful-card text-lg font-bold text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] transition-all duration-500 shadow-sm hover:shadow-xl cursor-pointer group backdrop-blur-md"
          >
            See Your Reality Check
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
