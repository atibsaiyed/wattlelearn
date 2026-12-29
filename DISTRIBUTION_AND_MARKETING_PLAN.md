# WattleLearn — Complete Distribution & Marketing Plan (2026–2027)

**App:** WattleLearn (`au.wattlelearn.naplan`)  
**Developer (Individual):** Atib Saiyed · `atibsaiyed2509@gmail.com`  
**Live Web App:** https://wattlelearn.cloud.run  
**Hosted Privacy Policy:** https://wattlelearn.cloud.run/privacy  
**Key Date — NAPLAN 2027 Window:** **Wednesday 10 March – Monday 22 March 2027** *(9 school days)*  
**Next Big Wave:** **Year 5 Writing returns to pen & paper from 2028** *(agreed Nov 2026)*  
**Budget Model:** \$0 ad spend organic launch (only mandatory store fees: \$25 one-time Google Play + \$99/yr Apple Developer)

---

## 1. Strategic Positioning & Messaging Matrix

**One-Line Pitch:**  
*“The calm, 100% free Aussie NAPLAN learning app — zero ads, zero paywalls, zero tears.”*

**Why WattleLearn Wins Against Every Competitor:**
- vs **Eucaly** *(new 2026 botanical rival)*: Beautiful UI, **but paywalled after a 7-day trial** → WattleLearn is **free forever, offline-ready, with 16 Study Guides**.
- vs **Aussie Edu Hub / Single-Year Apps**: Exam-dump clones & per-year charges (~A\$15+ each) → WattleLearn is **teach-first + calm hints + all 4 years in one app**.
- vs **IXL AU / Cluey / MathsOnline**: A\$15.95–A\$99/hr, maths-only, or punishing SmartScore drops → WattleLearn covers **all 4 domains** with **zero score-drop anxiety**.
- vs **Khan Academy**: Free, **but US spelling/curriculum** → WattleLearn is **100% Australian English, `$` AUD, metric, & Australian Curriculum v9.0**.

| Audience | Core Pain Point | Winning Message | Proof Point Inside App |
|---|---|---|---|
| **Parents (Y3/Y5)** | Worried about stress, ads, paywalls & Year 5 paper shift | *"10 calm minutes a day — zero ads, zero cost, built for Aussie kids."* | Calm Weekly Focus Plan, Parental Gate, Paper Writing Mode |
| **Parents (Y7/Y9)** | Need realistic Non-Calc/Calc & persuasive structure | *"Real test format without A\$80/hr tutoring."* | Y7/9 Non-Calc → Calc lock, 10-criterion rubric (`/47` & `/48`) |
| **Students** | Hate boring PDFs & scary red score drops | *"Learn with Roo on a bite-sized Quest Trail."* | Winding SVG trail, XP/streaks, 12 badges, bounce/shake feedback |
| **Teachers / P&Cs** | Distrust "exam gaming" & commercial ad-heavy apps | *"Free, curriculum-aligned literacy & numeracy practice we can safely share in newsletters."* | 100% original content, ACARA disclaimer, Read-Aloud helper |
| **Homeschoolers** | Fragmented paid subscriptions across siblings | *"One free offline app covering Years 3, 5, 7 & 9."* | Instant year switcher, works offline, zero mandatory login |

---

## 2. Multi-Platform Distribution Roadmap

| Channel | Status | Cost | Timeline | Goal |
|---|---|---|---|---|
| **Web App (Cloud Run)** | **LIVE today** (`wattlelearn.cloud.run`) | \$0 (Starter Tier) | Day 0 (Today) | Instant zero-install testing, parent sharing & SEO |
| **Direct Android APK (EAS)** | **In Progress** (`preview` profile) | \$0 | Today | Phone QA + early family feedback |
| **Google Play Store** | Pending \$25 account | \$25 USD one-time | **Start Week 1** → Live by **late Jan 2027** | Reach ~40–45% of AU mobile households |
| **Apple App Store** | Pending \$99/yr account | \$99 USD/yr | **Submit Week 2–3** → Live by **late Jan 2027** | Reach ~55–60% of AU households (iPhone + school iPads!) |
| **School / Library Printables** | Ready (`marketing/WattleLearn-Flyer.html`) | \$0 (digital PDF) | Term 1 Week 1–3 (**Feb 2027**) | Highest-trust viral parent referrals |

### A. Google Play Store Submission Playbook (Personal Account)
1. **Create Account:** https://play.google.com/console (\$25 USD one-time, verify ID).
2. **Create App:**
   - App Name (≤30 chars, **no "Free"**): `WattleLearn: NAPLAN Practice`
   - Default Language: **English (Australia) — `en-AU`**
   - App or game: **App** · Free or paid: **Free**
