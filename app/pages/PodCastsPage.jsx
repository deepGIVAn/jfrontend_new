// import React from 'react'
import { useState } from "react";
import PodCastHeroSection from "../components/podcasts/PodCastHeroSection";
import PodCastPlayList from "../components/podcasts/PodCastPlayList";
import WebLayout from "../layouts/WebLayout";

export default function PodCastsPage() {
  const [playFirstPodcast, setPlayFirstPodcast] = useState(false);
  
  const handleStartListening = () => {
    setPlayFirstPodcast(true);
  };

  return (
    <WebLayout bot={false}>
      <div className="bg-dark-100">
        <PodCastHeroSection onStartListening={handleStartListening} />
        <PodCastPlayList playFirstPodcast={playFirstPodcast} setPlayFirstPodcast={setPlayFirstPodcast} />
      </div>
    </WebLayout>
  )
}
