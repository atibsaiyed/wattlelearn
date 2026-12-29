# WattleLearn — Free NAPLAN Learning App

A free, gamified, offline-first **Expo (React Native + TypeScript)** app designed for Australian students in **Years 3, 5, 7, and 9**, targeting the **Apple App Store**, **Google Play Store**, and **Web**.

## Features
- **112 Original Australian NAPLAN-Style Questions** across Years 3, 5, 7, and 9 (Reading, Conventions of Language, Numeracy)
- **8 Original Reading Passages** (Narrative, Informative, Persuasive) with expandable reader modal
- **8 Original Writing Prompts** with an official **3-phase timer** (5m Plan → 30m Write → 5m Edit), word counter, and **10-criterion NAPLAN self-marking checklist** (47 Narrative / 48 Persuasive)
- **Adaptive / Tailored Difficulty Engine** adjusting between Foundation, Core, and Challenge tiers
- **Interactive Question Types:** Multiple Choice, Tap-to-Spot Spelling Error, Numeric Input, inline tables & bar charts
- **Year 7 & 9 Numeracy Calculator Policy:** Non-Calculator section first, then unlocks the built-in on-screen calculator
- **Gamification:** XP & 10 levels (Joey → Outback Legend), daily goal ring, streak tracker, 12 earnable badges, confetti celebrations, Mistake Review Deck
- **Kid-Safe & Compliant:** 100% free, zero ads, zero tracking, offline `AsyncStorage`, Parental Gate, ACARA non-affiliation disclaimer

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
npx expo export --platform web --output-dir dist
```

## Store Publishing & Marketing
See [`LAUNCH_KIT.md`](./LAUNCH_KIT.md) for App Store & Google Play ASO copy, screenshot storyboard, EAS Build commands, marketing playbook, and 30-day launch plan. See [`PRIVACY_POLICY.md`](./PRIVACY_POLICY.md) for the store-ready Privacy Policy.

---
*Disclaimer: WattleLearn is an independent educational app and is not affiliated with or endorsed by ACARA or the official NAPLAN program.*
