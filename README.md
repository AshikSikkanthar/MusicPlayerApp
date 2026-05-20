# Music Player App

React Native **CLI** + **TypeScript** music player — interview-ready project (~3 years experience).

## Tech Stack

- React Native 0.85 (CLI, not Expo)
- TypeScript
- React Navigation (Stack + Bottom Tabs)
- react-native-track-player (background audio, lock-screen controls)
- Context API for global player state

## Project Structure

```
MusicPlayerApp/
├── android/                 # Native Android (CLI)
├── ios/                     # Native iOS (CLI)
├── src/
│   ├── components/
│   │   ├── common/          # AppHeader, LoadingSpinner, EmptyState
│   │   ├── layout/          # ScreenWrapper
│   │   ├── player/          # MiniPlayer, PlayerControls, ProgressBar, AlbumArt
│   │   └── track/           # TrackCard, TrackList, TrackListItem
│   ├── constants/           # theme, demo tracks
│   ├── context/             # PlayerProvider
│   ├── hooks/               # usePlayer
│   ├── navigation/          # RootNavigator
│   ├── screens/             # Home, Library, Search, NowPlaying
│   ├── services/            # trackPlayerService, playbackService
│   ├── types/               # Track, navigation types
│   └── utils/               # formatTime
├── App.tsx
├── index.js
└── package.json
```

## Features

- Play / pause / next / previous
- Seekable progress bar
- Repeat modes (off / queue / track)
- Mini player + full Now Playing screen
- Search by title, artist, album
- Library with track list
- Demo playlist & streaming tracks (internet required)

## Prerequisites

- Node.js >= 22
- JDK 17+
- Android Studio (SDK + emulator) for Android
- Xcode + CocoaPods for iOS (macOS only)

## Setup & Run

```bash
cd MusicPlayerApp
npm install

# Android
npx react-native run-android

# iOS (macOS)
cd ios && pod install && cd ..
npx react-native run-ios
```

Metro (separate terminal):

```bash
npm start
```

## Git Push (GitHub)

```bash
cd MusicPlayerApp
git add .
git commit -m "feat: music player app with RN CLI and TypeScript"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/MusicPlayerApp.git
git branch -M main
git push -u origin main
```

## Interview Talking Points

1. **Separation of concerns** — UI components vs screens vs services vs context
2. **TypeScript** — typed navigation params, Track model
3. **Native audio** — Track Player with foreground service (Android)
4. **State management** — Context + hooks wrapping Track Player APIs
5. **Navigation** — Tab + Stack, modal Now Playing

## License

MIT — demo project for portfolio/interview use.
