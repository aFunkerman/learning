import { Quest } from "@/lib/types";

const statusStyle: Record<Quest["status"], string> = {
  completed: "text-emerald-300 border-emerald-500/30",
  available: "text-cyan-300 border-cyan-500/30",
  locked: "text-slate-400 border-slate-700"
};

export default function QuestCard({ quest }: { quest: Quest }) {
  return (
    <article className="glass-card p-5 flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold">{quest.title}</h3>
          <span className={`text-xs px-2 py-1 rounded-full border ${statusStyle[quest.status]}`}>{quest.status}</span>
        </div>
        <p className="text-sm text-slate-300 mt-2">{quest.description}</p>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase text-slate-400">{quest.category}</p>
          <p className="text-lg font-semibold">+{quest.points} pts</p>
        </div>
        <button disabled={quest.status === "locked"} className="px-4 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/30 disabled:opacity-50">{quest.status === "completed" ? "Completed" : quest.status === "locked" ? "Locked" : "Start"}</button>
      </div>
    </article>
  );
}
