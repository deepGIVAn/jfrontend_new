// import React from 'react'

import PodCastHeroSection from "../components/podcasts/PodCastHeroSection";
import PodCastPlayList from "../components/podcasts/PodCastPlayList";
import WebLayout from "../layouts/WebLayout";

export default function PodCastsPage() {
  return (
    <WebLayout bot={false}>
      <div className="bg-dark-100">
        <PodCastHeroSection />
        <PodCastPlayList />
      </div>
    </WebLayout>
  )
}
