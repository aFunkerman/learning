import { leaderboard } from "@/lib/mockData";

export default function Leaderboard() {
  return <section className="glass-card p-5 overflow-x-auto"><h2 className="text-2xl font-semibold mb-4">Leaderboard</h2><table className="w-full text-sm"><thead><tr className="text-slate-400 border-b border-slate-800"><th className="text-left py-2">Rank</th><th className="text-left">Wallet</th><th className="text-left">Points</th><th className="text-left">Badge</th><th className="text-left">Activity Type</th></tr></thead><tbody>{leaderboard.map((e)=><tr key={e.rank} className="border-b border-slate-900"><td className="py-2">#{e.rank}</td><td>{e.wallet}</td><td>{e.points.toLocaleString()}</td><td>{e.badge}</td><td>{e.activityType}</td></tr>)}</tbody></table></section>;
}
