import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import UserDashboard from "@/components/UserDashboard";
import QuestSection from "@/components/QuestSection";
import PointsChart from "@/components/PointsChart";
import Leaderboard from "@/components/Leaderboard";
import FairPlay from "@/components/FairPlay";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-8 md:px-8 max-w-7xl mx-auto space-y-6">
      <Hero />
      <Stats />
      <UserDashboard />
      <QuestSection />
      <div className="grid lg:grid-cols-2 gap-4">
        <PointsChart />
        <Leaderboard />
      </div>
      <FairPlay />
      <FAQ />
      <Footer />
    </main>
  );
}
