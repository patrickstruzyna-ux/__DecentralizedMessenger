# Projektanforderungen
- Plattform: React Native (Android/iOS), TypeScript
- Dezentral: Ethereum-Smart-Contract (Hardhat), ethers v6
- Nachrichten: Ende-zu-Ende-verschlüsselte Inhalte werden On-Chain referenziert/gespeichert (derzeit: `encryptedContent` als String)
- Wallet/Signatur: BrowserProvider/Metamask/WalletConnect für Authentifizierung und Transaktionen
- State-Management: Redux Toolkit + react-redux
- Benachrichtigungen: NotificationService (lokal), MessageQueue für Zustelllogik
- Profile: Lokales Profil mit Avatar, Username, Bio
- Tests: Jest + React Testing Library (RN), Hardhat für Solidity-Tests
- CI-Checks lokal: lint (eslint), test, typecheck (tsc); Node >=18

# Beschreibung/Funktionalität
- Smart Contract `contracts/Messenger.sol`
  - Senden/Empfangen von Nachrichten: `sendMessage`, `getSentMessages`, `getReceivedMessages`
  - Lesestatus: `markMessageAsRead`
  - Events: `MessageSent`, `MessageRead`
- Web3 Layer `src/services/Web3Provider.ts`
  - Initialisiert `ethers.BrowserProvider`, verbindet Signer und Contract (ABI/Adresse aus `src/config/contracts.ts`)
  - `getContract`, `getAccount`
- Messaging-Service `src/services/MessengerService.ts`
  - `sendMessage(recipient, content)` ruft Contract-Methoden auf und wartet auf Bestätigung
  - `getReceivedMessages`, `getSentMessages` mit Formatierung des Rückgabetyps
- Verschlüsselung `src/services/EncryptionService.ts` (und Mock)
  - Crypto via `react-native-quick-crypto`/`react-native-get-random-values` und `crypto-js`
- Benachrichtigung/Queue
  - `NotificationService.ts` inkl. Test, `MessageQueue.ts` für Zwischenspeicherung/Retry (Local-first)
- UI
  - `App.tsx` Einstieg
  - `components/ProfileManager` für Benutzerprofil inkl. Bildauswahl (image-picker)
  - `components/ContactManager` rudimentäre Kontaktverwaltung
- State
  - Redux Store/Slices (`profileSlice`) inkl. TestStore
- Skripte/Tooling
  - Hardhat Skripte: `scripts/deploy.ts`, `scripts/test-messenger.ts`
  - Jest Setup-Dateien, RN Metro, Patches für RN-Krypto

# Status/Todos
- Smart Contract: Grundfunktionen vorhanden; Gas/Storage nicht optimiert; Off-Chain Verschlüsselung erwartet
- Web3 Integration: ethers v6 BrowserProvider genutzt; RN-spezifische Wallet-Anbindung (WalletConnect/Metamask mobil) noch auszubauen
- Verschlüsselung: Service vorhanden, aber End-to-End Fluss (Schlüsselverwaltung, Schlüsselaustausch) unklar/offen
- Nachrichtenfluss: MessengerService nutzt `encryptedContent` direkt; echte Verschlüsselung/Entschlüsselung im Flow fehlt
- Benachrichtigungen: Basis-Test vorhanden; Push/Background auf iOS/Android nicht integriert
- UI: Profilverwaltung vorhanden; Messaging UI fehlt (Eingang/Ausgang, Thread-Ansicht, Composer)
- Tests: Vorhanden für Teile (ProfileManager, NotificationService, App); Contract-Tests in `test/Messenger.test.ts`; E2E/Integrationstests fehlen
- Konfiguration: `.env` Beispiel vorhanden; Contract-Adresse/ABI über `src/config/contracts.ts`; Umgebung (Sepolia/Mainnet) Skripte existieren
- Patches: Quick-crypto/get-random-values Patches vorhanden; Plattform-Build stabilität ungetestet

# Was noch zu tun ist
- Messaging UI bauen: Inbox/Sent, Chat-Thread, Composer, Lesestatus-Anzeige, Pull-to-refresh
- Verschlüsselung End-to-End: Asymmetrische Schlüsselpaare, Schlüsselaustausch (X3DH/Double Ratchet oder vereinfachtes Modell), sichere Speicherung (Keystore/Keychain)
- Kontaktverwaltung erweitern: Adressbuch, Verifizierung (Signaturen), ENS-Unterstützung
- Wallet-Anbindung RN: WalletConnect v2 Fluss, Deep Links, Session Management, Reconnect
- Off-Chain Storage-Option: IPFS/Arweave/Off-chain DB für verschlüsselte Payloads; On-Chain nur Pointer/Hashes
- Smart-Contract Optimierung: Events mit Content-Hash, Pagination, Access-Control, Reorg-sichere Indizierung
- Notification/PUSH: Firebase APNS/FCM Integration, Background Handler, deduplizierung
- Error-Handling/Retry: MessageQueue robust machen (Backoff, Persistenz)
- Sicherheit: Audits, Threat-Model, Secret-Handling, Replay/Metadata-Leaks minimieren
- DevEx: Type-Safety für Contract-Types (typechain), Storybook RN, Detox E2E
- CI: Lint/Typecheck/Test Pipelines, Coverage Gates, Release Builds

# Fortschritt in Prozent
- Gesamt: 45
- Smart Contracts: 70
- Web3/Provider: 60
- Verschlüsselung: 30
- UI/UX: 25
- Benachrichtigungen: 20
- Tests/Quality: 40
- Deployment/Netzwerke: 50