3. **Upload Build:** Build production `.aab` on Expo (`Android` + `production` + `main`), upload to **Closed Testing → Alpha**.
4. **Beat the 12-Tester / 14-Day Rule Immediately:**
   - Google requires **≥12 opted-in Gmail testers for 14 consecutive days** before unlocking Production.
   - Start recruiting **15–18 testers** (buffer against drop-offs!) on **Day 1** using the copy-paste invite script in Section 5 below.
   - Ship **1–2 small updates** during the 14 days (shows Google active testing!).
5. **Exact Form Answers (Copy-Paste Safe):**
   - **Privacy Policy URL:** `https://wattlelearn.cloud.run/privacy`
   - **App Access:** *All core functionality is available without login or special access.* (Guest play is default.)
   - **Ads:** **No, my app does not contain ads.**
   - **Content Rating (IARC):** Complete questionnaire → Category: *Reference, News, or Educational* → All violence/gambling/user-interaction/purchases questions = **No** → Expected rating: **PEGI 3 / Everyone / G**.
   - **Target Audience & Families Policy:** Select ages **6–8, 9–12, 13–15** → **Does your app appeal to children? Yes** → Designed for Families compliant (no ads, no tracking, Parental Gate on external links/login).
   - **Data Safety Form:**
     - Does your app collect or share any required user data types?
       - *If publishing strictly offline mobile (current native build where Google Sign-In is web-only):* **No data collected or shared off-device on Android!**
       - *Once native Google Sign-In cloud sync is added later:* update to **Yes — Name/Nickname (optional), Email & User ID (optional parent account only), App interactions/progress — encrypted in transit, deletion supported, NOT shared, NOT used for ads/tracking.**
   - **Store Graphics Ready:**
     - Icon: `assets/icon.png` (or Play 512×512 PNG exported from it)
     - Feature Graphic: **`marketing/play-feature-graphic.png` (`1024×500`)**
     - Screenshots: 4–5 phone screenshots (`1080×1920`) from `LAUNCH_KIT.md` storyboard.

### B. Apple App Store Submission Playbook (Individual Account)
1. **Enroll:** https://developer.apple.com (\$99 USD/yr, individual account).
2. **Register App ID & Build:** In App Store Connect create app `au.wattlelearn.naplan` → run Expo `iOS` + `production` build + `eas submit`.
3. **Metadata (Guideline 2.3.7 Compliant — NO "Free" in Name or Subtitle!):**
   - Name (≤30): `WattleLearn: NAPLAN Practice`
   - Subtitle (≤30): `Years 3, 5, 7 & 9 Aussie Prep`
   - Category: **Education** → Check **Made for Kids (Ages 9–11)**
   - Keywords (≤100): `australia,year 3,year 5,year 7,year 9,maths,reading,spelling,grammar,writing,kids quiz,study,tutor`
   - Support URL: `https://wattlelearn.cloud.run` · Privacy Policy URL: `https://wattlelearn.cloud.run/privacy`
4. **App Privacy Nutrition Label:** **Data Not Collected** *(for current offline-only native iOS build; update if native Google/Apple Sign-In cloud sync is enabled later)*.
5. **Copy-Paste Apple App Review Notes** *(prevents first-submission Kids Category rejection!)*:
   > *Thank you for reviewing WattleLearn! This app is 100% free with zero ads, zero subscriptions, zero in-app purchases, and zero third-party analytics/tracking SDKs. No account or login is required — students start learning immediately offline on launch. All external links and parent account/settings controls live exclusively behind the "Parents" tab protected by a randomised arithmetic Parental Gate (Guideline 1.3). All 240+ questions, 12 reading passages, and 12 writing prompts are 100% original Australian English content. Independent of ACARA (disclaimer displayed in Parents tab & description).*
6. **iPad Support:** Because `supportsTablet: true` in `app.json`, capture at least **2 iPad 12.9" (`2048×2732`) screenshots** (Home Quest Trail + Quiz or Writing Studio). Huge bonus: **Australian schools love iPad apps!**

---

## 3. 12-Week Launch Calendar → NAPLAN 2027 (Dec 29, 2026 – Mar 22, 2027)

> **Why timing matters:** Australian Term 1 begins **late January / early February 2027** (~5–6 weeks before NAPLAN on **10 March 2027**). Peak parent panic & search intent hits **Feb 1 – Mar 15**.

