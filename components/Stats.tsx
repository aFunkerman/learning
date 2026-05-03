import { campaignStats } from "@/lib/mockData";
const items = [
  ["Total Campaign Points", campaignStats.totalPoints],
  ["Total Participants", campaignStats.participants],
  ["Total TVL Tracked", campaignStats.tvlTracked],
  ["Days Until TGE", String(campaignStats.daysUntilTge)]
];
export default function Stats() {
  return <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">{items.map(([k,v]) => <div key={k} className="glass-card p-4"><p className="text-xs text-slate-400">{k}</p><p className="mt-2 text-xl font-semibold">{v}</p></div>)}</section>;
}
