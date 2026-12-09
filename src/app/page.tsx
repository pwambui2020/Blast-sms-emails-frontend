import RecentCampaigns from "@/components/dashboard/RecentCampaigns";
import StatsGrid from "@/components/dashboard/StatsGrid";
import WelcomeSection from "@/components/dashboard/WelcomeSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HeroSection from "@/components/landing/HeroSection";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

export default function Home() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="main-content">
        <LandingNavbar />
        <HeroSection />
        <FeaturesSection />
        <Topbar />

        <section className="dashboard-content">
          <WelcomeSection />
          <StatsGrid />
          <RecentCampaigns />
        </section>
      </main>
    </div>
  );
}