| Weeks | Dates (2026–2027) | Distribution Milestones | Marketing Actions |
|---|---|---|---|
| **Wk 1** | Dec 29 – Jan 4 | Test V2 Android APK; open Google Play Console (\$25) & recruit **15–18 closed testers** | Soft-share `wattlelearn.cloud.run` with friends/family; post 1 feedback call in a small parent group |
| **Wk 2** | Jan 5 – Jan 11 | **14-day Play Closed Test running**; enroll Apple Developer (\$99/yr); capture 5 mobile + 2 iPad screenshots | Record **6 short vertical videos** (batch in 45 min using `marketing/SOCIAL_SCRIPTS.md`) |
| **Wk 3** | Jan 12 – Jan 18 | Push 1 polish update to Play Closed Test; submit **iOS Build to TestFlight** & App Review | Post **3 TikTok/Reels/Shorts** (`Spelling Trap`, `Free vs $30/mo`, `Year 5 Paper Mode`) |
| **Wk 4** | Jan 19 – Jan 25 | **Unlock Google Play Production!** Publish **iOS + Android live** before school resumes | Publish **5 Australian FB parenting group posts** (state-by-state: NSW, VIC, QLD, WA, SA) |
| **Wk 5** | Jan 26 – Feb 1 *(Term 1 starts!)* | Update `WattleLearn-Flyer.html` QR code to point to live **App Store / Play Store / Web** | Email **20 local primary school P&C / P&F associations** + local public libraries |
| **Wk 6** | Feb 2 – Feb 8 | Ship V2.1 content patch (e.g. +40 Qs based on parent feedback!) | 3×/wk Shorts (`Y7 Non-Calc`, `Read-Aloud`, `Hint Secret`); 1 helpful post in `r/AustralianParents` |
| **Wk 7** | Feb 9 – Feb 15 | Respond to every store review within 24 hrs (early 5-star reviews drive ASO ranking!) | Launch *"30 Days to Calm NAPLAN"* gentle series (1 daily tip reel or carousel/week) |
| **Wk 8** | Feb 16 – Feb 22 | Optimize ASO keywords based on Play Console Search Terms report | Email 20 more schools (high schools for Y7/9 + regional/homeschool networks!) |
| **Wk 9** | Feb 23 – Mar 1 | Ship quick *"Calm Mock Week"* highlight/update note in stores | Push **Mini-Mock Finale** + **Year 5 2028 Paper Writing** reels (high shareability!) |
| **Wk 10** | Mar 2 – Mar 8 *(T-1 week)* | Monitor Cloud Run health (`/healthz`) & crash reports | **"Don't Cram!"** calm-confidence shareable carousel + *Sleep, Breakfast & What to Expect* parent post |
| **Wk 11** | **Mar 10 – Mar 16 (NAPLAN Week!)** | Keep everything stable (zero risky deploys mid-week!) | Warm encouragement posts + quick 2-min warm-up stories (*Reading day, Numeracy day*) |
| **Wk 12** | Mar 17 – Mar 22 *(End of window)* | Collect testimonials, ratings & feature requests | Ask happy parents for **App Store / Play Store reviews**; pivot messaging to **Term 2–4 Australian Curriculum Mastery**! |

---

## 4. Zero-Budget Acquisition Playbook (6 Channels Ranked by ROI)

1. **Google Play 12-Tester Recruitment (Immediate Priority)**
   - Where to find 15–18 real Android testers fast: family/friends WhatsApp groups, university/dev communities (`r/AndroidClosedTesting` — test-for-test swaps work reliably!), local parent contacts.
2. **Australian Parenting & Homeschool Facebook Groups (Highest Conversion)**
   - Search: `NSW Primary School Parents`, `Melbourne Mums`, `Brisbane Parents`, `Perth Parents`, `Australian Homeschooling`.
   - **Rule:** Never drop bare links! Post **value first** (e.g., *"3 quick Year 5 apostrophe tricks"*), mention WattleLearn is **100% free with zero ads**, link `wattlelearn.cloud.run` (or store links once live), and invite honest feedback. Space posts 2–3 days apart.
3. **Short-Form Video Engine (TikTok · Instagram Reels · YouTube Shorts)**
   - **Formula (15–25s):** *Quiz Hook (0–3s)* → *Pause to guess (3–10s)* → *Tap answer + reveal explanation (10–18s)* → *"Free, zero ads — WattleLearn" (18–22s)*.
   - One 45-minute phone screen-recording session produces **2 full weeks of posts** using `marketing/SOCIAL_SCRIPTS.md`!
   - **Best AU posting times:** **7:00–8:30 AM AEDT** (before school drop-off) or **7:30–9:00 PM AEDT** (parents scrolling after bedtime).
