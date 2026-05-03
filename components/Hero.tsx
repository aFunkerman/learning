"use client";

import { motion } from "framer-motion";
import WalletConnectButton from "./WalletConnectButton";

export default function Hero() {
  return (
    <section className="glass-card p-8 md:p-12 bg-glow">
      <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold">
        Earn Pre-TGE Points
      </motion.h1>
      <p className="mt-4 max-w-2xl text-slate-300">Participate with meaningful onchain and social activity to accumulate campaign points before TGE.</p>
      <div className="mt-6 flex flex-wrap gap-3 items-center">
        <WalletConnectButton />
        <a href="#quests" className="px-5 py-2 rounded-xl border border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/10">View Quests</a>
      </div>
      <p className="mt-5 text-sm text-amber-300">Points are not tokens and do not guarantee future rewards.</p>
    </section>
  );
}
