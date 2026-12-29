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

### Apple App Store *(Guideline 2.3.7 compliant — no "Free" in Name or Subtitle!)*
- **App Name (max 30 chars):** `WattleLearn: NAPLAN Practice` *(28 chars)*
- **Subtitle (max 30 chars):** `Years 3, 5, 7 & 9 Aussie Prep` *(29 chars)*
- **Promotional Text (170 chars):**
  > 100% free, zero ads, offline-ready! Calm NAPLAN-style Reading, Writing, Language & Numeracy quests with hints, Read-Aloud & Paper/Digital Writing Studio.
- **Keywords (max 100 chars, no spaces after commas):**
  `australia,year 3,year 5,year 7,year 9,maths,reading,spelling,grammar,writing,kids quiz,study,tutor`
  *(Note: do not repeat `naplan` if already in App Name; Apple automatically indexes the name!)*
- **Primary Category:** Education · **Kids Category Band:** Ages 9–11 (or Primary Education)
- **Age Rating:** 4+ (no ads, no user-generated public content, external links/login behind Parental Gate)

### Google Play Store *(Metadata Policy compliant — no "Free" in Title!)*
- **App Title (max 30 chars):** `WattleLearn: NAPLAN Practice` *(28 chars)*
- **Short Description (max 80 chars):**
  `Calm reading, writing, grammar & maths practice for Australian Years 3, 5, 7 & 9` *(80 chars)*
- **Full Description (ready to paste):**
  > Get ready for NAPLAN the calm, fun, and confident way with **WattleLearn** — a 100% free Australian learning app with **zero ads, zero paywalls, and zero tracking**.
  >
  > Designed specifically for **Years 3, 5, 7, and 9**, WattleLearn mirrors the official 2027 NAPLAN structure (aligned with Australian Curriculum v9.0) and the 4 proficiency levels (*Exceeding*, *Strong*, *Developing*, and *Needs additional support*) using **240+ original Australian English questions**.
  >
  > **WHAT’S INSIDE**
  > • **Quest Trail & Adaptive Practice:** Winding stepping-stone journey that adjusts between Foundation, Core, and Challenge tiers!
  > • **Reading:** 12 original Australian stories, articles, and persuasive passages with literal and inferential questions.
  > • **Conventions of Language:** Interactive tap-to-spot spelling challenges, Australian spelling (`colour`, `practise`/`practice`, `cancelled`), grammar, and punctuation.
  > • **Numeracy:** Word problems, 24+ inline SVG diagrams (fractions, clocks, angles, area, number lines), tables, bar charts, plus **Non-Calculator → Calculator** sections for Years 7 & 9!
  > • **Hybrid Writing Studio:** 12 narrative & persuasive prompts with **Write on Paper** and **Type Digital** modes (ready for Year 3 today and Year 5's 2028 pen-and-paper return!), 5/30/5 timer, word counter, and 10-criterion self-marking checklist (47 Narrative / 48 Persuasive).
  > • **Teach-First Support:** 16 bite-sized Study Guides, non-spoiler *“Need a hint?”* clues, and Australian English Read-Aloud helper.
  > • **Kid-Safe & Offline Ready:** Works offline with zero required child account. Optional parent Google sign-in sits safely behind a Parental Gate.
  >
  > *Disclaimer: NAPLAN® is a registered trademark of the Australian Curriculum, Assessment and Reporting Authority (ACARA). WattleLearn is an independent free practice app and is not affiliated with, sponsored, or endorsed by ACARA. Practice levels shown in-app are learning guides only, not official NAPLAN scores.*

---

## 3. Store Screenshot Storyboard (5 High-Converting Slides)
Capture on iPhone 6.7" (`1290×2796`), iPad 12.9" (`2048×2732`), and Android Phone (`1080×1920`):
1. **Hero Hook:** *"Calm Aussie NAPLAN Quest — Zero Ads"* → Show V2 **HomeScreen** with botanical eucalyptus hero, circular Roo, Year 5/7 selected, `Start Daily Quest`, and winding Quest Trail.
2. **Teach-First + Hints:** *"Hints, Diagrams & Read-Aloud"* → Show **QuizScreen** with an inline SVG maths diagram or interactive **Spot the Misspelled Word** challenge + hint card.
3. **Hybrid Writing Studio:** *"Write on Paper or Digital (5·30·5)"* → Show **WritingScreen** with Paper Mode toggle, 5/30/5 timer & 10-criterion rubric checklist.
4. **Numeracy + Calculator:** *"Non-Calc → Built-In Calculator"* → Show **Year 7/9 Numeracy** with `No Calc` lock badge or **CalculatorModal**.
5. **Parent Peace of Mind:** *"Actionable Weekly Plan · Zero Paywalls"* → Show **ProgressScreen** Calm Weekly Focus Plan, badges shelf & Kid-Safe Parental Gate.

---

## 4. Distribution & Store Submission Checklist

### One-Time Accounts Needed (User Action)
1. **Expo Account (Free):** ✅ Connected (`@atibsaiyed2509/wattlelearn-naplan`)
2. **GitHub Repo (Private):** ✅ Connected (`atibsaiyed/wattlelearn`, branch `main`)
3. **Google Play Console (Personal):** \$25 USD one-time (https://play.google.com/console)
   - *Personal accounts created after Nov 2023:* requires **12 testers opted in for 14 consecutive days** on Closed Testing before unlocking Production release!
4. **Apple Developer Program (Individual):** \$99 USD/year (https://developer.apple.com) — required for iOS App Store & TestFlight.
5. **Hosted Privacy Policy URL:** ✅ **LIVE** at `https://wattlelearn.cloud.run/privacy`

### Exact Build & Submit Commands (via EAS Build)
```bash
# 1. Test APK for Android (share directly with testers / family!)
npx eas-cli build --platform android --profile preview

# 2. Production store builds (AAB for Google Play, IPA for Apple App Store)
npx eas-cli build --platform android --profile production
npx eas-cli build --platform ios --profile production

# 3. Upload straight to Google Play Internal Testing / App Store Connect
npx eas-cli submit --platform all --profile production
```

### Pre-Submission Compliance Checklist
- [x] Zero ads, zero third-party ad/tracking SDKs
- [x] Offline-first, zero mandatory child login / data collection
- [x] Parental Gate protecting Parent Controls, external links, & optional parent login
- [x] 100% original passages/questions (NO ACARA past papers embedded!)
- [x] Registered trademark (`NAPLAN®`) & non-affiliation disclaimer inside Parents & store listing
- [x] 1024×1024 RGB icon with no transparency (`assets/icon.png`)
- [x] Android adaptive icon (`assets/adaptive-icon.png`)
- [x] Bundle ID configured (`au.wattlelearn.naplan`)
- [x] Privacy Policy live with real developer details (`Atib Saiyed` / `atibsaiyed2509@gmail.com`) at `https://wattlelearn.cloud.run/privacy`
- [x] Store title free of `"Free"` / `"No Ads"` (Apple Guideline 2.3.7 & Google Play Metadata Policy)
- [ ] Run Google Play Closed Testing (14 days with 12 testers)
- [ ] Capture 5 phone screenshots (+ iPad screenshots for Apple) and upload Feature Graphic (`marketing/play-feature-graphic.png`)

---

## 5. Full Distribution & Marketing Plan
See [`DISTRIBUTION_AND_MARKETING_PLAN.md`](DISTRIBUTION_AND_MARKETING_PLAN.md) for the complete 12-week NAPLAN 2027 execution calendar, exact Google Play Data Safety & Apple Review answers, 12-tester invite script, and 6-channel organic growth playbook.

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