4. **School P&C / P&F Newsletters & Public Libraries (Trust Multiplier)**
   - One single newsletter blurb in a 600-student primary school often drives **50–150 high-intent installs overnight** — and parents keep it on the family iPad for 6+ years across siblings!
   - Send [`marketing/WattleLearn-Flyer.html`](marketing/WattleLearn-Flyer.html) (Export PDF via Browser → Print → Save as PDF) with the email template in `SOCIAL_SCRIPTS.md`.
5. **High-Intent Organic Search (Web Landing & Future Blog Pages)**
   - Add 3 simple free static pages on `wattlelearn.cloud.run` later (zero ad spend, evergreen traffic!):
     - `/year-3-practice` · `/year-5-paper-writing-2028` · `/naplan-2027-dates`
6. **Reddit & Community Word-of-Mouth**
   - `r/AustralianParents`, `r/AustralianTeachers`, `r/ausparents` — frame strictly as *"Built a free, ad-free practice tool for Aussie families — looking for teacher/parent feedback on accuracy"*. Reply thoughtfully to every single comment.

---

## 5. Ready-to-Use Templates (Copy & Paste)

### A. Google Play 14-Day Closed Test Invite (WhatsApp / SMS / Email)
> *Hey! I just built **WattleLearn** — a 100% free, zero-ad learning app for Australian school kids (Years 3, 5, 7 & 9). To unlock it on the Google Play Store, Google requires 12 Android testers to keep it installed for 14 days.*  
> *Could you help me test it?*  
> *1. Reply with your Gmail address so I can add you*  
> *2. Tap the Play Store test link I send & install WattleLearn*  
> *3. Open it once every few days for 14 days (totally offline, no login or ads!)*  
> *Thank you so much — I really appreciate it!*

### B. School Newsletter Blurb (40 Words — Teachers Love Short!)
> **Free, Ad-Free NAPLAN Practice App:** Looking for calm practice at home? **WattleLearn** offers 240+ original Australian Curriculum questions, Study Guides, Read-Aloud help, and a Paper/Digital Writing Studio for Years 3, 5, 7 & 9 — 100% free with zero ads. Try: **wattlelearn.cloud.run**

### C. Post-NAPLAN Review Ask (In-App or Parent Email — Late March)
> *Hope NAPLAN week went smoothly! If WattleLearn helped your child feel even a little calmer and more confident, a quick 1-sentence review on the App Store or Google Play helps other Aussie families discover a truly free, ad-free resource. — Atib*

---

## 6. Realistic KPIs & Growth Targets (Solo Dev, \$0 Ad Spend)

| Milestone | Web Users / Week | Store Installs (Total) | Reviews (Avg 4.7★+) | Retention Goal |
|---|---|---|---|---|
| **Jan 2027 (Beta + Launch)** | 50–150 | 100–300 | 10+ | 12+ active Play testers × 14 days |
| **Feb 2027 (Term 1 Ramp)** | 300–1,000 | 1,000–3,000 | 40+ | 30%+ Day-7 return |
| **Mar 2027 (NAPLAN Peak)** | 1,500–5,000 | 5,000–15,000 | 150+ | 40%+ 3-day streak starter |
| **Apr–Dec 2027 (Evergreen)** | Steady Term 2–4 | 20,000+ cumulative | 300+ | Pivot copy to *"Year-round Aussie English & Maths"* + prepare **2028 Year 5 Paper Writing** campaign! |

---

## 7. Post-NAPLAN Retention Strategy (Don't Die After March!)
NAPLAN search drops 80% in April — keep WattleLearn alive year-round by:
1. **Shifting headline positioning in April–November** to *"Australian Curriculum v9.0 Practice — Years 3, 5, 7 & 9"* (same app, year-round market!).
2. **Adding Multi-Child Sibling Profiles** so parents keep it installed through **Year 3 → Year 5 → Year 7 → Year 9** (6-year lifetime!).
3. **Dropping 1 fresh "Term Challenge" pack per school term** (Term 2, Term 3, Term 4 — ~30 questions each + 1 badge).
4. **Owning the 2028 Year 5 Pen-and-Paper wave** early — launch a free printable *"Year 5 Handwriting Stamina Pack"* in Term 3, 2027!

---
*All assets in this repo: [`LAUNCH_KIT.md`](LAUNCH_KIT.md) · [`COMPETITOR_ANALYSIS.md`](COMPETITOR_ANALYSIS.md) · [`marketing/SOCIAL_SCRIPTS.md`](marketing/SOCIAL_SCRIPTS.md) · [`marketing/WattleLearn-Flyer.html`](marketing/WattleLearn-Flyer.html) · [`marketing/play-feature-graphic.png`](marketing/play-feature-graphic.png)*
