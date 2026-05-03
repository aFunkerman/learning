"use client";

import * as Accordion from "@radix-ui/react-accordion";

const faqs = [
  ["Are points tokens?", "No. Campaign points are offchain scoring units used for participation tracking before TGE."],
  ["Do points guarantee an airdrop?", "No. Points do not guarantee token allocation, airdrop eligibility, or future rewards."],
  ["When will points be converted?", "Any post-TGE treatment is undecided and may change based on campaign outcomes and compliance."],
  ["How are points calculated?", "Points are calculated from weighted onchain actions, time-based bonuses, social engagement, and referrals."],
  ["Why is onchain activity weighted higher?", "Onchain actions are weighted more to prioritize protocol-aligned contribution and real economic participation."],
  ["Can suspicious wallets be removed?", "Yes. Wallets with sybil or manipulative behavior may be removed from final consideration."]
];

export default function FAQ() {
  return <section className="glass-card p-5"><h2 className="text-2xl font-semibold mb-3">FAQ</h2><Accordion.Root type="single" collapsible className="space-y-2">{faqs.map(([q,a],i)=><Accordion.Item key={q} value={`item-${i}`} className="border border-slate-800 rounded-lg"><Accordion.Header><Accordion.Trigger className="w-full text-left p-3 font-medium">{q}</Accordion.Trigger></Accordion.Header><Accordion.Content className="p-3 pt-0 text-slate-300">{a}</Accordion.Content></Accordion.Item>)}</Accordion.Root></section>;
}
