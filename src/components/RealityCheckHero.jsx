import { toTitleCase } from "../lib/toTitleCase";

export function RealityCheckHero({ premium, majorName }) {
  const val = Number(premium) || 0;
  const isNegative = val < 0;
  const bump = (Math.abs(val) * 100).toFixed(1);

  let description = "";
  let warning = false;

  if (isNegative) {
    description = `Historically, graduates with a Master's in ${toTitleCase(majorName)} earn less than those with just a Bachelor's. A Master's degree here carries real financial risk.`;
    warning = true;
  } else if (val < 0.1) {
    description = `A Master's in ${toTitleCase(majorName)} typically yields only a ${bump}% salary increase. That's a slim margin when you're taking on debt.`;
  } else {
    description = `A Master's in ${toTitleCase(majorName)} adds a ${bump}% salary bump. That's a meaningful return — but always weigh the exact dollar amount against your loans.`;
  }

  return (
    <div className="mb-6">
      <p className={`text-xl md:text-2xl leading-relaxed font-medium max-w-4xl ${warning ? 'text-rose-400' : 'text-[var(--text-secondary)]'}`}>
        {description}
      </p>
    </div>
  );
}
