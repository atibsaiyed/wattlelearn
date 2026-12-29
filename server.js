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
