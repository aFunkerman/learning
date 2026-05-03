"use client";

import { useAccount } from "wagmi";
import { mockUser } from "@/lib/mockData";
import WalletConnectButton from "./WalletConnectButton";

export default function UserDashboard() {
  const { address, isConnected } = useAccount();

  if (!isConnected) {
    return <section className="glass-card p-6 text-center"><h2 className="text-2xl font-semibold">Your Dashboard</h2><p className="text-slate-300 mt-2">Connect your wallet to view pre-TGE points, rank, and quest progress.</p><div className="mt-4 flex justify-center"><WalletConnectButton /></div></section>;
  }

  const shownAddress = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : mockUser.address;

  return (
    <section className="glass-card p-6">
      <h2 className="text-2xl font-semibold mb-4">Your Dashboard</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <Card label="Wallet" value={shownAddress} />
        <Card label="Total Points" value={mockUser.points.toLocaleString()} />
        <Card label="Rank" value={`#${mockUser.rank}`} />
        <Card label="Completed Quests" value={String(mockUser.completedQuests)} />
        <Card label="Multiplier" value={mockUser.multiplier} />
      </div>
      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {mockUser.breakdown.map((b) => <Card key={b.name} label={b.name} value={`${b.value} pts`} />)}
      </div>
    </section>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3"><p className="text-xs text-slate-400">{label}</p><p className="text-lg font-semibold mt-1">{value}</p></div>;
}
