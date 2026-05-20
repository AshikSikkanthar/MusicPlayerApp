import type {Track} from '../types';

export const DEMO_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Midnight Drive',
    artist: 'Neon Waves',
    album: 'City Lights',
    duration: 214,
    artwork: 'https://picsum.photos/seed/track1/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: '2',
    title: 'Golden Hour',
    artist: 'Solar Echo',
    album: 'Sunset Sessions',
    duration: 198,
    artwork: 'https://picsum.photos/seed/track2/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: '3',
    title: 'Ocean Breeze',
    artist: 'Coastal Mind',
    album: 'Waves',
    duration: 245,
    artwork: 'https://picsum.photos/seed/track3/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
  {
    id: '4',
    title: 'Electric Pulse',
    artist: 'Voltage',
    album: 'Synth City',
    duration: 187,
    artwork: 'https://picsum.photos/seed/track4/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  },
  {
    id: '5',
    title: 'Quiet Storm',
    artist: 'Rain Theory',
    album: 'After Dark',
    duration: 223,
    artwork: 'https://picsum.photos/seed/track5/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  },
  {
    id: '6',
    title: 'Rising Sun',
    artist: 'Dawn Collective',
    album: 'Morning',
    duration: 201,
    artwork: 'https://picsum.photos/seed/track6/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  },
];

export const FEATURED_PLAYLISTS = [
  {id: 'p1', name: 'Top Picks', trackCount: 6, color: '#7C5CFF'},
  {id: 'p2', name: 'Chill Vibes', trackCount: 4, color: '#FF6B9D'},
  {id: 'p3', name: 'Focus Flow', trackCount: 5, color: '#4ADE80'},
];
