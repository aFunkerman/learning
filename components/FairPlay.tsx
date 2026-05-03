export default function FairPlay() {
  const rules = [
    "Suspicious wallets may be excluded after internal review.",
    "Social-only farming is capped to preserve campaign quality.",
    "Onchain activity receives higher weighting than social actions.",
    "Fresh wallets with unusual velocity may be reviewed.",
    "Sybil patterns can lead to disqualification from campaign rewards consideration."
  ];
  return <section className="glass-card p-5"><h2 className="text-2xl font-semibold mb-3">Fair-Play & Anti-Bot Rules</h2><ul className="list-disc pl-5 space-y-2 text-slate-300">{rules.map((r)=><li key={r}>{r}</li>)}</ul></section>;
}
