# Online multiplayer architecture

## Product rule
The game must remain playable offline. Online multiplayer is an optional service and must never be required to launch the app, play against the local AI, or load locally saved progress.

## Modes
- Classic chess: standard chess.js rules, local 3D rendering, local AI, local save.
- Hero Arena: separate RPG rules and local progression/save.
- Online classic: two remote players, room code, color assignment, clocks, reconnect and server-authoritative legal moves.
- Online Hero Arena: a later phase; do not enable until hero state, abilities and turn resolution are validated by the server.

## Suggested first online release
- A small Node.js service using WebSocket (for example, ws) hosted separately from GitHub Pages.
- Room lifecycle: create room -> short join code -> join room -> ready -> game start -> move events -> result.
- The server owns the authoritative chess position and validates every move using chess.js. Clients send move intents, not trusted FEN snapshots.
- Reconnect uses a player token and the server's current FEN, move history, clock state and sequence number.
- Use HTTPS/WSS, rate limits, room expiry, heartbeat/ping and input validation.
- Do not require accounts in the first version; room codes and ephemeral player tokens are sufficient for private friend matches.
- No chat or public matchmaking in the first release.

## Client boundary
Keep all online code in a separate module (for example `src/online/`) and load/connect only after the player selects Online. The local game modules must not import or depend on the network client. If the server is unreachable, show a clear message and return to offline play.

## Deployment
The Android APK bundles the web game and its libraries, so classic and Hero Arena can work without a network connection. The online service is a separate deployment and is contacted only for online matches. GitHub Actions builds the APK; it does not host a WebSocket server.

## Implementation phases
1. Keep the offline game self-contained and make all fonts/assets local.
2. Build and test a standalone WebSocket room server.
3. Add online classic room creation/joining and server-side move validation.
4. Test disconnect/reconnect, illegal moves, clocks and simultaneous messages.
5. Consider online Hero Arena only after its special rules are fully specified and validated.
