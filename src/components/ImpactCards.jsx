export function ImpactCards({ nongradMedian, gradMedian, gradShare, nongradP75, gradP75 }) {
  const formatSalary = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(val));
  
  const nMedian = Number(nongradMedian) || 0;
  const gMedian = Number(gradMedian) || 0;
  const bump = gMedian - nMedian;

  const nP75 = Number(nongradP75) || 0;
  const gP75 = Number(gradP75) || 0;
  const ceilBump = gP75 - nP75;

  const share = Number(gradShare) || 0;
  const sharePct = (share * 100).toFixed(0);
  const isNorm = share > 0.3;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="mindful-card p-8 text-center flex flex-col justify-center">
        <h4 className="text-xs uppercase font-bold tracking-widest opacity-40 mb-4">Your Yearly Raise</h4>
        <div className={`text-3xl md:text-4xl font-black font-display mb-2 ${bump < 0 ? 'text-rose-500' : 'text-[var(--text-primary)]'}`}>
          {bump > 0 ? "+" : ""}{formatSalary(bump)}
        </div>
        <p className="text-sm text-[var(--text-secondary)] font-medium">extra per year vs. a Bachelor's</p>
      </div>

      <div className="mindful-card p-8 text-center flex flex-col justify-center">
        <h4 className="text-xs uppercase font-bold tracking-widest opacity-40 mb-4">Best Case Scenario</h4>
        <div className={`text-3xl md:text-4xl font-black font-display mb-2 ${ceilBump < 0 ? 'text-rose-500' : 'text-[var(--text-primary)]'}`}>
          {ceilBump > 0 ? "+" : ""}{formatSalary(ceilBump)}
        </div>
        <p className="text-sm text-[var(--text-secondary)] font-medium">for top performers in this field</p>
      </div>

      <div className="mindful-card p-8 text-center flex flex-col justify-center">
        <h4 className="text-xs uppercase font-bold tracking-widest opacity-40 mb-4">Do Peers Even Get One?</h4>
        <div className="text-3xl md:text-4xl font-black font-display mb-2 text-[var(--text-primary)]">
          {sharePct}%
        </div>
        <p className="text-sm text-[var(--text-secondary)] font-medium">
          {isNorm ? "of your peers hold a Master's — it's becoming the norm." : "have a Master's — most skip it entirely."}
        </p>
      </div>
    </div>
  );
}
