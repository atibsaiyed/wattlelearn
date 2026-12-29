# WattleLearn — Free NAPLAN Learning App

A free, gamified, offline-first **Expo (React Native + TypeScript)** app designed for Australian students in **Years 3, 5, 7, and 9**, targeting the **Apple App Store**, **Google Play Store**, and **Web**.

## Features
- **240 Original Australian NAPLAN-Style Questions** across Years 3, 5, 7, and 9 (`60` per year: Reading, Conventions of Language, Numeracy)
- **12 Original Reading Passages** (Narrative, Informative, Persuasive) with expandable reader modal & Read-Aloud study helper
- **24 Inline SVG Maths Diagrams** (fraction bars, clocks, rectangle dimensions, angle triangles, number lines) + tables & bar charts
- **12 Original Writing Prompts** with **Write on Paper** & **Type Digital** modes (ready for Year 3 today and Year 5's 2028 pen-and-paper return), **3-phase timer** (5m Plan → 30m Write → 5m Edit), word counter, and **10-criterion NAPLAN self-marking checklist** (47 Narrative / 48 Persuasive)
- **16 Bite-Sized Study Guides** + non-spoiler *“Need a hint?”* clues for every question
- **Adaptive / Tailored Difficulty Engine** adjusting between Foundation, Core, and Challenge tiers
- **Interactive Question Types:** Multiple Choice, Tap-to-Spot Spelling Error, Numeric Input
- **Year 7 & 9 Numeracy Calculator Policy:** Non-Calculator section first, then unlocks the built-in on-screen calculator
- **Gamification:** Animated winding Quest Trail, XP & 10 levels (Joey → Outback Legend), daily goal ring, streak tracker, 12 earnable badges, confetti celebrations, Mistake Review Deck
- **Optional Cross-Platform Family Sync:** Works 100% offline with no child account required; optional parent **Email + Password** account (Android, iOS & Web) + **Google Sign-In** (Web) behind a Parental Gate, with **Delete Account & Data**
- **Kid-Safe & Compliant:** 100% free, zero ads, zero tracking, Australian Curriculum v9.0 aligned, ACARA `NAPLAN®` non-affiliation disclaimer

## Live Links
- **Web App:** https://wattlelearn.cloud.run
- **Android V2 APK Download:** https://wattlelearn.cloud.run/download
- **Hosted Privacy Policy:** https://wattlelearn.cloud.run/privacy

## Run Locally
```bash
npm install
npm run web      # Preview in browser
npm run android  # Open on Android emulator/device
npm run ios      # Open on iOS simulator/device (macOS)
```

## Verify Types, Content Integrity & Build
```bash
npx tsc --noEmit
npx expo-doctor
npx expo export --platform web --output-dir dist
```

## Store Publishing & Marketing
See [`DISTRIBUTION_AND_MARKETING_PLAN.md`](./DISTRIBUTION_AND_MARKETING_PLAN.md), [`LAUNCH_KIT.md`](./LAUNCH_KIT.md), and [`COMPETITOR_ANALYSIS.md`](./COMPETITOR_ANALYSIS.md) for the 12-week NAPLAN 2027 plan, compliant App Store & Google Play metadata, Data Safety answers, and `1024×500` Feature Graphic. See [`PRIVACY_POLICY.md`](./PRIVACY_POLICY.md) for the Privacy Policy.

---
*Disclaimer: NAPLAN® is a registered trademark of the Australian Curriculum, Assessment and Reporting Authority (ACARA). WattleLearn is an independent educational app and is not affiliated with or endorsed by ACARA.*
