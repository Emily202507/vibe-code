import { Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { toTitleCase } from "../lib/toTitleCase";

export function MajorSelection({ data, selectedMajor, onSelectMajor }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  const popularMajors = [
    "BIOLOGY",
    "BUSINESS MANAGEMENT AND ADMINISTRATION",
    "PSYCHOLOGY",
    "NURSING",
    "ACCOUNTING"
  ];

  const filteredData = data.filter(row => 
    row.Major.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedData = data.find(r => r.Major_code === selectedMajor);
  const displayValue = selectedData ? toTitleCase(selectedData.Major) : searchTerm;

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code) => {
    onSelectMajor(code);
    setSearchTerm("");
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col items-center justify-center text-center px-6">
      <h2 className="text-3xl md:text-5xl font-extrabold font-display text-[var(--text-primary)] mb-12">
        What field are you considering?
      </h2>
      
      <div className="relative max-w-2xl w-full z-20 mb-10" ref={wrapperRef}>
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <Search className="h-6 w-6 text-[var(--text-secondary)] opacity-50" />
        </div>
        
        <input
          type="text"
          className="block w-full pl-16 pr-6 py-5 text-xl md:text-2xl border-0 focus:outline-none focus:ring-2 focus:ring-[var(--text-primary)] rounded-full mindful-card text-[var(--text-primary)] font-bold shadow-sm transition-all hover:shadow-md placeholder:font-normal placeholder:text-[var(--text-secondary)] placeholder:opacity-50"
          placeholder="Search or select your major..."
          value={isOpen ? searchTerm : displayValue}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            setSearchTerm("");
            setIsOpen(true);
          }}
        />

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-3 mindful-card overflow-hidden shadow-2xl max-h-80 overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            {filteredData.length > 0 ? (
              <ul className="py-2">
                {filteredData.map((row) => (
                  <li
                    key={row.Major_code}
                    className="px-6 py-3 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 text-left text-lg font-medium text-[var(--text-primary)] transition-colors"
                    onClick={() => handleSelect(row.Major_code)}
                  >
                    {toTitleCase(row.Major)}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-6 text-[var(--text-secondary)]">
                No majors found. We are currently tracking ~20 high-impact fields.
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mb-8">
        <span className="text-sm font-bold uppercase tracking-widest text-[var(--text-secondary)] opacity-50 mr-2">Popular:</span>
        {popularMajors.map((majorName) => {
          const majorData = data.find(d => d.Major === majorName);
          if (!majorData) return null;
          return (
            <button
              key={majorData.Major_code}
              onClick={() => handleSelect(majorData.Major_code)}
              className="px-4 py-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-sm font-medium hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {toTitleCase(majorData.Major.split(' AND ')[0])}
            </button>
          );
        })}
      </div>

      <p className="text-sm italic text-[var(--text-secondary)] opacity-60">
        Don't see your major? We're currently curating this tool for ~20 popular fields and are working on expanding coverage.
      </p>
    </div>
  );
}
