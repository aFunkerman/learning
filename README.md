# Pre-TGE Points Campaign (Next.js)

Production-ready mock Web3 landing + dashboard for a pre-TGE points campaign.

## Stack
- Next.js 14 + TypeScript + React
- Tailwind CSS
- shadcn-compatible styling
- wagmi + viem + RainbowKit
- Framer Motion
- Recharts

## Local Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Open:
   `http://localhost:3000`

## Notes
- Uses mock data in `lib/mockData.ts`.
- Wallet connect is enabled via RainbowKit/wagmi.
- Points are **not tokens** and do **not guarantee rewards**.
