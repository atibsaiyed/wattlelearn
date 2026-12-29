# WattleLearn — Complete Launch, Design, Marketing & Distribution Kit

Everything you need to take **WattleLearn** from working codebase to **Apple App Store**, **Google Play Store**, and growing organically across Australia.

---

## 1. Brand Identity & Design System
- **App Name:** WattleLearn — Free NAPLAN Quest
- **Tagline:** *Fun, free NAPLAN practice for Years 3, 5, 7 & 9*
- **Mascot:** **Roo** (friendly young kangaroo with teal scarf & golden pencil — stored in `assets/roo-mascot.png` & `assets/icon.png`)
- **Typography:**
  - Display Headings: **Fredoka** (warm, rounded, geometric, joyful)
  - Body & Passages: **Nunito** (exceptionally readable for young & early readers)
- **Palette:**
  - Canvas: Warm Sunlit Cream `#FAF7F2`
  - Primary Brand: Deep Eucalyptus Teal `#0D7A6E`
  - Streak & XP: Wattle Gold `#F0A500`
  - Domains: Reading `#1E64D8` · Conventions `#D6455D` · Numeracy `#0D7A6E` · Writing `#C96A14`

---

## 2. App Store & Google Play Store Listing (ASO Copy)

### Apple App Store
- **App Name (max 30 chars):** `WattleLearn: Free NAPLAN Practice`
- **Subtitle (max 30 chars):** `Years 3, 5, 7 & 9 Quizzes`
- **Promotional Text (170 chars):**
  > 100% free, zero ads, offline-ready! Gamified NAPLAN-style Reading, Writing, Language & Numeracy quests with adaptive difficulty, streaks & a Writing Studio.
- **Keywords (max 100 chars, no spaces after commas):**
  `naplan,australia,year 3,year 5,year 7,year 9,maths,reading,spelling,grammar,writing,kids quiz,study`
- **Primary Category:** Education (optionally Ages 6–8 / 9–11 or Education Kids)
- **Age Rating:** 4+ (no ads, no user-generated public content, no external links without gate)

### Google Play Store
- **Short Description (max 80 chars):**
  `Free, ad-free NAPLAN practice for Years 3, 5, 7 & 9. Quizzes, writing & streaks!`
- **Full Description (ready to paste):**
  > Get ready for NAPLAN the calm, fun, and confident way with **WattleLearn** — a 100% free Australian learning app with **zero ads, zero sign-ups, and zero tracking**.
  >
  > Designed specifically for **Years 3, 5, 7, and 9**, WattleLearn mirrors the real NAPLAN structure and 4 official proficiency levels (*Exceeding*, *Strong*, *Developing*, and *Needs additional support*) using **100% original Australian English questions**.
  >
  > **WHAT’S INSIDE**
  > • **Adaptive Quest Engine:** Questions automatically adjust between Foundation, Core, and Challenge tiers—just like tailored online testing!
  > • **Reading:** Original Australian stories, informative articles, and persuasive passages with literal and inferential questions.
  > • **Conventions of Language:** Interactive tap-to-spot spelling challenges, Australian spelling (`colour`, `practise`/`practice`), grammar, and punctuation.
  > • **Numeracy:** Word problems, data charts, timetables, numeric input, plus **Non-Calculator → Calculator** sections with a built-in on-screen calculator for Years 7 & 9!
  > • **Writing Studio:** Narrative & persuasive prompts with the official 3-phase timer (5m Plan · 30m Write · 5m Edit), word counter, and interactive 10-criterion self-marking checklist (47 Narrative / 48 Persuasive).
  > • **Gamified Motivation:** Earn XP, build daily streaks, hit your daily goal ring, unlock 12 badges, and clear tricky questions from your Mistake Review Deck.
  > • **Kid-Safe & Offline Ready:** Everything stays safely on your device behind a Parental Gate.
  >
  > *Disclaimer: WattleLearn is an independent free educational practice app and is not affiliated with or endorsed by ACARA or the official NAPLAN assessment program.*

---

## 3. Store Screenshot Storyboard (5 High-Converting Slides)
Capture on iPhone 6.7" (`1290×2796`), iPad 12.9" (`2048×2732`), and Android Phone (`1080×1920`):
1. **Hero Hook:** *"Free NAPLAN Quest — Zero Ads!"* → Show **HomeScreen** with Roo mascot, Year 5 selected, Daily Quest button & streak pills.
2. **Adaptive Quizzes:** *"Questions That Adapt To You"* → Show **QuizScreen** with Reading passage or interactive **Spot the Misspelled Word** challenge.
3. **Numeracy + Calculator:** *"Non-Calc & Built-In Calculator"* → Show **Year 7/9 Numeracy** with inline table/bar chart or **CalculatorModal** open.
4. **Writing Studio:** *"Plan, Write & Self-Mark"* → Show **WritingScreen** with 3-phase timer + 10-criterion self-check.
5. **Track Progress:** *"Official 4 Proficiency Levels"* → Show **ProgressScreen** with Exceeding/Strong pills, badges shelf & Kid-Safe shield.

