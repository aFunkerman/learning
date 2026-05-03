export type QuestStatus = "completed" | "available" | "locked";
export type QuestCategory = "onchain" | "social" | "referral";

export interface CampaignStats {
  totalPoints: string;
  participants: string;
  tvlTracked: string;
  daysUntilTge: number;
}

export interface UserProfile {
  address: string;
  points: number;
  rank: number;
  completedQuests: number;
  multiplier: string;
  breakdown: { name: string; value: number }[];
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  points: number;
  status: QuestStatus;
  category: QuestCategory;
}

export interface LeaderboardEntry {
  rank: number;
  wallet: string;
  points: number;
  badge: string;
  activityType: string;
}
