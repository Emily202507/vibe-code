import { useEffect, useState, useRef } from "react";
import Papa from "papaparse";
import { ThemeToggle } from "./components/ThemeToggle";
import { HeroStory } from "./components/HeroStory";
import { MajorSelection } from "./components/MajorSelection";
import { VerdictBadge } from "./components/VerdictBadge";
import { RealityCheckHero } from "./components/RealityCheckHero";
import { ImpactCards } from "./components/ImpactCards";
import { DecisionHelper } from "./components/DecisionHelper";
import { AIFutureOutlook } from "./components/AIFutureOutlook";
import { CURATED_MAJORS } from "./lib/curatedMajors";
import { CAREER_OUTLOOK_DATA } from "./lib/careerOutlookData";

function App() {
  const [data, setData] = useState([]);
  const [selectedMajorCode, setSelectedMajorCode] = useState("");
  
  const selectionRef = useRef(null);
  const verdictRef = useRef(null);

  useEffect(() => {
    Papa.parse(import.meta.env.BASE_URL + "grad-students.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const validData = results.data.filter(row => row.Major_code && row.Major && CURATED_MAJORS.includes(row.Major));
        setData(validData);
      }
    });
  }, []);

  const handleScrollToSelection = () => {
    selectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectMajor = (code) => {
    setSelectedMajorCode(code);
    setTimeout(() => {
      verdictRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const selectedData = data.find((row) => row.Major_code === selectedMajorCode);

  if (data.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-[var(--text-secondary)] border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-[var(--text-secondary)] font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen font-sans selection:bg-[var(--text-primary)] selection:text-white flex flex-col">
      
      {/* Global Fixed Background */}
      <div className="fixed inset-0 -z-20 pointer-events-none transition-opacity duration-1000">
        <img 
          src="/hero.png" 
          alt="Calming background" 
          className="w-full h-full object-cover scale-110 opacity-70 dark:opacity-20"
          aria-hidden="true"
        />
      </div>

      <div className="absolute top-6 right-6 md:top-12 md:right-12 z-50">
        <ThemeToggle />
      </div>

      <div className="flex-1 max-w-5xl mx-auto px-6 md:px-12 w-full">
        {/* PHASE 1: The Story */}
        <HeroStory onScrollToNext={handleScrollToSelection} />

        {/* PHASE 2: The Choice */}
        <div ref={selectionRef} className="pt-24 pb-4">
          <MajorSelection 
            data={data} 
            selectedMajor={selectedMajorCode} 
            onSelectMajor={handleSelectMajor} 
          />
        </div>

        {/* PHASE 3: The Verdict */}
        {selectedData && (
          <div ref={verdictRef} className="pt-4 pb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <VerdictBadge 
              premium={selectedData.Grad_premium}
              gradShare={selectedData.Grad_share}
            />

            <RealityCheckHero 
              premium={selectedData.Grad_premium} 
              majorName={selectedData.Major}
            />

            <ImpactCards 
              nongradMedian={selectedData.Nongrad_median} 
              gradMedian={selectedData.Grad_median}
              gradShare={selectedData.Grad_share}
              nongradP75={selectedData.Nongrad_P75}
              gradP75={selectedData.Grad_P75}
            />

            <DecisionHelper 
              nongradMedian={selectedData.Nongrad_median} 
              gradMedian={selectedData.Grad_median}
              gradShare={selectedData.Grad_share}
              nongradRate={selectedData.Nongrad_unemployment_rate}
              gradRate={selectedData.Grad_unemployment_rate}
            />

            <AIFutureOutlook outlookData={CAREER_OUTLOOK_DATA[selectedData.Major]} />

            <div className="flex justify-center mt-8 pb-4">
              <button 
                onClick={handleScrollToSelection}
                className="px-8 py-3 rounded-full border-2 border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-all font-bold tracking-wide cursor-pointer"
              >
                Try another major
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="w-full py-8 mt-auto">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
          <p className="text-xs text-[var(--text-secondary)] opacity-50 leading-relaxed">
            Data: U.S. Census Bureau, American Community Survey (ACS). 
            This tool is for informational purposes only and does not constitute financial advice.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