---

## 4. Distribution & Store Submission Checklist

### One-Time Accounts Needed (User Action)
1. **Expo Account (Free):** https://expo.dev
2. **Apple Developer Program:** \$99 USD/year (https://developer.apple.com) — required for iOS App Store.
3. **Google Play Console:** \$25 USD one-time (https://play.google.com/console) — required for Play Store.
   - *Note for personal Google Play accounts created after Nov 2023:* Google requires **12 testers opted in for 14 consecutive days** on Closed Testing before unlocking Production release!
4. **Hosted Privacy Policy URL:** Upload `PRIVACY_POLICY.md` to free **GitHub Pages** or Netlify/Cloudflare Pages and paste that HTTPS URL into both App Store Connect & Play Console.

### Exact Build & Submit Commands (via EAS Build)
```bash
npm install -g eas-cli
eas login
eas build:configure

# 1. Test APK for Android (share directly with family/testers!)
eas build --platform android --profile preview

# 2. Production store builds (AAB for Google Play, IPA for Apple App Store)
eas build --platform all --profile production

# 3. Upload straight to App Store Connect & Google Play Internal Testing
eas submit --platform all --profile production
```

### Pre-Submission Compliance Checklist
- [x] Zero ads, zero third-party trackers/analytics SDKs
- [x] Offline-first, zero mandatory login / personal data collection
- [x] Parental Gate protecting Parent Controls & data reset
- [x] 100% original passages/questions (NO ACARA past papers embedded!)
- [x] Non-affiliation disclaimer visible inside Parents & store description
- [x] 1024×1024 RGB icon with no transparency (`assets/icon.png`)
- [x] Android adaptive icon (`assets/adaptive-icon.png`)
- [x] Bundle IDs configured (`au.rooprep.naplanlearning`)
- [ ] Replace placeholder email in `PRIVACY_POLICY.md` and host it at HTTPS URL
- [ ] Run Google Play Closed Testing (14 days with 12 testers if personal account)

---

## 5. Free Growth & Marketing Playbook (Australia)

NAPLAN happens every **March** nationwide—meaning peak organic demand is **January–March**, with steady revision search volume from **October–February**.

### Channel 1: Australian Parent & Homeschool Communities (Highest ROI)
- Share genuinely helpful free resources (e.g., *"5 common Year 5 spelling traps"*) in Australian Facebook parenting groups (by state: NSW, VIC, QLD, WA, SA, TAS, ACT, NT) and Reddit (`r/AustralianParents`, `r/AustralianTeachers`, `r/ausparents`), inviting feedback on a **100% free, ad-free app**.

### Channel 2: Short-Form Video (TikTok, Instagram Reels, YouTube Shorts)
15–30 second hook format using screen recordings of WattleLearn:
- *"Can a Year 5 beat this NAPLAN question? Only 1 in 3 spot the error!"* (interactive `spot_error` screen!)
- *"Year 7 Non-Calculator sprint — 3 questions in 20 seconds!"*
- *"The sneaky 10-criterion NAPLAN Writing trick teachers love"* (show the 5/30/5 timer!)
- *"Free alternative to \$50/month NAPLAN tutoring apps — zero ads!"*

### Channel 3: Teachers & School Newsletters
- Create a simple 1-page printable PDF flyer (*"Free NAPLAN Prep App for Parents — No Ads, No Sign-Up"*) with a QR code linking to both App Store & Play Store. Email local primary school P&C/P&F associations in late January / early February!

### Channel 4: Content SEO & Free Web Companion
- Because WattleLearn is built with Expo Web, you can host the **web version for free** on Netlify, Vercel, or Firebase Hosting (e.g. `rooprep.com.au` or `.web.app`) so parents searching *"free Year 5 NAPLAN practice test online"* can try it instantly—with a banner to install on iOS/Android!

### Channel 5: Ethical Expansion Roadmap (Post-Launch)
1. **Expand question bank to 400+ questions** (100 per year level, plus Fractions/Geometry SVG diagrams!).
2. **Optional Free Cloud Sync** (e.g. Google Cloud / Firebase) *only* if parents request syncing across tablet + phone.
3. **Read-aloud / TTS audio toggle** (`expo-speech`) for Year 3 & diverse learners—huge accessibility win!
4. **In-app NAPLAN Countdown** (days remaining until the March test window).
5. **Printable practice worksheets** generated from the Parents Corner.

---

## 6. 30-Day Launch Timeline
- **Week 1:** Host `PRIVACY_POLICY.md`, run `eas build --platform android --profile preview`, recruit 12–20 Aussie parent/teacher testers.
- **Week 2:** Capture 5 App Store/Play Store screenshots + 1 short preview video; start Google Play 14-day Closed Test; submit iOS TestFlight beta.
- **Week 3:** Polish any tester feedback, double question bank for your top-requested year level, draft 8 short TikTok/Reel challenge clips.
- **Week 4:** Launch publicly on App Store & Google Play + post web companion + share in parent/teacher groups.
