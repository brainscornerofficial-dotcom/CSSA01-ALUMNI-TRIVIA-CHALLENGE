import { useRef, useEffect, useCallback } from 'react';

type Track = 'gameplay' | 'score';

/**
 * A custom hook to manage background music for the game.
 * It handles playing, stopping, and switching between different audio tracks.
 * @param gameplayMusicUrl - The URL or base64 data for the gameplay music.
 * @param scoreMusicUrl - The URL or base64 data for the score screen music.
 * @param volume - The volume for the music (0 to 1).
 * @returns An object with `playMusic` and `stopMusic` functions.
 */
export const useBackgroundMusic = (gameplayMusicUrl: string, scoreMusicUrl: string, volume: number = 0.3) => {
    const gameplayAudioRef = useRef<HTMLAudioElement | null>(null);
    const scoreAudioRef = useRef<HTMLAudioElement | null>(null);
    const currentTrackRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        const gameplayAudio = new Audio(gameplayMusicUrl);
        gameplayAudio.volume = volume;
        gameplayAudio.loop = true;
        gameplayAudioRef.current = gameplayAudio;
        gameplayAudio.load();

        const scoreAudio = new Audio(scoreMusicUrl);
        scoreAudio.volume = volume;
        scoreAudio.loop = false; // Score music should not loop
        scoreAudioRef.current = scoreAudio;
        scoreAudio.load();

        return () => {
            gameplayAudio?.pause();
            scoreAudio?.pause();
        };
    }, [gameplayMusicUrl, scoreMusicUrl, volume]);

    const stopAllMusic = useCallback(() => {
        if (currentTrackRef.current) {
            currentTrackRef.current.pause();
            currentTrackRef.current = null;
        }
    }, []);

    const playMusic = useCallback((track: Track) => {
        if (currentTrackRef.current) {
            currentTrackRef.current.pause();
        }

        const audioToPlay = track === 'gameplay' ? gameplayAudioRef.current : scoreAudioRef.current;
        
        if (audioToPlay) {
            audioToPlay.currentTime = 0;
            audioToPlay.play().catch(e => console.error("Background music play failed. User interaction might be required.", e));
            currentTrackRef.current = audioToPlay;
        }
    }, []);

    return { playMusic, stopMusic: stopAllMusic };
};