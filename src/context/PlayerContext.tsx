import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import TrackPlayer, {State, usePlaybackState, useProgress} from 'react-native-track-player';
import {DEMO_TRACKS} from '../constants/tracks';
import {
  loadQueue,
  setRepeatMode,
  setupTrackPlayer,
} from '../services/trackPlayerService';
import type {RepeatMode, Track} from '../types';

interface PlayerContextValue {
  tracks: Track[];
  currentTrack: Track | null;
  isPlaying: boolean;
  isReady: boolean;
  position: number;
  duration: number;
  repeatMode: RepeatMode;
  playTrack: (track: Track, queue?: Track[]) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  skipToNext: () => Promise<void>;
  skipToPrevious: () => Promise<void>;
  seekTo: (position: number) => Promise<void>;
  cycleRepeatMode: () => Promise<void>;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({children}: {children: React.ReactNode}) {
  const playbackState = usePlaybackState();
  const {position, duration} = useProgress(500);
  const [tracks] = useState<Track[]>(DEMO_TRACKS);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [repeatMode, setRepeatModeState] = useState<RepeatMode>('off');

  const isPlaying =
    playbackState.state === State.Playing ||
    playbackState.state === State.Buffering;

  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        await setupTrackPlayer();
        if (mounted) {
          setIsReady(true);
        }
      } catch (error) {
        console.error('TrackPlayer setup failed:', error);
      }
    }

    init();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    async function syncCurrentTrack() {
      const active = await TrackPlayer.getActiveTrack();
      if (active?.id) {
        const match = tracks.find(t => t.id === active.id);
        if (match) {
          setCurrentTrack(match);
        }
      }
    }
    syncCurrentTrack();
  }, [tracks, playbackState.state]);

  const playTrack = useCallback(
    async (track: Track, queue?: Track[]) => {
      const playQueue = queue ?? tracks;
      const index = playQueue.findIndex(t => t.id === track.id);
      await loadQueue(playQueue, Math.max(0, index));
      await TrackPlayer.play();
      setCurrentTrack(track);
    },
    [tracks],
  );

  const togglePlayPause = useCallback(async () => {
    if (isPlaying) {
      await TrackPlayer.pause();
    } else {
      if (!currentTrack) {
        await playTrack(tracks[0]);
        return;
      }
      await TrackPlayer.play();
    }
  }, [currentTrack, isPlaying, playTrack, tracks]);

  const skipToNext = useCallback(async () => {
    await TrackPlayer.skipToNext();
    const active = await TrackPlayer.getActiveTrack();
    if (active?.id) {
      const match = tracks.find(t => t.id === active.id);
      if (match) {
        setCurrentTrack(match);
      }
    }
  }, [tracks]);

  const skipToPrevious = useCallback(async () => {
    if (position > 3) {
      await TrackPlayer.seekTo(0);
      return;
    }
    await TrackPlayer.skipToPrevious();
    const active = await TrackPlayer.getActiveTrack();
    if (active?.id) {
      const match = tracks.find(t => t.id === active.id);
      if (match) {
        setCurrentTrack(match);
      }
    }
  }, [position, tracks]);

  const seekTo = useCallback(async (pos: number) => {
    await TrackPlayer.seekTo(pos);
  }, []);

  const cycleRepeatMode = useCallback(async () => {
    const order: RepeatMode[] = ['off', 'queue', 'track'];
    const next = order[(order.indexOf(repeatMode) + 1) % order.length];
    setRepeatModeState(next);
    await setRepeatMode(next);
  }, [repeatMode]);

  const value = useMemo<PlayerContextValue>(
    () => ({
      tracks,
      currentTrack,
      isPlaying,
      isReady,
      position,
      duration: duration || currentTrack?.duration || 0,
      repeatMode,
      playTrack,
      togglePlayPause,
      skipToNext,
      skipToPrevious,
      seekTo,
      cycleRepeatMode,
    }),
    [
      tracks,
      currentTrack,
      isPlaying,
      isReady,
      position,
      duration,
      repeatMode,
      playTrack,
      togglePlayPause,
      skipToNext,
      skipToPrevious,
      seekTo,
      cycleRepeatMode,
    ],
  );

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }
  return ctx;
}
