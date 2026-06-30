import { Lightbulb } from "lucide-react";

export function DecisionHelper({ nongradMedian, gradMedian, gradShare, nongradRate, gradRate }) {
  const bump = (Number(gradMedian) || 0) - (Number(nongradMedian) || 0);
  const share = Number(gradShare) || 0;
  const nRate = Number(nongradRate) || 0;
  const gRate = Number(gradRate) || 0;
  const rateDiff = Number(((nRate - gRate) * 100).toFixed(1));

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  let payoffYears = null;
  const tuition = 40000;
  if (bump > 0) {
    payoffYears = (tuition / bump).toFixed(1);
  }

  const bullets = [];

  if (bump > 0) {
    bullets.push(`Your extra salary covers average graduate tuition (~$40,000) in roughly ${payoffYears} years.`);
  } else {
    bullets.push(`With a negative salary bump, you'll likely never recoup average graduate tuition (~$40,000).`);
  }

  if (share > 0.3) {
    bullets.push(`${(share * 100).toFixed(0)}% of professionals in your field hold a Master's — it's becoming a baseline expectation.`);
  } else {
    bullets.push(`Most people in this field don't have a Master's — you likely don't need one to get hired.`);
  }

  if (rateDiff > 0) {
    bullets.push(`Your risk of unemployment drops by ${rateDiff}% with a graduate degree.`);
  } else if (rateDiff < 0) {
    bullets.push(`Surprisingly, unemployment is ${Math.abs(rateDiff)}% higher for Master's holders here.`);
  } else {
    bullets.push(`A Master's doesn't meaningfully change your employment odds in this field.`);
  }

  return (
    <div className="mindful-card p-8 md:p-10 mt-8">
      <div className="flex items-center gap-3 mb-6">
        <Lightbulb className="w-5 h-5 text-amber-400" />
        <h3 className="text-lg font-bold text-[var(--text-primary)]">What This Means For You</h3>
      </div>
      <ul className="space-y-4">
        {bullets.map((bullet, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="text-amber-400 mt-1 text-lg">•</span>
            <span className="text-base md:text-lg text-[var(--text-secondary)] font-medium leading-relaxed">{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
