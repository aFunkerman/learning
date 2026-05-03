import { quests } from "@/lib/mockData";
import QuestCard from "./QuestCard";

export default function QuestSection() {
  return <section id="quests" className="space-y-4"><h2 className="text-2xl font-semibold">Available Quests</h2><div className="grid md:grid-cols-2 gap-4">{quests.map((q)=><QuestCard key={q.id} quest={q} />)}</div></section>;
}
