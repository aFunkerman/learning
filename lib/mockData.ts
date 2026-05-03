import { CampaignStats, LeaderboardEntry, Quest, UserProfile } from "./types";

export const campaignStats: CampaignStats = {
  totalPoints: "28,420,500",
  participants: "142,890",
  tvlTracked: "$38.4M",
  daysUntilTge: 73
};

export const mockUser: UserProfile = {
  address: "0xA9fC...1B4E",
  points: 12480,
  rank: 182,
  completedQuests: 6,
  multiplier: "1.35x",
  breakdown: [
    { name: "Deposits", value: 3200 },
    { name: "LP", value: 2800 },
    { name: "Swaps", value: 1900 },
    { name: "Duration bonus", value: 2100 },
    { name: "Social", value: 920 },
    { name: "Referrals", value: 1560 }
  ]
};

export const quests: Quest[] = [
  { id: "q1", title: "Connect wallet", description: "Connect an EVM wallet to register campaign participation.", points: 50, status: "completed", category: "social" },
  { id: "q2", title: "Make deposit", description: "Deposit supported assets into campaign vaults.", points: 1200, status: "available", category: "onchain" },
  { id: "q3", title: "Provide liquidity", description: "Add liquidity to eligible pools with tracked pairs.", points: 1800, status: "available", category: "onchain" },
  { id: "q4", title: "Swap", description: "Complete tracked swaps on supported DEX routes.", points: 900, status: "available", category: "onchain" },
  { id: "q5", title: "Hold TVL for 7 days", description: "Maintain minimum TVL threshold for seven days.", points: 1500, status: "locked", category: "onchain" },
  { id: "q6", title: "Follow X", description: "Follow the official X account for campaign updates.", points: 150, status: "completed", category: "social" },
  { id: "q7", title: "Join Telegram", description: "Join the official community Telegram channel.", points: 150, status: "available", category: "social" },
  { id: "q8", title: "Invite friends", description: "Refer users that complete at least one onchain quest.", points: 500, status: "available", category: "referral" }
];

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, wallet: "0x8A21...7Df0", points: 98210, badge: "Whale", activityType: "Liquidity" },
  { rank: 2, wallet: "0x51CE...9aA3", points: 92100, badge: "Power User", activityType: "Deposits" },
  { rank: 3, wallet: "0x0f72...11eB", points: 88670, badge: "Arb Master", activityType: "Swaps" },
  { rank: 4, wallet: "0x3eE0...e8F2", points: 84100, badge: "Connector", activityType: "Referrals" },
  { rank: 5, wallet: "0xD1c2...04Ab", points: 80420, badge: "Strategist", activityType: "Duration" }
];
