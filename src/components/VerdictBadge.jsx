import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

export function VerdictBadge({ premium, gradShare }) {
  const val = Number(premium) || 0;
  const share = Number(gradShare) || 0;

  // Determine verdict based on premium + industry norm
  let verdict, icon, colorClass, subtext;

  if (val < 0) {
    verdict = "Think Twice";
    icon = <XCircle className="w-10 h-10 md:w-14 md:h-14" />;
    colorClass = "text-rose-500";
    subtext = "The data suggests this may not pay off financially.";
  } else if (val < 0.1 && share < 0.3) {
    verdict = "Proceed with Caution";
    icon = <AlertTriangle className="w-10 h-10 md:w-14 md:h-14" />;
    colorClass = "text-amber-500";
    subtext = "The return is modest and most peers skip grad school here.";
  } else if (val < 0.1) {
    verdict = "Proceed with Caution";
    icon = <AlertTriangle className="w-10 h-10 md:w-14 md:h-14" />;
    colorClass = "text-amber-500";
    subtext = "The salary bump is small — weigh it against your debt.";
  } else {
    verdict = "Go For It";
    icon = <CheckCircle className="w-10 h-10 md:w-14 md:h-14" />;
    colorClass = "text-emerald-500";
    subtext = "The numbers are in your favor.";
  }

  return (
    <div className="mindful-card p-10 md:p-16 mb-8 text-center">
      <div className={`flex flex-col items-center gap-4 ${colorClass}`}>
        {icon}
        <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight">
          {verdict}
        </h2>
      </div>
      <p className="mt-4 text-lg md:text-xl text-[var(--text-secondary)] font-medium">
        {subtext}
      </p>
    </div>
  );
}
