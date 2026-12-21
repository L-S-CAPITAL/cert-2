<div align="center">

```
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║   ███████╗██╗     ███████╗ ██████╗████████╗██████╗  ██████╗      ║
║   ██╔════╝██║     ██╔════╝██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗     ║
║   █████╗  ██║     █████╗  ██║        ██║   ██████╔╝██║   ██║     ║
║   ██╔══╝  ██║     ██╔══╝  ██║        ██║   ██╔══██╗██║   ██║     ║
║   ███████╗███████╗███████╗╚██████╗   ██║   ██║  ██║╚██████╔╝     ║
║   ╚══════╝╚══════╝╚══════╝ ╚═════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝      ║
║                                                                  ║
║              T E C H     T E R M I N A L                         ║
║                                                                  ║
║        Certificate II in Electrotechnology Prep Terminal         ║
║                       for you, by CRUCIBLE                       ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

# ElectroTech Terminal

**A Bloomberg-style desktop learning terminal for UEE22020.**

Core units. Electives. Topic quizzes. Foundational trade mathematics.  
Algebra, geometry, and blueprint literacy. A local study timer.  
Progress never leaves this machine.

[![CI](https://github.com/L-S-CAPITAL/cert-2/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/L-S-CAPITAL/cert-2/actions/workflows/ci.yml)
[![Electron](https://img.shields.io/badge/Electron-44-47848F?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Privacy](https://img.shields.io/badge/data-localStorage%20only-111111?style=flat-square)](#privacy--progress)

<br />

[**Download**](#download-and-install) ·
[Quick start](#quick-start) ·
[What it is](#what-it-is) ·
[Curriculum](#curriculum) ·
[Terminal map](#terminal-map) ·
[Shortcuts](#keyboard) ·
[Architecture](#architecture) ·
[Build](#package-a-desktop-build)

</div>

---

## Download and install

**You do not need a terminal, Node or any developer tools.** Download one file, double-click it, then open ElectroTech Terminal from your Start menu or desktop like any other app.

**[⬇ Go to the latest download page](https://github.com/L-S-CAPITAL/cert-2/releases/latest)**, scroll to **Assets**, and pick the file for your computer:

| Your computer | Download this file | Then |
|---|---|---|
| **Windows 10 / 11** | `ElectroTech-Terminal-Setup-….exe` | Double-click it. It installs in a few seconds (no administrator password needed), adds **ElectroTech Terminal** to your Start menu and puts a shortcut on your desktop, then opens the app. |
| **Mac with Apple silicon** (M1, M2, M3, M4) | `ElectroTech-Terminal-…-mac-arm64.dmg` | Double-click it, then drag **ElectroTech Terminal** onto the **Applications** folder. Open it from Applications or Launchpad. |
| **Mac with an Intel chip** | `ElectroTech-Terminal-…-mac-x64.dmg` | Same as above. Not sure which Mac you have? Apple menu > **About This Mac**: the **Chip** line says "Apple M…" (use arm64) or "Intel" (use x64). |
| **Linux** | `ElectroTech-Terminal-…-linux-x86_64.AppImage` | Right-click the file > **Properties** > **Permissions** > tick **Allow executing file as a program**, then double-click it. (On some newer Ubuntu versions an AppImage needs the `libfuse2` package first.) |

Ignore the other files in the list (`SHA256SUMS.txt` is only for checking a download wasn't corrupted).

Your study progress stays on your computer. Uninstalling the app does not delete it, and updating is just installing the newer file over the old one.

### "Windows protected your PC" (Windows SmartScreen)

The first time you run the installer, Windows may show a blue box titled **Windows protected your PC**. That is normal for an app that has no paid code-signing certificate; it does not mean the file is infected. To continue:

1. Click **More info** (the small text link in the box).
2. Click **Run anyway**.

You only need to do this once per downloaded installer.

### "Cannot be opened because the developer cannot be verified" (macOS)

The app is not signed with an Apple developer certificate, so macOS asks you to confirm it the first time:

- **macOS 14 Sonoma and earlier:** in **Applications**, hold **Control** and click (or right-click) **ElectroTech Terminal**, choose **Open**, then click **Open** again.
- **macOS 15 Sequoia and later:** double-click the app once and close the warning. Then open **System Settings > Privacy & Security**, scroll down to the message about *ElectroTech Terminal*, click **Open Anyway**, and enter your password.

After that it opens normally every time.

Running from source instead? See [Quick start](#quick-start).

---

## What it is

ElectroTech Terminal is a **keyboard-first, offline desktop app** that treats Certificate II study the way a trading floor treats a market: one dark screen, dense information, instant navigation, and a running clock.

It is an independent **study companion** by CRUCIBLE: not a registered training organisation, not affiliated with any training provider, and not a substitute for your provider's assessment, workplace evidence, or a White Card issued by an approved provider. Content is written against the **UEE22020 Certificate II in Electrotechnology (Career Start)** packaging — eight core units plus a selected elective set — and four extra “strand” panels that drill the mathematics, notation, geometry, and drawing literacy the trade actually uses on day one.

| Designed for | Not designed for |
|---|---|
| Apprentices and career-start students who want a single pane of glass | Official competency assessment or RPL evidence |
| Rapid revision of WHS, circuits, components, and drawings | Live-work instruction or licence practice |
| Timed drills and topic quizzes with local progress | Cloud LMS, accounts, or multi-device sync |
| Quiet, private study on a laptop | Collecting personal data |

The app's heading reads **"Certificate II in Electrotechnology Prep Terminal for you, by CRUCIBLE"**, with the CRUCIBLE hexagon on each side. The qualification it is written against is UEE22020 on training.gov.au:

https://training.gov.au/Training/Details/UEE22020

---

## Why a terminal

Most study apps look like a brochure. This one looks like a **workstation**.

- Dark phosphor palette, monospaced labels, amber highlights, status bar at the foot of the screen.
- Eight numbered panels, same muscle memory as a Bloomberg function key row.
- A **TIMER** rail so study time is attributed to a unit, not guessed later. While idle it folds into a slim bar; it opens when you ask or whenever the timer runs.
- Dark phosphor by default, with a **light "paper" theme** (`t` or the header toggle) for daylight and printing-style reading.
- Quizzes that actually close the loop: **100% on a topic quiz marks that topic complete**.
- Instant feedback on every answer: ✓ / ✗ with the right answer and a one-line reason, then **Review mistakes** to re-ask only the questions you got wrong.
- Prerequisite gates so you cannot skip past `UEECD0007` into units that depend on it.
- Export / import / reset of progress as a single JSON file — useful when a machine is wiped or a trainer wants a snapshot.

If you already live in a workshop, a switchroom, or a code editor, the UI should feel like a tool, not a course portal.

---

## Feature set

### Course spine

- **8 core units** (270 weighting points) with topics, key points, and quizzes.
- **4 electives** (140 weighting points): preparatory energy sector work, fabricating/assembling utilities components, fixing and securing equipment, and instructing others on apparatus. UEECD0008, UEECD0019 and UEECD0035 have quizzes and flashcards written from the official unit text (see below).
- Prerequisite unlocking via unit codes (`src/data/prerequisites.ts`).
- Course overview with pathways, the core skillset, and the Wired for Demand notes.
- **PROGRESS** (its own sidebar section, directly under Course Overview) holds export / import / reset, the unit table, and the core units / elective points bars.

### Strand panels (beyond the packaged units)

| Panel | What you work |
|---|---|
| **Foundational Trade Mathematics** | Fractions & decimals, mixed-number arithmetic, BODMAS, trade percentages, timed speed drill, flashcards |
| **Scientific Notation, Prefixes & Algebra** | SI prefixes, scientific notation, Ohm’s law rearrangements, algebraic substitution |
| **Geometry, Physics & Hand Tools** | Pythagoras, SOH CAH TOA, trade physics analogies, common hand tools |
| **Technical Documents & Blueprints** | Schematics vs wiring diagrams, residential plans, single-line diagrams, schedules |

Modules mix **tutorials**, **worked examples**, **reference tables**, **flashcards**, and **timed drills**. Drill pass rules live on the module (default speed drill: 10 minutes, mixed paper, ≥70% of answered with a minimum answered count).

### Study operations

- Select a unit (core, elective, or strand) and press **`s`** to start or stop the timer.
- Session log records unit, optional topic, duration, and ISO timestamp.
- Logs are capped (`MAX_SESSION_LOGS` in the persist layer) so `localStorage` cannot grow without bound.
- Active session is stopped on window unload so a crashed close still writes time.

### Safety of the runtime

Packaged Electron is locked down on purpose:

- `contextIsolation: true`
- `nodeIntegration: false`
- `sandbox: true`
- Strict **Content-Security-Policy**: the production build ships it as a `<meta http-equiv>` tag in `dist/index.html` (injected by `vite.config.mts`), because response-header CSP does not apply to the packaged app's `file://` load; `npm run dev` gets a looser header CSP that allows Vite's inline scripts and HMR websocket
- Navigation, redirects and `window.open` denied except the local dist tree (and, in unpackaged dev only, the exact Vite dev-server origin)
- Every browser permission request / check is denied (the app needs none)
- Preload exposes a **read-only** `window.electrotech` bridge (`platform` + version strings) — no file system, no Node
- Single-instance lock so a second launch focuses the existing window

