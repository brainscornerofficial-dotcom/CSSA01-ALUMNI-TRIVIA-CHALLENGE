
import { useCallback, useRef, useEffect } from 'react';

export const useSound = (soundUrl: string, volume: number = 0.5) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(soundUrl);
    audio.volume = volume;
    audioRef.current = audio;

    // Preload the audio
    audio.load();

    return () => {
      // Cleanup
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [soundUrl, volume]);

  const play = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Rewind to the start
      audioRef.current.play().catch(error => console.error("Audio play failed:", error));
    }
  }, []);

  return play;
};
