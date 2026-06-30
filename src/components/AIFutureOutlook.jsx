import { Bot, User, Briefcase, ShieldAlert, ShieldCheck, Shield } from "lucide-react";

export function AIFutureOutlook({ outlookData }) {
  if (!outlookData) return null;

  const { titles, aiRiskLevel, aiImpact, humanEdge } = outlookData;

  let riskColor = "text-emerald-500";
  let riskBg = "bg-emerald-500/10 border-emerald-500/20";
  let RiskIcon = ShieldCheck;

  if (aiRiskLevel === "Moderate") {
    riskColor = "text-amber-500";
    riskBg = "bg-amber-500/10 border-amber-500/20";
    RiskIcon = Shield;
  } else if (aiRiskLevel === "High") {
    riskColor = "text-rose-500";
    riskBg = "bg-rose-500/10 border-rose-500/20";
    RiskIcon = ShieldAlert;
  }

  return (
    <div className="mindful-card p-8 md:p-12 mt-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-[var(--border-color)]">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Briefcase className="w-6 h-6 text-indigo-500" />
            <h3 className="text-xl md:text-2xl font-bold font-display tracking-wide text-[var(--text-primary)] uppercase">
              Career Outlook
            </h3>
          </div>
          <p className="text-[var(--text-secondary)] font-medium">Typical roles for Master's graduates</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {titles.map((title, idx) => (
            <span key={idx} className="px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold text-sm border border-indigo-500/20">
              {title}
            </span>
          ))}
        </div>
      </div>

      {/* AI Risk Section */}
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* AI Impact */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Bot className="w-6 h-6 text-indigo-500" />
            <h4 className="text-lg font-bold text-[var(--text-primary)]">AI Impact</h4>
            <div className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${riskBg} ${riskColor}`}>
              <RiskIcon className="w-3.5 h-3.5" />
              {aiRiskLevel} Risk
            </div>
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed font-medium">
            {aiImpact}
          </p>
        </div>

        {/* Human Edge */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <User className="w-6 h-6 text-indigo-500" />
            <h4 className="text-lg font-bold text-[var(--text-primary)]">The Human Edge</h4>
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed font-medium">
            {humanEdge}
          </p>
        </div>

      </div>
    </div>
  );
}
