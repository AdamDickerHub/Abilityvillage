import express from "express";
import cookieParser from "cookie-parser";

const COMING_SOON_COOKIE = "abilityhub_preview";

const COMING_SOON_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Coming Soon — Ability Village</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0d1b2e 0%, #0f2744 50%, #0d1b2e 100%);
      font-family: 'DM Sans', sans-serif;
      color: white;
      padding: 1.5rem;
    }
    .card {
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 24px;
      padding: 3rem 2.5rem;
      max-width: 480px;
      width: 100%;
      text-align: center;
      box-shadow: 0 32px 80px rgba(0,0,0,0.4);
    }
    .logo {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 2rem;
    }
    .logo-icon {
      width: 48px; height: 48px;
      background: #2a7d7b;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem;
    }
    .logo-text { font-family: 'Playfair Display', serif; font-size: 1.5rem; font-weight: 700; }
    .logo-text span { color: #e8943a; }
    h1 {
      font-family: 'Playfair Display', serif;
      font-size: 2.5rem;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1rem;
    }
    h1 span { color: #e8943a; }
    .subtitle {
      color: rgba(255,255,255,0.65);
      font-size: 1rem;
      line-height: 1.6;
      margin-bottom: 2.5rem;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(42,125,123,0.25);
      border: 1px solid rgba(42,125,123,0.4);
      color: #7ecfcd;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 0.4rem 1rem;
      border-radius: 999px;
      margin-bottom: 1.5rem;
    }
    .form { display: flex; flex-direction: column; gap: 0.75rem; }
    input[type="password"] {
      width: 100%;
      padding: 0.875rem 1.25rem;
      border-radius: 12px;
      border: 1.5px solid rgba(255,255,255,0.15);
      background: rgba(255,255,255,0.08);
      color: white;
      font-size: 1rem;
      font-family: 'DM Sans', sans-serif;
      outline: none;
      transition: border-color 0.2s;
    }
    input[type="password"]::placeholder { color: rgba(255,255,255,0.35); }
    input[type="password"]:focus { border-color: #e8943a; }
    button {
      width: 100%;
      padding: 0.875rem 1.25rem;
      border-radius: 12px;
      border: none;
      background: #e8943a;
      color: white;
      font-size: 1rem;
      font-weight: 600;
      font-family: 'DM Sans', sans-serif;
      cursor: pointer;
      transition: opacity 0.2s, transform 0.15s;
    }
    button:hover { opacity: 0.9; transform: translateY(-1px); }
    button:active { transform: scale(0.98); }
    .error {
      color: #f87171;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    .features {
      margin-top: 2.5rem;
      padding-top: 2rem;
      border-top: 1px solid rgba(255,255,255,0.08);
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      text-align: left;
    }
    .feature {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.8rem;
      color: rgba(255,255,255,0.55);
    }
    .feature::before { content: "✓"; color: #e8943a; font-weight: 700; flex-shrink: 0; }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">
      <div class="logo-icon">♿</div>
      <div class="logo-text">Ability<span>Hub</span></div>
    </div>
    <div class="badge">🚀 Launching Soon</div>
    <h1>Something <span>Amazing</span><br>Is Coming</h1>
    <p class="subtitle">
      The world's most comprehensive disability and special needs support hub — 
      120+ conditions, 2,050+ professionals, and 15 free tools for families, caregivers, and advocates.
    </p>
    <form class="form" method="POST" action="/__preview-auth">
      <input type="password" name="password" placeholder="Enter preview password" autofocus autocomplete="off" />
      COMING_SOON_ERROR_PLACEHOLDER
      <button type="submit">Preview the Site →</button>
    </form>
    <div class="features">
      <div class="feature">120+ Conditions A–Z</div>
      <div class="feature">2,050+ Professionals</div>
      <div class="feature">Benefits Calculator</div>
      <div class="feature">IEP Prep Wizard</div>
      <div class="feature">Rate My IEP (AI)</div>
      <div class="feature">Spanish Hub</div>
      <div class="feature">Transition Timeline</div>
      <div class="feature">Community Q&amp;A</div>
    </div>
  </div>
</body>
</html>`;

export function registerComingSoon(app: express.Express) {
  const password = process.env.COMING_SOON_PASSWORD;
  if (!password) return; // No password set = feature disabled

  app.use(cookieParser());

  // Handle password form submission
  app.post("/__preview-auth", express.urlencoded({ extended: false }), (req: express.Request, res: express.Response) => {
    const submitted = ((req.body as Record<string, string>).password) ?? "";
    if (submitted === password) {
      res.cookie(COMING_SOON_COOKIE, "1", {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        secure: process.env.NODE_ENV !== "development",
      });
      res.redirect("/");
    } else {
      const html = COMING_SOON_HTML.replace(
        "COMING_SOON_ERROR_PLACEHOLDER",
        '<p class="error">Incorrect password. Please try again.</p>'
      );
      res.status(401).send(html);
    }
  });

  // Gate all non-API, non-asset routes
  app.use((req: express.Request, res: express.Response, next: express.NextFunction) => {
    const cookies = (req.cookies as Record<string, string>) ?? {};
    const bypass = ["/api/", "/manus-storage/", "/__preview-auth", "/sitemap.xml", "/robots.txt", "/favicon"];
    const isExempt = bypass.some(p => req.path.startsWith(p));
    if (isExempt || cookies[COMING_SOON_COOKIE] === "1") return next();
    // Let JS/CSS/font assets through so the page renders correctly
    const isAsset = /\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|map|json)(\?|$)/.test(req.path);
    if (isAsset) return next();
    const html = COMING_SOON_HTML.replace("COMING_SOON_ERROR_PLACEHOLDER", "");
    res.status(200).send(html);
  });
}
