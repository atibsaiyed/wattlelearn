const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const distDir = path.join(__dirname, 'dist');

// Security headers for web safety
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok', app: 'WattleLearn' });
});

// Store-ready hosted Privacy Policy page (Apple App Store & Google Play Store URL)
app.get('/privacy', (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Privacy Policy — WattleLearn</title>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; background: #FAF7F2; color: #1C2426; line-height: 1.65; }
    main { max-width: 720px; margin: 40px auto; background: #FFFFFF; border: 1.5px solid #E8E1D3; border-radius: 20px; padding: 32px 28px; box-shadow: 0 4px 16px rgba(28,36,38,0.05); }
    h1 { color: #0D7A6E; margin: 0 0 8px; font-size: 28px; }
    h2 { color: #095950; margin: 24px 0 8px; font-size: 18px; }
    .meta { color: #728084; font-size: 14px; margin-bottom: 20px; }
    ul { padding-left: 20px; }
    a { color: #0D7A6E; font-weight: 600; }
    .back { display: inline-block; margin-top: 24px; padding: 10px 18px; background: #0D7A6E; color: #fff; text-decoration: none; border-radius: 12px; font-weight: 600; }
    @media (max-width: 600px) { main { margin: 16px; padding: 22px 18px; } }
  </style>
</head>
<body>
  <main>
    <h1>Privacy Policy — WattleLearn</h1>
    <p class="meta"><strong>Effective Date:</strong> December 29, 2026 &middot; <strong>Developer:</strong> Atib Saiyed (Independent Developer) &middot; <strong>Contact:</strong> <a href="mailto:atibsaiyed2509@gmail.com">atibsaiyed2509@gmail.com</a></p>
    <p>WattleLearn is a free educational practice app for Australian students in Years 3, 5, 7, and 9 and their families. Protecting children&rsquo;s privacy is our highest priority.</p>
    <h2>1. Guest Play (No Account Required)</h2>
    <p>Students can use WattleLearn free as a guest with zero sign-up. In guest mode, all progress (year level, optional nickname, XP, streaks, badges, quiz history, and writing drafts) is stored only on the device using local storage.</p>
    <h2>2. Optional Parent Sign-In &amp; Cloud Backup</h2>
    <p>Behind the Parental Gate, a parent or carer may optionally sign in with Google to back up and sync progress across phone, tablet, and web. When signed in, only your learning profile and saved writing drafts are stored privately against your account ID. We never sell, rent, share, or use your data for advertising. You can delete all cloud and local progress anytime via <strong>Parents &rarr; Reset All Progress</strong>.</p>
    <h2>3. Zero Ads &amp; Zero Third-Party Tracking</h2>
    <ul>
      <li>No advertisements</li>
      <li>No third-party ad or behavioural tracking SDKs</li>
      <li>No public social feeds or chat features</li>
      <li>No in-app purchases or subscriptions</li>
    </ul>
    <h2>4. Parental Gate &amp; Kids Policy Readiness</h2>
    <p>Account controls, data reset, and app info sit behind a simple maths Parental Gate designed to support compliance with the Apple App Store Kids Category, Google Play Families Policy, COPPA, and the Australian Privacy Act 1988.</p>
    <h2>5. Independent App Disclaimer</h2>
    <p>WattleLearn is an independent educational app and is not affiliated with, sponsored, or endorsed by ACARA or the official NAPLAN program. All passages, prompts, study guides, and practice questions are 100% original.</p>
    <h2>6. Contact &amp; Deletion Requests</h2>
    <p>For any questions, privacy inquiries, or data deletion requests, email Atib Saiyed at <a href="mailto:atibsaiyed2509@gmail.com">atibsaiyed2509@gmail.com</a>.</p>
    <a class="back" href="/">&larr; Back to WattleLearn</a>
  </main>
</body>
</html>`);
});

// Direct Android APK download (v2.0.0, versionCode 3 — streamed for Cloud Run >32 MB limit)
const fs = require('fs');
const apkPath = path.join(__dirname, 'downloads', 'WattleLearn-v2.apk');
app.get('/download/WattleLearn-v2.apk', (_req, res) => {
  if (!fs.existsSync(apkPath)) {
    res.status(404).send('APK not found.');
    return;
  }
  res.setHeader('Content-Type', 'application/vnd.android.package-archive');
  res.setHeader('Content-Disposition', 'attachment; filename="WattleLearn-v2.apk"');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('X-Accel-Buffering', 'no');
  const stream = fs.createReadStream(apkPath);
  stream.on('error', () => {
    if (!res.headersSent) res.status(500).end('Download failed.');
    else res.end();
  });
  stream.pipe(res);
});

app.get('/download', (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Download WattleLearn V2 (Android APK)</title>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; background: #FAF7F2; color: #1C2426; line-height: 1.6; }
    main { max-width: 520px; margin: 36px auto; background: #FFFFFF; border: 1.5px solid #E8E1D3; border-radius: 24px; padding: 32px 24px; box-shadow: 0 10px 30px rgba(28,36,38,0.08); text-align: center; }
    h1 { color: #095950; margin: 8px 0 6px; font-size: 28px; }
    .pill { display: inline-block; background: #FFF5DA; color: #8A5B00; font-weight: 800; font-size: 12px; padding: 5px 14px; border-radius: 999px; border: 1px solid #F2CF7E; }
    .sub { color: #49565A; font-size: 15px; margin: 6px 0 22px; }
    .btn { display: block; background: #F0A500; color: #1C2426; text-decoration: none; font-weight: 800; font-size: 17px; padding: 16px 20px; border-radius: 16px; border-bottom: 4px solid #C28200; }
    .btn:active { transform: translateY(2px); }
    .steps { text-align: left; background: #FAF7F2; border: 1.5px solid #E8E1D3; border-radius: 16px; padding: 16px 18px; margin-top: 22px; font-size: 14px; color: #49565A; }
    .steps ol { margin: 8px 0 0; padding-left: 20px; }
    .steps li { margin-bottom: 6px; }
    .web { display: inline-block; margin-top: 18px; color: #0D7A6E; font-weight: 700; font-size: 14px; text-decoration: none; }
    @media (max-width: 560px) { main { margin: 16px; padding: 26px 18px; } }
  </style>
</head>
<body>
  <main>
    <span class="pill">ANDROID APK &middot; v2.1.0 &middot; 44 MB</span>
    <h1>WattleLearn V2.1</h1>
    <p class="sub">100% Free &middot; Zero Ads &middot; 240+ NAPLAN Questions &middot; Parent Email Login</p>
    <a class="btn" href="/download/WattleLearn-v2.apk" download="WattleLearn-v2.apk">Download WattleLearn-v2.apk</a>
    <div class="steps">
      <strong>Quick 3-step install:</strong>
      <ol>
        <li>If Chrome asks <em>&ldquo;File might be harmful&rdquo;</em>, tap <strong>Download anyway</strong>.</li>
        <li>Uninstall any older Expo-built V1 app first (v2.0.0 upgrades straight to v2.1.0!).</li>
        <li>Tap <strong>WattleLearn-v2.apk</strong> in Downloads &rarr; allow <strong>Install unknown apps</strong> &rarr; tap <strong>Install anyway</strong> if Play Protect asks.</li>
      </ol>
    </div>
    <a class="web" href="/">Or open the instant web version &rarr;</a>
  </main>
</body>
</html>`);
});

// Serve hashed Expo web assets cleanly with caching
app.use(
  express.static(distDir, {
    index: false,
    maxAge: '1h',
    setHeaders(res, filePath) {
      if (filePath.endsWith('index.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  })
);

// SPA fallback to index.html for all routes
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`WattleLearn running at http://localhost:${PORT}`);
});
