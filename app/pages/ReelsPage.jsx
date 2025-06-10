import AllReels from "../components/reels/AllReels";
import ReelHeroSection from "../components/reels/ReelHeroSection";
import WebLayout from "../layouts/WebLayout";

export default function ReelsPage() {
  return (
    <WebLayout>
      <div className="bg-dark-100">
        <ReelHeroSection />
        <AllReels />
      </div>
    </WebLayout>
  )
}