---

## Curriculum

The unit list matches one UEE22020 enrolment: the 8 core units plus 4 chosen electives. Points are the official weighting points from [training.gov.au](https://training.gov.au/Training/Details/UEE22020): **270 core + 140 elective = 410**. The electives take 20 points from Group A and 120 from Group B, which meets the packaging rules (Group A at most 60, Group B at least 80).

### Core — 8 units

| Code | Unit | Pts | Gate |
|---|---|---|---|
| `CPCCWHS1001` | Prepare to work safely in the construction industry | 10 | — |
| `UEECD0007` | Apply work health and safety regulations, codes and practices in the workplace | 20 | — |
| `UEECD0009` | Carry out routine work activities in an energy sector environment | 40 | `UEECD0007` |
| `UEECD0021` | Identify and select components, accessories and materials for energy sector work activities | 20 | `UEECD0007`, `UEECD0009` |
| `UEECD0038` | Provide solutions and report on routine electrotechnology problems | 60 | see unit record |
| `UEECD0046` | Solve problems in single path circuits | 40 | see unit record |
| `UEECD0052` | Use routine equipment/plant/technologies in an energy sector environment | 40 | see unit record |
| `UEERE0021` | Provide basic sustainable energy solutions for energy reduction in residential premises | 40 | see unit record |

Typical topic coverage inside the cores includes WHS legislation and the PCBU duty, PPE and the hierarchy of controls, LOTO and test-for-dead, electrical risk and first response, energy-sector documentation and toolbox talks, component ratings and AS/NZS 3008 cable selection, protective devices, single-path circuit theory, and basic sustainable-energy measures.

### Electives — 4 units

| Code | Unit | Group | Pts | Gate |
|---|---|---|---|---|
| `UEECD0008` | Carry out preparatory energy sector work activities | B | 60 | `UEECD0007` |
| `UEECD0019` | Fabricate, assemble and dismantle utilities industry components | B | 40 | `UEECD0007` |
| `UEECD0020` | Fix and secure electrotechnology equipment | B | 20 | `UEECD0007` |
| `UEECD0035` | Provide basic instruction in the use of electrotechnology apparatus | A | 20 | — |

UEECD0008, UEECD0019 and UEECD0035 have one topic per official element, with a short summary of its performance criteria. Each topic has a 4-question quiz, and each unit has a flashcard deck (Units tab → expand the unit → **Show flashcards**). All questions and cards are original wording, written only from the official unit pages on training.gov.au (elements, performance criteria, range of conditions, performance and knowledge evidence, assessment conditions). No textbook content is used. The source URL is shown on each unit and kept in `src/data/electiveStudy.ts`. Longer study notes are still to be written.

| Unit | Quiz questions | Flashcards | Source |
|---|---|---|---|
| `UEECD0008` | 12 (3 topics × 4) | 9 | https://training.gov.au/Training/Details/UEECD0008 |
| `UEECD0019` | 12 (3 topics × 4) | 12 | https://training.gov.au/Training/Details/UEECD0019 |
| `UEECD0035` | 8 (2 topics × 4) | 10 | https://training.gov.au/Training/Details/UEECD0035 |

### Quiz feedback and review

- After you pick an answer the options lock and show **✓** on the correct answer and **✗** on yours (with screen-reader labels), so the result never depends on colour alone. A feedback line is announced through a polite live region, and focus moves to **Next**, so `Enter` continues.
- If you were wrong, the feedback names the correct letter and answer. Where the question has an `explanation`, a one-line reason follows. Unit quiz questions have explanations (the elective ones cite the performance criterion or evidence they come from). Two questions (the heating/cooling energy share and the hot-water temperature) are left without one because their figures could not be backed up; they show the answer only. The strand module quizzes (MATH / ALG / GEO / DWG) do not have explanations yet and show the answer only.
- **Review mistakes (N)** starts a round of just the missed questions. Review rounds are practice: they are **not saved** to quiz history and do not complete the topic. Only a full run counts, and a perfect full run still marks the topic complete. **Retry** / **Retake full quiz** starts a normal full round.

Earlier versions shipped UEECD0044, UEECD0051 and UEECO0002 as electives. They are not part of this enrolment (and UEECD0044/UEECD0051 are not UEE22020 electives), so they were taken out of the unit list. Their notes and quizzes are kept in `src/data/archivedElectives.ts`. Saved progress for them stays in your progress file and exports, but it no longer counts toward any figure; old session logs still show their names.

### Pathways & skills (as shown in Course Overview)

Eight entry pathways, from residential/commercial/industrial electrical through electronics, data and AV, security, renewable energy, refrigeration/HVAC, instrumentation, and electrical supply. Under them, the core skillset: electrical safety and WHS, tools and test instruments, basic DC/AC circuits, cable termination, reading drawings, and workplace communication.

Directly under that card, **Wired for Demand** covers where electrician demand is strongest, state hotspots over 5, 10 and 20 years, and progression routes after Cert II (Cert III apprenticeship through dual trade, contracting and engineering). The old five-year job-openings figure is not shown.

---

## Terminal map

Nine sections in a left sidebar, grouped into **Study** and **Records**. Keys `1`–`8` and `9` jump straight to a section. The TIMER pane sits on the right: while the timer is idle it is a slim **Show timer** bar (a button with `aria-expanded`), so the main panel gets the room; it opens when you click it (and remembers that) and always stays open while a session is running. Below 1000 px wide the sidebar shrinks to its `[DASH]`-style labels.

```
┌──────────────────────────────── ElectroTech Terminal ────────────────────────────────┐
│  ⬡ Certificate II in Electrotechnology Prep Terminal for you, by CRUCIBLE ⬡          │
├──────────────────────┬───────────────────────────────────────┬───────────────────────┤
│ STUDY                │  MAIN PANEL                           │  TIMER                │
│ [DASH]  Dashboard  1 │  dashboard / units / strand /         │  select unit          │
│ [UNITS] Units      2 │  sessions / overview                  │  start / stop         │
│ [MATH]  Trade maths 5│                                       │  live elapsed         │
│ [ALG]   Notation   6 │                                       │  totals               │
│ [GEO]   Geometry   7 │                                       │                       │
│ [DWG]   Drawings   8 │                                       │                       │
│ RECORDS              │                                       │                       │
│ [LOG]   Session log 3│                                       │                       │
│ [INFO]  Overview   4 │                                       │                       │
│ [PROG]  PROGRESS   9 │                                       │                       │
├──────────────────────┴───────────────────────────────────────┴───────────────────────┤
│  STATUS BAR · points · units · clock                                                  │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

| Key | Panel | You use it to |
|---|---|---|
| `1` | **Dashboard** | **Continue studying** (jumps to the next unfinished topic), weekly study time, day streak, average quiz score, 14-day study chart, recent quiz results, units still to do (click a row to open it) |
| `2` | **Units** | Expand core and elective units, read topics, sit quizzes, mark complete |
| `3` | **Session Log** | Audit timed study against unit / topic |
| `4` | **Course Overview** | Description, pathways and skillset, Wired for Demand |
| `9` | **PROGRESS** | Unit table, core / elective points, **export / import / reset** |
| `5` | **Foundational Trade Mathematics** | Tutorials, flashcards, 10-minute speed drill |
| `6` | **Scientific Notation, Prefixes & Algebra** | Notation, SI prefixes, Ohm’s law, algebra |
| `7` | **Geometry, Physics & Hand Tools** | Right triangles, trig, physics analogy, tools |
| `8` | **Technical Documents & Blueprints** | Schematics, plans, SLDs, schedules |

Press **`?`** anywhere (outside a form field) for the in-app keyboard card. **`Esc`** closes dialogs.

### Themes

The header's **Light theme** toggle (or **`t`**) switches between the dark terminal look and a light "paper" theme with dark ink. On first run the app follows the system setting (`prefers-color-scheme`); once you pick a theme it is remembered in local storage (`electrotech-settings`, separate from study progress and not part of export / import / reset). Both themes are a set of CSS custom properties (`:root` and `[data-theme="light"]` in `src/styles/terminal.css`), and `src/styles/contrast.test.ts` checks every text colour against every panel background in both at WCAG AA 4.5:1, including the text drawn on top of progress-bar fills.

---

## Quick start

### Requirements

- **Node.js 22.12+** (required by `@electron/fuses` v2, used when packaging)
- **npm 9+**
- A desktop OS Electron can run on (Linux, macOS, Windows)

### Install and run

```bash
git clone https://github.com/L-S-CAPITAL/cert-2.git
cd cert-2
npm install

# Electron 42+ downloads its binary on first run (e.g. `npm run dev`).
# To fetch it ahead of time (or if install scripts are blocked by policy):
node node_modules/electron/install.js

npm test
npm run dev
```

`npm run dev` starts **Vite on `http://localhost:5173`** and **Electron** together via `concurrently`. Electron loads that URL through `VITE_DEV_SERVER_URL`, set with `cross-env` so the script also works in Windows cmd / PowerShell. Vite uses `strictPort`, so if 5173 is already taken it exits instead of moving to another port.

```bash
# Detached DevTools
ELECTRON_OPEN_DEVTOOLS=1 npm run dev

# Renderer only (browser, no Electron chrome)
npm run dev:renderer
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite + Electron, hot reload |
| `npm run dev:renderer` | Vite only |
| `npm test` | Vitest, single run |
| `npm run test:watch` | Vitest watch |
| `npm run build:renderer` | `tsc --noEmit` + Vite (`base: './'` for `file://`) |
| `npm run pack` | Unpacked app under `release/` |
| `npm run dist` | Platform installer (Linux: AppImage + deb; Windows: NSIS; macOS: education category) |
| `npm run preview` | Vite preview of the built renderer |

---

## Package a desktop build

```bash
npm run build:renderer   # typecheck + Vite with relative asset paths
npm run pack             # unpacked directory in release/
npm run dist             # installers for the OS you are on, in release/
```

Releases for other people are built by GitHub Actions, not on your own machine; see [Making a release](#making-a-release-maintainers).

The packaged app loads `dist/index.html` with `loadFile`. Production CSP is a `<meta http-equiv="Content-Security-Policy">` tag that Vite injects into `dist/index.html` at build time (header CSP does not reach `file://` pages): `default-src 'self'`, `script-src 'self'` and `style-src 'self'` with no inline code or eval, no remote connect, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`. `afterPack` runs `scripts/afterPack.js` (Electron fuses: RunAsNode, NODE_OPTIONS and inspect flags off; cookie encryption and OnlyLoadAppFromAsar on; **ASAR integrity validation on for Windows and macOS only**, where Electron supports it and electron-builder embeds the header hash; Linux has no ASAR integrity support; GrantFileProtocolExtraPrivileges stays on because the app loads from `file://`). Output directory: **`release/`**.

### App icon

The icon is an orange hexagon with a soft glow on a dark rounded square, recreated as vector art from the **LS CAPITAL / Crucible brand artwork** (brand orange `#C45E1C`, sampled from the artwork). The source is `build/icon.svg`; every raster size is generated from it with Electron's own renderer (no extra tools):

```bash
npx electron scripts/build-icons.cjs
# headless Linux: xvfb-run -a npx electron --no-sandbox scripts/build-icons.cjs
```

That writes `build/icon.png` (1024), `build/icons/16x16.png` … `1024x1024.png` (Linux), `build/icon.ico` (16–256, Windows), `build/icon.icns` (16–1024, macOS) and the runtime window icon `icon.png` (512). At 32 px and below the outline is drawn thicker so it stays visible. The generated files are committed; re-run the script after editing the SVG. `package.json` points `mac.icon`, `win.icon` and `linux.icon` at these files.

App identity from `package.json`:

| Field | Value |
|---|---|
| npm name | `electrotech-terminal` |
| product name | ElectroTech Terminal |
| appId | `com.electrotech.terminal` |
| version | `1.0.0` |

---

## Privacy & progress

ElectroTech Terminal works **fully offline** by default, or with an **optional free online account** (Firebase) to sync your progress across devices. There are no ads and no third-party analytics or telemetry.

### Online accounts & privacy

- **What is stored in the cloud:** only your email address, display name, study progress (completed topics, session logs, total study time, quiz attempts) and display settings (theme and timer layout), saved in Firestore under `users/{uid}`.
- **Offline-first sync:** progress is always saved locally first. On sign-in, local progress is merged into your cloud profile (completed topics take the union, sessions and quiz attempts deduplicate by id, settings use the latest timestamp) so nothing is lost.
- **How to delete your account:** open your name in the top-right header → **Delete my account**, type `DELETE`, and confirm. This permanently deletes your Firestore document (`users/{uid}`) and your Firebase Auth account.
- **Continuing offline:** click **Continue offline** on the first-launch screen to use the app with local storage only.

### Firebase setup (maintainers)

Online accounts use Firebase Authentication (Email/Password only, no OAuth popups) and Cloud Firestore on the **free Spark plan** (never enable billing).

1. Create a Firebase project on the Spark plan (e.g. `electrotech-terminal`) in the [Firebase Console](https://console.firebase.google.com/).
2. Register a **Web app** and copy its public `firebaseConfig` values into `.env.local` (see `.env.example`) or into `DEFAULT_FIREBASE_CONFIG` in `src/firebase/config.ts` (Firebase web config is public by design; never commit service-account keys).
3. In **Authentication → Sign-in method**, enable **Email/Password**.
4. In **Firestore Database**, create a database in production mode.
5. Deploy the owner-only security rules included in this repo (`firestore.rules`):
   ```bash
   npx -y firebase-tools@latest deploy --only firestore:rules --project <your-project-id>
   ```

| Fact | Detail |
|---|---|
| Storage | Browser `localStorage` on this machine |
| Shape | Versioned (currently v2) and validated / sanitised on read (`src/stores/persist.ts`); older saves are migrated |
| Contents | Topic completions, session logs (newest 200), accumulated seconds, quiz attempts (score / total, topic, time; newest 500) |
| Runtime-only | Active timer start stamp — not written until the session stops |
| Export | PROGRESS → **Export** → `electrotech-progress.json` |
| Import | Same panel; invalid JSON is rejected |
| Reset | Confirmed destructive wipe of completions, logs, time, and quiz history |

Treat the export file as study notes, not credentials. If you share a machine, export then reset.

---

## Keyboard

Shortcuts are ignored while focus is in an input, select, textarea, or contenteditable field, while a dialog (quiz or help) is open, while a timed drill is running, and whenever Ctrl / Cmd / Alt is held. **`Esc`** always closes dialogs.

| Key | Action |
|---|---|
| `1` | Dashboard |
| `2` | Core / elective units |
| `3` | Session log |
| `4` | Course overview |
| `9` | PROGRESS |
| `5` | Foundational Trade Mathematics |
| `6` | Scientific Notation, Prefixes & Algebra |
| `7` | Geometry, Physics & Hand Tools |
| `8` | Technical Documents & Blueprints |
| `s` | Start or stop the study timer (a unit must be selected) |
| `t` | Switch between the dark and light (paper) theme |
| `?` | Help |
| `Esc` | Close dialogs |
| `↑` / `↓` (or `←` / `→`) | Previous / next section (when the sidebar has focus; wraps) |
| `Home` / `End` | First / last section (when the sidebar has focus) |

Inside a quiz and on flashcards (these work while the quiz dialog is open):

| Key | Action |
|---|---|
| `1`–`4` | Pick answer A–D in a quiz (up to the number of options) |
| `Enter` | Next question / finish (focus moves to **Next** after you answer) |
| `Space` / `Enter` | Flip the flashcard (it is a button) |
| `←` / `→` | Previous / next flashcard while focus is in the deck |

---

## Architecture

Thin Electron shell. Fat, typed renderer. Content as data.

```
cert-2/
├── electron-main.js          # window, CSP, navigation guards, permissions, single-instance
├── electron-navigation.js    # navigation allow-list (tested in electron-navigation.test.js)
├── electron-window-state.js  # remembers window size / position (tested in electron-window-state.test.js)
├── electron-preload.js       # contextBridge → window.electrotech (read-only)
├── index.html
├── icon.png                  # 512px window icon (generated from build/icon.svg)
├── build/icon.svg            # app icon source (LS CAPITAL / Crucible brand mark)
├── build/icon.{png,ico,icns}, build/icons/  # generated icon sizes for electron-builder
├── scripts/build-icons.cjs   # renders build/icon.svg to every icon size
├── vite.config.mts           # React plugin, base: './', production CSP meta, test config
├── tsconfig.json
├── scripts/afterPack.js      # Electron fuses after pack
├── scripts/check-csp.mjs     # CI check: production CSP meta in dist/index.html
├── docs/superpowers/plans/   # hardening notes (seven-slice plan)
└── src/
    ├── main.tsx
    ├── App.tsx               # sidebar sections, shortcuts, timer rail
    ├── types.ts              # Unit, Topic, Progress, MathModule, …
    ├── styles/terminal.css   # phosphor terminal chrome
    ├── stores/
    │   ├── persist.ts        # load / save / migrate / sanitise / cap logs + quiz attempts
    │   └── progress.ts       # useSyncExternalStore store
    ├── data/
    │   ├── course.ts         # COURSE_INFO + CORE_UNITS + ALL_UNITS
    │   ├── electives.ts      # the 4 enrolled electives
    │   ├── electiveStudy.ts  # quizzes + flashcards for UEECD0008/0019/0035 (from training.gov.au text)
    │   ├── archivedElectives.ts  # removed electives, kept for old logs (not in ALL_UNITS)
    │   ├── quizzes.ts        # extra topic quizzes merged into units
    │   ├── prerequisites.ts
    │   ├── dashboard.ts      # streak, week vs week, unit grouping, "continue" target
    │   ├── qualification.ts  # official UEE22020 packaging rules + progress toward them
    │   ├── math.ts           # foundational modules + drill bank
    │   ├── algebra.ts
    │   ├── geometry.ts
    │   ├── blueprints.ts
    │   └── drill.ts          # paper builder, scoring, unlock helpers
    └── components/           # Dashboard, UnitPanel, quizzes, strands, chrome
```

### Data model (abridged)

```ts
type UnitKind = 'core' | 'elective';

interface Topic {
  id: string;
  title: string;
  content: string;
  keyPoints: string[];
  quizQuestions?: QuizQuestion[];   // QuizQuestion.explanation? = one-line reason shown after answering
}

interface Unit {
  id: string;
  code: string;
  name: string;
  description: string;
  prerequisites: string[];   // unit codes, not ids
  points: number;
  topics: Topic[];
  kind?: UnitKind;
}
```

Strand content uses `MathModule` (`tutorial` | `drill` | `flashcards` | `guide`) with worked examples, optional tables, flashcards, and drill banks.

### Progress store

`createProgressStore(storage)` is a tiny external store:

- `subscribe` / `getState` consumed by React through `useSyncExternalStore`
- Completions are `Record<unitId, Record<topicId, boolean>>`
- `startSession` / `startTopicSession` / `stopSession`
- `markTopicComplete` on a perfect quiz
- Headline figures (status bar POINTS / CORE UNITS / ELECTIVE PTS, the Dashboard qualification panel and the PROGRESS bars) all come from `qualificationProgress` and use official weighting points and whole units. Topic counts (`summarizeCompletion`, `src/data/completion.ts`) are shown only as study detail, and study strands are not counted
- Qualification progress on the Dashboard follows the official UEE22020 (release 2) packaging rules from [training.gov.au](https://training.gov.au/Training/Details/UEE22020), kept in `src/data/qualification.ts`: 8 core units (270 weighting points) plus 140 elective points, with at most 60 from Group A and at least 80 from Group B. Only electives on those lists count, using the official weighting points; a test checks every unit's `points` matches them. UEE22020 was superseded by the equivalent UEE22025 on 24 Nov 2025
- `exportProgress` / `importProgress` / `reset` with sanitisation

Tests live beside the modules they cover: `*.test.ts` under `src/data/` and `src/stores/`.

### Security posture (packaged)

| Control | Setting |
|---|---|
| Context isolation | on |
| Node in renderer | off |
| Sandbox | on |
| Preload surface | `platform`, `versions` only |
| CSP (prod) | `<meta>` tag in `dist/index.html`: `default-src 'self'`; no inline script/style; `connect-src` limited to `'self'` plus Firebase Auth & Firestore endpoints; no object |
| New windows | denied |
| Off-tree navigation / redirects | prevented |
| Browser permissions | all denied |
| Vite base | `./` so `file://` assets resolve |

---

## How to study with it

A practical loop that matches how the app is wired:

1. Open **Dashboard** (`1`). See what is incomplete, or press **Continue** to jump straight to the next unfinished topic.
2. In **Units** (`2`), expand a unit. Read the topic. Hit the key points.
3. Sit the quiz. After each answer you see whether it was right, the correct answer, and (for unit quizzes) a one-line reason. A full score completes the topic; anything less leaves it open. On the results screen, **Review mistakes** re-asks only the questions you missed.
4. Open the TIMER bar, select that unit and press **`s`**. Work. Press **`s`** again.
5. When the theory is soft, switch to **MATH** (`5`) and run the speed drill cold.
6. Before a drawings or circuits class, warm up on **ALG** / **GEO** / **DWG**.
7. Once a week, **Export** from PROGRESS so a disk failure is not a term of lost ticks.

Prerequisite units must be fully topic-complete before dependents unlock. That is intentional — it mirrors the packaging notes on units such as `UEECD0009` and `UEECD0021`.

---

## Accessibility

The hardening pass wired the chrome for keyboard and AT use:

- The sidebar is a `nav` landmark holding a vertical `role="tablist"` (`aria-orientation="vertical"`) of `tab`s controlling the `tabpanel`, with `aria-selected`, `aria-controls`, `aria-keyshortcuts`, a roving `tabindex`, and Up/Down (also Left/Right) / Home / End keys (WAI-ARIA tabs pattern). The current section is marked by an amber bar, bold text and a `◀` marker, not colour alone. When the sidebar is narrow the text labels are visually hidden but still read out
- Text colours meet WCAG AA (4.5:1) on every panel background; `src/styles/contrast.test.ts` checks the CSS custom properties. Long-form text (topic notes, quiz questions, flashcards) uses the system sans-serif; labels and numbers stay monospace. No web fonts are loaded (CSP `font-src 'self'`)
- Help and quizzes are dialogs; `Esc` dismisses
- Quiz answers are marked with ✓ / ✗ and hidden text labels as well as colour; feedback is announced in a live region and focus moves to the Next button after answering
- Both themes pass the contrast check; the theme toggle is an `aria-pressed` button, and the timer bar toggle uses `aria-expanded` / `aria-controls`
- Quiz answers can be picked with `1`–`4`; flashcards flip with Space / Enter and move with `←` / `→`. The help card (`?`) lists every key
- Motion is minimal: completing a topic plays a small tick "pop"; that and every other animation is switched off under `prefers-reduced-motion: reduce`
- Progress bars carry `role="progressbar"` and value attributes
- Contrast and focus treatment live in `src/styles/terminal.css`
- Shortcuts skip form fields, open dialogs, running drills, and Ctrl / Cmd / Alt combos, so a stray key cannot change tabs and lose quiz or drill progress

Further contrast or screen-reader work should start in the CSS custom properties and the modal components, not by adding an icon library — **lucide-react is intentionally unused**.

---

## Testing

```bash
npm test
```

Coverage is unit-level and biased toward the parts that must not silently corrupt a student’s year:

- Course / elective / strand data shape
- Prerequisite unlock logic
- Persist sanitisation and log cap
- Progress mutations (complete, import, reset, session accounting)
- Algebra / geometry / blueprint module invariants

Add a test next to the file you change. Prefer Vitest + jsdom; do not stand up Electron for data tests.

### Making a release (maintainers)

`.github/workflows/release.yml` builds the installers people download and attaches them to a GitHub Release. Nothing needs to be installed locally.

1. Set `"version"` in `package.json` (for example `1.0.1`), commit and merge it to `main`.
2. Create and push a tag that matches it: `git tag v1.0.1 && git push origin v1.0.1` (or draft a new release in the GitHub web page and choose "Create new tag").
3. The **Release** workflow runs: type-check, tests, build, then one installer per OS (Windows `.exe` setup, macOS `.dmg` for Apple silicon and Intel, Linux `.AppImage`). Each installer is installed or opened and launched once as a smoke test (the Windows one is silently installed, its Start menu and desktop shortcuts are checked, the app is started and then uninstalled). Only if all of that passes does it publish the release, with a `SHA256SUMS.txt`. The build fails early if the tag does not match `package.json`.
4. The link in the [Download](#download-and-install) section, `https://github.com/L-S-CAPITAL/cert-2/releases/latest`, now serves the new files.

Other ways to run it:

- A tag with a suffix such as `v1.0.1-test.1` is a rehearsal: it does everything above but creates a **draft pre-release** that only maintainers can see (delete the release and the tag afterwards).
- **Actions > Release > Run workflow** and pull requests that touch the packaging files build and smoke-test the installers and keep them as workflow artifacts for 14 days. They never create a release.

The installers are unsigned (no code-signing certificate), which is why the Download section explains the SmartScreen and macOS warnings. The `electron-winstaller` "install-scripts / allowScripts" warning that npm 11 prints during `npm install` belongs to the Squirrel.Windows target, which this project does not use (it builds NSIS), so there is nothing to approve.

### Continuous integration

GitHub Actions (`.github/workflows/ci.yml`) runs on every pull request and on pushes to `main`:

| Job | Runner | What it checks |
|---|---|---|
| `check` | Ubuntu, Node 22 | `npm ci`, `tsc --noEmit`, `vitest run`, `vite build`, and `scripts/check-csp.mjs`, which checks that `dist/index.html` carries the production CSP `<meta>` tag with the expected directives |
| `package` | Ubuntu, Windows, macOS | Runs only after `check` passes. Builds with `electron-builder --dir` (unpacked, unsigned, never published), prints the applied Electron fuses, and uploads the unpacked app as a `.tar.gz` artifact kept for 7 days |

The separate **Release** workflow (`release.yml`) only builds real installers; see [Making a release](#making-a-release-maintainers). Icons come from the committed `build/` files (see [App icon](#app-icon)), so no job creates a placeholder icon any more. Newer runs for the same branch cancel older ones. Dependabot (`.github/dependabot.yml`) opens weekly update PRs for npm and GitHub Actions, grouping minor and patch bumps into one PR each.

---

## Disclaimer

ElectroTech Terminal is an **unofficial learning aid**.

- It is **not** issued by, endorsed by, or affiliated with any registered training organisation, the Australian Skills Quality Authority, or a state electrical safety office.
- It does **not** confer a White Card, an electrical licence, or competency in UEE22020.
- Circuit, WHS, and standards notes are study prompts. On a live site, the current **AS/NZS 3000**, the **Electrical Safety Act** in your jurisdiction, the PCBU’s procedures, and a licensed supervisor win every argument.
- Do not treat quiz distractors as a complete hazard register. Do not work live from this app.

If a unit code, point value, or prerequisite in this repo disagrees with your training package or your provider’s delivery plan, **your provider is the source of truth**.

---

## Contributing

The original hardening scope is recorded in:

[`docs/superpowers/plans/2026-09-08-seven-slice-hardening.md`](docs/superpowers/plans/2026-09-08-seven-slice-hardening.md)

House rules from that plan still apply:

- React is on **19**; keep `react`, `react-dom`, `@types/react` and `@types/react-dom` on the same version (Dependabot bumps them together). This replaces the plan's original "stay on React 18" rule
- Do not add `lucide-react`
- Keep Electron thin; keep content in `src/data/*`
- Preserve `base: './'`, isolation, sandbox, and CSP
- New quizzes belong in the topic or in `src/data/quizzes.ts`, then wire completion through the existing quiz modal

Useful first contributions: more worked examples, extra drill-bank items with a `skill` tag, missing quizzes on topics that still have none, and pack smoke-tests on Windows / macOS.

---

## Licence

No licence file is published on the repository at the time of writing. Treat the code as proprietary to **L-S-CAPITAL** until a `LICENSE` is added. Do not assume MIT or Apache rights.

---

<div align="center">

**Study the circuit. Log the hours. Leave the machine.**

`UEE22020` · ElectroTech Terminal · local-only progress

<br />

<sub>Built with Electron 44 · React 19 · TypeScript 5 · Vite 8 · Vitest 5</sub>

</div>
