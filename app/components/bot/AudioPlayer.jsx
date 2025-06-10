import { useEffect } from 'react';

export default function AudioPlayer({ audioUrl }) {
    useEffect(() => {
        if (!audioUrl) return;
    
        const audio = new Audio(audioUrl);
    
        const handleEnd = () => {
          console.log('Audio playback finished');
          // You can trigger additional actions here (e.g., play next track)
        };
    
        const handleError = (e) => {
          console.error('Audio error:', e);
        };
    
        audio.addEventListener('ended', handleEnd);
        audio.addEventListener('error', handleError);
    
        audio.play()
          .then(() => console.log('Audio started playing'))
          .catch(error => console.error('Playback failed:', error));
    
        // Cleanup function (removes event listeners)
        return () => {
          audio.pause(); // Stop playback if component unmounts
          audio.removeEventListener('ended', handleEnd);
          audio.removeEventListener('error', handleError);
        };
      }, [audioUrl]);
    
      return null; // Or render UI controls
}
