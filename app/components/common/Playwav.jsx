import { useCallback } from "react";

export default function usePlayWav() {
  return useCallback(() => {
    const audioUrl = '/assets/05112.wav';
    const audio = new Audio(audioUrl);
    
    audio.play()
      .catch(error => console.error('Playback failed:', error));
    
    return audio;
  }, []);
}