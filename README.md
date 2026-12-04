# Wizard Chess — Arcane Warfare

A Persian-first 3D fantasy chess game with a separate Hero Arena mode.

## Features
- 3D chess board powered by Three.js.
- Standard chess rules powered by chess.js.
- WebGPU renderer with WebGL fallback.
- Four arenas, sound effects, music controls, AI difficulty levels and save/load.
- Hero Arena progression with coins, purchasable units and custom movement rules.
- Mobile-friendly layout.
- Clean start screen with a custom chess-pawn emblem.
- Compact slide-out menu for secondary controls and game modes.
- Stable WebGL startup path for Android WebView and desktop browsers.
- Custom Android launcher icon generated from the chess-pawn artwork.
- Separate in-game navigation for Classic Chess and Hero Arena.
- No Google Fonts or other remote font request; the interface uses local system font fallbacks.
- Offline-first design: the Android package contains the game and its bundled runtime libraries.
- Optional online multiplayer is planned separately; the Online button is currently an honest development placeholder and does not claim to connect yet.

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Create a production web build:

```bash
npm run build
```

## Android APK
The GitHub Actions workflow **Build Android APK** runs on pushes to `main` and can also be started manually from the Actions tab. It bundles Three.js and chess.js locally into the Vite build, wraps the app with Capacitor, and uploads a debug APK as the artifact `wizard-chess-debug-apk`.

To download it: open **Actions → Build Android APK → latest successful run → Artifacts**.

The generated APK is a debug build, not a Play Store-signed release. Classic Chess and Hero Arena are designed to run from the installed package without an internet connection. Online matches will require a separately deployed WebSocket service; see [ONLINE_ARCHITECTURE.md](ONLINE_ARCHITECTURE.md).

## Open-source inspirations
Potential upstream projects are evaluated separately before code is reused. Keep their licenses and attribution with any adopted code. No third-party game source has been copied into this repository at this stage.
