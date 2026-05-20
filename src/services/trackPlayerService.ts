import TrackPlayer, {
  AppKilledPlaybackBehavior,
  Capability,
  RepeatMode,
} from 'react-native-track-player';
import type {Track} from '../types';

let playerReady = false;

export async function setupTrackPlayer(): Promise<void> {
  if (playerReady) {
    return;
  }

  await TrackPlayer.setupPlayer({
    maxCacheSize: 1024 * 5,
  });

  await TrackPlayer.updateOptions({
    android: {
      appKilledPlaybackBehavior:
        AppKilledPlaybackBehavior.StopPlaybackAndRemoveNotification,
    },
    capabilities: [
      Capability.Play,
      Capability.Pause,
      Capability.SkipToNext,
      Capability.SkipToPrevious,
      Capability.SeekTo,
      Capability.Stop,
    ],
    compactCapabilities: [
      Capability.Play,
      Capability.Pause,
      Capability.SkipToNext,
    ],
    progressUpdateEventInterval: 1,
  });

  playerReady = true;
}

export function mapTrackToPlayer(track: Track) {
  return {
    id: track.id,
    url: track.url,
    title: track.title,
    artist: track.artist,
    album: track.album,
    artwork: track.artwork,
    duration: track.duration,
  };
}

export async function loadQueue(tracks: Track[], startIndex = 0): Promise<void> {
  await TrackPlayer.reset();
  await TrackPlayer.add(tracks.map(mapTrackToPlayer));
  if (startIndex > 0) {
    await TrackPlayer.skip(startIndex);
  }
}

export async function setRepeatMode(mode: 'off' | 'track' | 'queue'): Promise<void> {
  const map = {
    off: RepeatMode.Off,
    track: RepeatMode.Track,
    queue: RepeatMode.Queue,
  };
  await TrackPlayer.setRepeatMode(map[mode]);
}
