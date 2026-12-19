import { buildFestivalThemesCss } from './festival-themes';

function escAttr(v: string): string {
  return String(v || '').replace(/[&"'<>]/g, (c) => ({ '&': '&amp;', '"': '&quot;', "'": '&#39;', '<': '&lt;', '>': '&gt;' }[c] || c));
}

function baseCss(): string {
  return `
    :root {
      --bg: #141415;
      --sb: #0f0f10;
      --surface: #19191b;
      --surface-2: #232325;
      --border: rgba(237,237,237,0.08);
      --ink: #ededed;
      --ink-2: #a1a1a6;
      --muted: #85858b;
      --brand: #4cc38a;
      --brand-dark: #2ea86f;
      --brand-soft: rgba(76,195,138,0.12);
      --warn: #e5a93b;
      --danger: #e5484d;
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: var(--bg); color: var(--ink); font-family: 'Inter', system-ui, -apple-system, Segoe UI, Roboto, sans-serif; font-size: 15px; line-height: 1.55; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
    code, pre, .mono { font-family: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }
    a { color: inherit; text-decoration: none; }
    .wrap { max-width: 1160px; margin: 0 auto; padding: 0 24px; }
    .nav { position: sticky; top: 0; z-index: 40; background: rgba(20,20,21,0.88); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); }
    .nav-in { display: flex; align-items: center; justify-content: space-between; min-height: 60px; gap: 16px; flex-wrap: wrap; padding: 8px 0; }
    .logo { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 1.05rem; letter-spacing: -0.02em; }
    .logo-img { width: 28px; height: 28px; border-radius: 7px; object-fit: contain; display: block; }
    .nav-links { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; font-size: 0.9rem; color: var(--ink-2); }
    .nav-links a:hover { color: var(--ink); }
    .nav-cta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 36px; padding: 0 16px; border-radius: 8px; font-weight: 500; font-size: 0.88rem; border: 1px solid transparent; cursor: pointer; transition: background 0.15s ease, border-color 0.15s ease; }
    .btn-lg { height: 44px; padding: 0 20px; font-size: 0.92rem; }
    .btn-primary { background: #ededed; color: #141415; box-shadow: inset 0 1px 0 rgba(255,255,255,0.2); }
    .btn-primary:hover { background: #ffffff; }
    .btn-accent { background: var(--brand); color: #091a11; }
    .btn-accent:hover { background: #5ed098; }
    .btn-outline { background: var(--surface-2); border-color: var(--border); color: var(--ink); }
    .btn-outline:hover { border-color: rgba(237,237,237,0.2); background: #2a2a2d; }
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 24px; }
    .badge { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px; font-size: 0.76rem; font-weight: 500; background: var(--surface-2); color: var(--ink-2); border: 1px solid var(--border); }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
    input, select, textarea { width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface-2); color: var(--ink); font-size: 0.92rem; outline: none; font-family: inherit; }
    input:focus, select:focus, textarea:focus { border-color: rgba(237,237,237,0.32); }
    label { display: block; font-size: 0.82rem; color: var(--ink-2); margin-bottom: 6px; font-weight: 500; }
    .field { margin-bottom: 16px; }
    @media (max-width: 900px) { .grid-3, .grid-2 { grid-template-columns: 1fr; } }
  `;
}

export function renderLandingHtml(nonce: string): string {
  const n = escAttr(nonce || '');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>WhatsMsg — WhatsApp API &amp; Multi-Device Automation Platform</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <script nonce="${n}">
    try {
      var c = JSON.parse(localStorage.getItem('siteThemeCache') || 'null');
      if (c && c.effective_theme) document.documentElement.setAttribute('data-theme', c.effective_theme);
    } catch (e) {}
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style nonce="${n}">
    :root {
      --notch-ink: #080809;
      --ink-dark: #0b0d12;
      --cream: #F5F5F0;
      --white: #FFFFFF;
      --primary: #f97316;
      --primary-dark: #ea580c;
      --hx-accent: #f97316;
      --emerald: #10b981;
      --text-dark: #111827;
      --text-muted-light: #4b5563;
      --text-light: #f5f5f7;
      --text-muted-dark: #9ca3af;
      --border-light: rgba(17, 24, 39, 0.09);
      --border-dark: rgba(255, 255, 255, 0.1);
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      background: var(--notch-ink);
      color: var(--text-light);
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      font-size: 16px;
      line-height: 1.6;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
    h1, h2, h3, h4, .font-display { font-family: 'Outfit', system-ui, sans-serif; letter-spacing: -0.025em; }
    a { color: inherit; text-decoration: none; }
    .wrap { max-width: 1180px; margin: 0 auto; padding: 0 24px; }

    /* Welcome Intro Curtain */
    .site-welcome { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; background: var(--notch-ink); transition: opacity 0.45s cubic-bezier(.22, 1, .36, 1), visibility 0.45s; }
    .site-welcome.done { opacity: 0; visibility: hidden; pointer-events: none; }
    .site-welcome-brand { display: flex; align-items: center; gap: 12px; font-family: 'Outfit', sans-serif; font-size: 1.6rem; font-weight: 600; color: #f5f5f7; }
    .site-welcome-mark { width: 38px; height: 38px; border-radius: 10px; object-fit: contain; display: block; animation: welcomeMark 0.55s cubic-bezier(.22, 1, .36, 1) both; }
    .site-welcome-name { animation: welcomeName 0.55s 0.1s cubic-bezier(.22, 1, .36, 1) both; }
    @keyframes welcomeMark { from { transform: translateX(22px) scale(0.9); opacity: 0; } to { transform: none; opacity: 1; } }
    @keyframes welcomeName { from { opacity: 0; filter: blur(6px); transform: translateY(4px); } to { opacity: 1; filter: blur(0); transform: none; } }

    /* Signature Notch Navbar */
    .notch-shell { position: fixed; top: 0; left: 0; right: 0; z-index: 80; display: flex; justify-content: center; padding: 0 24px; pointer-events: none; }
    .notch-header { position: relative; isolation: isolate; width: min(940px, calc(100vw - 48px)); color: #f5f5f7; pointer-events: auto; }
    .notch-surface { position: absolute; inset: 0; z-index: -1; border-radius: 0 0 24px 24px; background: rgba(8, 8, 9, 0.94); backdrop-filter: blur(14px); box-shadow: 0 12px 32px -14px rgba(0,0,0,0.7), inset 0 -1px rgba(255,255,255,0.1); }
    .notch-surface:before, .notch-surface:after { content: ""; position: absolute; top: 0; width: 22px; height: 22px; pointer-events: none; }
    .notch-surface:before { left: -22px; background: radial-gradient(circle at 0 100%, transparent 22px, rgba(8,8,9,0.94) 22.5px); }
    .notch-surface:after { right: -22px; background: radial-gradient(circle at 100% 100%, transparent 22px, rgba(8,8,9,0.94) 22.5px); }
    .notch-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 54px; padding: 0 22px; }
    .notch-lockup { display: inline-flex; align-items: center; gap: 9px; font-family: 'Outfit', sans-serif; font-weight: 600; font-size: 1rem; color: #f5f5f7; }
    .notch-mark { width: 28px; height: 28px; border-radius: 8px; object-fit: contain; display: block; }
    .notch-links { display: flex; align-items: center; gap: 22px; font-size: 0.88rem; color: #b8bcc8; }
    .notch-links a:hover { color: #ffffff; }
    .notch-cta { display: flex; align-items: center; gap: 8px; }
    .notch-menu-btn { display: none; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); color: #fff; border-radius: 8px; width: 34px; height: 34px; cursor: pointer; }
    .mobile-nav { display: none; position: fixed; top: 58px; left: 16px; right: 16px; background: #111216; border: 1px solid var(--border-dark); border-radius: 16px; padding: 16px; z-index: 79; flex-direction: column; gap: 10px; }
    .mobile-nav.open { display: flex; }

    /* Buttons */
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 42px; padding: 0 20px; border-radius: 999px; font-weight: 500; font-size: 0.9rem; border: 1px solid transparent; cursor: pointer; transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease; }
    .btn:hover { transform: translateY(-1px); }
    .btn-sm { height: 34px; padding: 0 14px; font-size: 0.82rem; }
    .btn-primary { background: var(--primary); color: #ffffff; }
    .btn-primary:hover { background: var(--primary-dark); }
    .btn-white { background: #ffffff; color: #080809; }
    .btn-white:hover { background: #e5e7eb; }
    .btn-ghost-dark { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.14); color: #f5f5f7; }
    .btn-ghost-dark:hover { background: rgba(255,255,255,0.12); }

    /* Centered Alphenex-style Hero (.hx-hero) + Festival Theme Layer */
    ${buildFestivalThemesCss()}
    .hx-hero { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 92svh; padding: clamp(120px, 16vh, 168px) 24px 72px; overflow: hidden; background: var(--fest-hero-bg, linear-gradient(180deg, var(--cream) 0%, var(--cream) 58%, var(--white) 100%)); color: var(--fest-ink, var(--text-dark)); text-align: center; transition: background 0.35s ease, color 0.35s ease; }
    .fest-overlay { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
    .fest-halo { position: absolute; inset: 0; pointer-events: none; z-index: 1; background: radial-gradient(ellipse 68% 58% at 50% 50%, var(--fest-halo, transparent) 0%, transparent 72%); }
    .fest-corner { position: absolute; pointer-events: none; opacity: 0.92; }
    .fest-corner--tl { top: 56px; left: 0; width: clamp(120px, 16vw, 220px); }
    .fest-corner--tr { top: 56px; right: 0; width: clamp(120px, 16vw, 220px); transform: scaleX(-1); }
    .fest-corner--bl { bottom: 0; left: 0; width: clamp(130px, 18vw, 240px); }
    .fest-corner--br { bottom: 0; right: 0; width: clamp(130px, 18vw, 240px); transform: scaleX(-1); }
    .fest-banner { display: none; align-items: center; justify-content: center; gap: 8px; max-width: 680px; margin: 0 auto 16px; padding: 7px 16px; border-radius: 999px; background: var(--fest-banner-bg, rgba(255,247,237,0.94)); color: var(--fest-banner-ink, #9A3412); border: 1px solid var(--fest-banner-line, rgba(234,88,12,0.28)); font-size: 0.84rem; font-weight: 500; line-height: 1.4; }
    .fest-banner.is-visible { display: inline-flex; }
    .hx-hero-copy { position: relative; z-index: 3; max-width: 980px; }
    .hx-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 5px 14px; border-radius: 999px; background: var(--white); border: 1px solid var(--border-light); font-size: 0.82rem; font-weight: 500; color: var(--text-muted-light); animation: heroFadeUp 0.6s ease both; }
    .live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--emerald); box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.16); }
    .hx-title { font-family: 'Outfit', sans-serif; font-weight: 600; font-size: clamp(2.5rem, 5.5vw, 4.75rem); line-height: 1.05; letter-spacing: -0.04em; color: var(--fest-ink, #111418); margin: 20px 0 0; animation: heroFadeUp 0.68s 0.06s ease both; }
    .hx-accent { color: var(--fest-accent, var(--hx-accent)); }
    .hx-toggle { position: relative; display: inline-block; width: 1.38em; height: 0.74em; margin: 0 0.12em 0 0.16em; vertical-align: -0.05em; border-radius: 999px; background: #e5e7eb; box-shadow: inset 0 2px 5px rgba(17,20,24,0.18); animation: hxToggleBg 5s ease-in-out infinite; }
    .hx-toggle i { position: absolute; top: 0.09em; left: 0.09em; width: 0.56em; height: 0.56em; border-radius: 50%; background: #ffffff; box-shadow: 0 2px 6px rgba(17,20,24,0.28); animation: hxToggleKnob 5s ease-in-out infinite; }
    @keyframes hxToggleBg { 0%, 40%, 100% { background: #e5e7eb; } 50%, 90% { background: var(--primary); } }
    @keyframes hxToggleKnob { 0%, 40%, 100% { transform: translateX(0); } 50%, 90% { transform: translateX(0.64em); } }
    .hx-lead { max-width: 580px; margin: 22px auto 0; font-size: clamp(1rem, 1.4vw, 1.15rem); color: var(--fest-muted, var(--text-muted-light)); animation: heroFadeUp 0.68s 0.14s ease both; }
    .hx-cta { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 30px; animation: heroFadeUp 0.68s 0.22s ease both; }
    .btn-dark-outline { background: var(--white); border-color: rgba(17,24,39,0.16); color: #111827; }
    .btn-dark-outline:hover { border-color: #111827; background: #f9fafb; }
    html[data-theme="eid"] .hx-eyebrow,
    html[data-theme="maha-shivratri"] .hx-eyebrow,
    html[data-theme="karwa-chauth"] .hx-eyebrow { background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.2); color: #f8fafc; }
    html[data-theme="eid"] .btn-dark-outline,
    html[data-theme="maha-shivratri"] .btn-dark-outline,
    html[data-theme="karwa-chauth"] .btn-dark-outline { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.26); color: #ffffff; }
    html[data-theme="eid"] .hx-tile,
    html[data-theme="maha-shivratri"] .hx-tile,
    html[data-theme="karwa-chauth"] .hx-tile { background: rgba(17,24,39,0.72); border-color: rgba(255,255,255,0.16); color: #fbbf24; }
    .hx-tile { position: absolute; width: 64px; height: 64px; border-radius: 16px; background: var(--white); border: 1px solid rgba(17,24,39,0.08); box-shadow: 0 14px 30px -12px rgba(17,20,24,0.14); display: grid; place-items: center; color: var(--primary); z-index: 2; animation: serviceOrbFloat 6s ease-in-out infinite; }
    .hx-tile svg { width: 26px; height: 26px; stroke: currentColor; fill: none; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
    .hx-tile--tl { top: 22%; left: 7%; animation-delay: 0s; }
    .hx-tile--bl { bottom: 18%; left: 10%; animation-delay: 1.2s; }
    .hx-tile--tr { top: 24%; right: 7%; animation-delay: 0.6s; }
    .hx-tile--br { bottom: 18%; right: 10%; animation-delay: 1.8s; }
    .hx-tile--midl { top: 52%; left: 4%; width: 52px; height: 52px; border-radius: 14px; animation-delay: 2.1s; }
    .hx-tile--midr { top: 50%; right: 4%; width: 52px; height: 52px; border-radius: 14px; animation-delay: 0.9s; }
    @keyframes heroFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
    @keyframes serviceOrbFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }

    /* Marquee Strip */
    .marquee-band { background: #0e1014; border-top: 1px solid var(--border-dark); border-bottom: 1px solid var(--border-dark); padding: 14px 0; overflow: hidden; }
    .marquee-track { display: flex; gap: 36px; width: max-content; animation: workMarquee 26s linear infinite; font-family: 'Outfit', sans-serif; font-size: 0.92rem; color: #9ca3af; }
    .marquee-track span { display: inline-flex; align-items: center; gap: 10px; white-space: nowrap; }
    .marquee-track span::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: var(--primary); }
    @keyframes workMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

    /* Light Cream & White Sections */
    .sec-cream { background: var(--cream); color: var(--text-dark); padding: 88px 0; }
    .sec-white { background: var(--white); color: var(--text-dark); padding: 88px 0; }
    .sec-dark { background: var(--notch-ink); color: var(--text-light); padding: 84px 0; }
    .sec-head { max-width: 660px; margin-bottom: 42px; }
    .sec-head.center { margin: 0 auto 44px; text-align: center; }
    .sec-kicker { font-size: 0.86rem; font-weight: 500; color: var(--primary-dark); margin-bottom: 8px; display: block; }
    .sec-head h2 { font-size: clamp(1.85rem, 3.6vw, 2.75rem); font-weight: 600; line-height: 1.1; margin: 0 0 12px; }
    .sec-head p { margin: 0; font-size: 1rem; opacity: 0.78; }

    /* Bento Grid */
    .bento-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .bento-card { background: var(--white); border: 1px solid var(--border-light); border-radius: 18px; padding: 24px; transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease; }
    .bento-card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px -18px rgba(8,8,9,0.14); border-color: rgba(249, 115, 22, 0.35); }
    .bento-icon { width: 38px; height: 38px; border-radius: 10px; background: rgba(249, 115, 22, 0.12); color: var(--primary); display: grid; place-items: center; margin-bottom: 14px; }
    .bento-icon svg { width: 18px; height: 18px; stroke: currentColor; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    .bento-card h3 { margin: 0 0 8px; font-size: 1.15rem; font-weight: 600; }
    .bento-card p { margin: 0; font-size: 0.92rem; color: var(--text-muted-light); }

    /* Stats Dark Band */
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
    .stat-card { background: #111318; border: 1px solid var(--border-dark); border-radius: 18px; padding: 26px 22px; }
    .stat-num { font-family: 'Outfit', sans-serif; font-size: 2.35rem; font-weight: 600; color: #ffffff; line-height: 1; font-variant-numeric: tabular-nums; }
    .stat-lbl { font-size: 0.88rem; color: #9ca3af; margin-top: 8px; }

    /* 4-Step Timeline */
    .steps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
    .step-card { background: var(--cream); border: 1px solid var(--border-light); border-radius: 18px; padding: 24px; }
    .step-num { font-family: 'Outfit', sans-serif; font-size: 0.84rem; font-weight: 600; color: var(--primary); margin-bottom: 10px; }
    .step-card h3 { margin: 0 0 8px; font-size: 1.12rem; font-weight: 600; }
    .step-card p { margin: 0; font-size: 0.9rem; color: var(--text-muted-light); }

    /* Pricing */
    .toggle-wrap { display: inline-flex; background: var(--white); border: 1px solid var(--border-light); border-radius: 999px; padding: 4px; gap: 4px; margin-top: 18px; }
    .toggle-btn { border: 0; background: transparent; color: var(--text-muted-light); padding: 8px 18px; border-radius: 999px; font-weight: 600; cursor: pointer; font-size: 0.86rem; }
    .toggle-btn.active { background: var(--notch-ink); color: #ffffff; }
    .plans-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .plan-card { background: var(--white); border: 1px solid var(--border-light); border-radius: 20px; padding: 26px; display: flex; flex-direction: column; justify-content: space-between; transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .plan-card:hover { transform: translateY(-4px); box-shadow: 0 20px 44px -20px rgba(8,8,9,0.16); }
    .plan-badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 0.74rem; font-weight: 600; background: rgba(249, 115, 22, 0.12); color: var(--primary-dark); }
    .plan-price { font-family: 'Outfit', sans-serif; font-size: 2.3rem; font-weight: 600; margin: 12px 0 4px; color: var(--text-dark); font-variant-numeric: tabular-nums; }
    .plan-price span { font-size: 0.9rem; color: var(--text-muted-light); font-weight: 400; }
    .plan-list { list-style: none; padding: 0; margin: 18px 0 24px; display: grid; gap: 9px; font-size: 0.9rem; color: #374151; }
    .plan-list li::before { content: "✓ "; color: var(--primary); font-weight: 700; }

    /* FAQ Accordion */
    .faq-list { max-width: 820px; margin: 0 auto; display: grid; gap: 12px; }
    .faq-item { border: 1px solid var(--border-light); border-radius: 14px; background: var(--cream); overflow: hidden; }
    .faq-q { width: 100%; text-align: left; background: transparent; border: 0; padding: 18px 20px; font-family: 'Outfit', sans-serif; font-size: 1.04rem; font-weight: 600; color: var(--text-dark); cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .faq-a { display: none; padding: 0 20px 18px; color: var(--text-muted-light); font-size: 0.94rem; margin: 0; }
    .faq-item.open .faq-a { display: block; animation: heroFadeUp 0.25s ease; }

    /* Alphenex-style Footer (.fx) */
    .fx { background: var(--notch-ink); color: var(--text-light); }
    .fx-hero { position: relative; padding: 92px 24px 72px; text-align: center; overflow: hidden; border-bottom: 1px solid var(--border-dark); }
    .fx-hero-copy { position: relative; z-index: 2; max-width: 640px; margin: 0 auto; }
    .fx-hero h2 { font-size: clamp(2.2rem, 4.6vw, 3.6rem); font-weight: 600; line-height: 1.05; margin: 0 0 14px; color: #ffffff; }
    .fx-hero p { color: #9ca3af; font-size: 1.02rem; margin: 0 0 28px; }
    .fx-float { position: absolute; width: 54px; height: 54px; border-radius: 14px; background: #12141a; border: 1px solid rgba(255,255,255,0.1); display: grid; place-items: center; color: var(--primary); opacity: 0.85; animation: serviceOrbFloat 6s ease-in-out infinite; }
    .fx-float svg { width: 22px; height: 22px; stroke: currentColor; fill: none; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
    .fx-float--a { top: 20%; left: 10%; }
    .fx-float--b { bottom: 20%; left: 14%; animation-delay: 1.1s; }
    .fx-float--c { top: 22%; right: 10%; animation-delay: 0.7s; }
    .fx-float--d { bottom: 20%; right: 14%; animation-delay: 1.6s; }
    .fx-body { padding: 56px 0 36px; }
    .footer-grid { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr; gap: 32px; padding-bottom: 40px; border-bottom: 1px solid var(--border-dark); }
    .footer-col h4 { margin: 0 0 14px; font-size: 0.9rem; color: #ffffff; font-weight: 600; }
    .footer-col a { display: block; color: #9ca3af; font-size: 0.88rem; margin-bottom: 9px; }
    .footer-col a:hover { color: #ffffff; }
    .footer-bottom { padding-top: 24px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; color: #6b7280; font-size: 0.84rem; }

    /* Scroll Reveal */
    .reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.6s cubic-bezier(.22,1,.36,1), transform 0.6s cubic-bezier(.22,1,.36,1); }
    .reveal.in { opacity: 1; transform: none; }

    @media (max-width: 960px) {
      .bento-grid, .plans-grid, .footer-grid { grid-template-columns: 1fr; }
      .stats-grid, .steps-grid { grid-template-columns: repeat(2, 1fr); }
      .notch-links, .notch-cta { display: none; }
      .notch-menu-btn { display: inline-grid; place-items: center; }
      .hx-tile, .fx-float { display: none; }
    }
    @media (max-width: 560px) {
      .stats-grid, .steps-grid { grid-template-columns: 1fr; }
      .hero { padding: 96px 0 56px; }
      .sec-cream, .sec-white, .sec-dark { padding: 60px 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      .site-welcome { display: none; }
      .reveal { opacity: 1; transform: none; }
      .marquee-track { animation: none; }
      .hx-tile, .fx-float, .hx-toggle, .hx-toggle i { animation: none; }
    }
  </style>
</head>
<body>
  <div id="siteWelcome" class="site-welcome">
    <div class="site-welcome-brand">
      <img src="/openwa_logo.webp" alt="WhatsMsg" class="site-welcome-mark" />
      <span class="site-welcome-name">WhatsMsg</span>
    </div>
  </div>

  <div class="notch-shell">
    <header class="notch-header">
      <div class="notch-surface"></div>
      <div class="notch-bar">
        <a href="/" class="notch-lockup">
          <img src="/openwa_logo.webp" alt="WhatsMsg" class="notch-mark" />
          <span>WhatsMsg</span>
        </a>
        <nav class="notch-links">
          <a href="#capabilities">Capabilities</a>
          <a href="#how-it-works">Process</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div class="notch-cta">
          <a href="/portal" class="btn btn-ghost-dark btn-sm">Sign in</a>
          <a href="#pricing" class="btn btn-primary btn-sm">Get started</a>
        </div>
        <button id="btnMobileNav" class="notch-menu-btn" type="button" aria-label="Menu">&#9776;</button>
      </div>
    </header>
  </div>
  <div id="mobileNav" class="mobile-nav">
    <a href="#capabilities">Capabilities</a>
    <a href="#how-it-works">Process</a>
    <a href="#pricing">Pricing</a>
    <a href="#faq">FAQ</a>
    <a href="/portal" class="btn btn-ghost-dark btn-sm">Customer Portal</a>
    <a href="/signup" class="btn btn-primary btn-sm">Create Account</a>
  </div>

  <main>
    <section class="hx-hero">
      <div id="festOverlay" class="fest-overlay" aria-hidden="true"></div>
      <div class="fest-halo" aria-hidden="true"></div>
      <div class="hx-tile hx-tile--tl" aria-hidden="true"><svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
      <div class="hx-tile hx-tile--midl" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg></div>
      <div class="hx-tile hx-tile--bl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
      <div class="hx-tile hx-tile--tr" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></div>
      <div class="hx-tile hx-tile--midr" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></div>
      <div class="hx-tile hx-tile--br" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></div>

      <div class="hx-hero-copy">
        <div id="festBanner" class="fest-banner" role="status" aria-live="polite"></div>
        <span class="hx-eyebrow"><span class="live-dot"></span>Multi-Device WhatsApp API Platform</span>
        <h1 class="hx-title">
          WhatsApp<span class="hx-toggle" aria-hidden="true"><i></i></span>API Platform<br />
          <span class="hx-accent">Built to Scale Fast</span>
        </h1>
        <p class="hx-lead">Launch isolated WhatsApp workspaces in minutes. Pair devices by QR or phone code, enforce per-device monthly quotas, and ship reliable messaging with REST APIs and webhooks.</p>
        <div class="hx-cta">
          <a href="#pricing" class="btn btn-primary">View Plans</a>
          <a href="/portal" class="btn btn-dark-outline">Customer Portal</a>
        </div>
      </div>
    </section>

    <div class="marquee-band">
      <div class="marquee-track">
        <span>Baileys WebSocket Engine</span>
        <span>Isolated Customer Workspaces</span>
        <span>Per-Device Send &amp; Receive Quotas</span>
        <span>Signed Webhooks</span>
        <span>Live Chats Inbox</span>
        <span>Number Registration Checker</span>
        <span>Reusable Message Templates</span>
        <span>Manual UPI + Instant Activation</span>
        <span>Baileys WebSocket Engine</span>
        <span>Isolated Customer Workspaces</span>
        <span>Per-Device Send &amp; Receive Quotas</span>
        <span>Signed Webhooks</span>
        <span>Live Chats Inbox</span>
        <span>Number Registration Checker</span>
      </div>
    </div>

    <section id="capabilities" class="sec-cream">
      <div class="wrap">
        <div class="sec-head reveal">
          <span class="sec-kicker">Capabilities</span>
          <h2>Everything for WhatsApp scale, one workspace</h2>
          <p>Only the capabilities included in your subscribed plan are unlocked inside your dedicated workspace.</p>
        </div>
        <div class="bento-grid">
          <div class="bento-card reveal">
            <div class="bento-icon"><svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
            <h3>REST API &amp; Webhooks</h3>
            <p>Send text, media, and OTPs via <code>x-api-key</code> and receive real-time webhook callbacks on your endpoint.</p>
          </div>
          <div class="bento-card reveal">
            <div class="bento-icon"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg></div>
            <h3>QR &amp; Pairing Code</h3>
            <p>Link WhatsApp devices directly from your portal with QR scan or 8-digit phone pairing code.</p>
          </div>
          <div class="bento-card reveal">
            <div class="bento-icon"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
            <h3>Live Chats Inbox</h3>
            <p>Read active conversations and reply to customers straight from your workspace portal.</p>
          </div>
          <div class="bento-card reveal">
            <div class="bento-icon"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="m8 11 2 2 4-4"/></svg></div>
            <h3>Number Checker</h3>
            <p>Verify whether a phone number is active on WhatsApp before dispatching campaigns.</p>
          </div>
          <div class="bento-card reveal">
            <div class="bento-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
            <h3>Message Templates</h3>
            <p>Create and manage reusable message templates per device for consistent customer replies.</p>
          </div>
          <div class="bento-card reveal">
            <div class="bento-icon"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></div>
            <h3>UPI QR &amp; UTR Billing</h3>
            <p>Simple transparent UPI payments with UTR submission and instant workspace activation on approval.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="sec-dark">
      <div class="wrap">
        <div class="sec-head center reveal">
          <span class="sec-kicker">Architecture</span>
          <h2>Built for reliable delivery</h2>
          <p>Lightweight WebSocket sessions with strict workspace isolation.</p>
        </div>
        <div class="stats-grid">
          <div class="stat-card reveal"><div class="stat-num">100%</div><div class="stat-lbl">Workspace session &amp; API key isolation</div></div>
          <div class="stat-card reveal"><div class="stat-num">0</div><div class="stat-lbl">Browser overhead with Baileys engine</div></div>
          <div class="stat-card reveal"><div class="stat-num">30d</div><div class="stat-lbl">Automatic monthly quota cycle resets</div></div>
          <div class="stat-card reveal"><div class="stat-num">24/7</div><div class="stat-lbl">Real-time webhook event delivery</div></div>
        </div>
      </div>
    </section>

    <section id="how-it-works" class="sec-white">
      <div class="wrap">
        <div class="sec-head reveal">
          <span class="sec-kicker">Process</span>
          <h2>Hello today, live in minutes</h2>
          <p>Four clear steps from signup to sending your first WhatsApp API message.</p>
        </div>
        <div class="steps-grid">
          <div class="step-card reveal"><div class="step-num">01</div><h3>Choose a plan</h3><p>Compare monthly or yearly plans based on device slots, Send/Receive quotas, and features.</p></div>
          <div class="step-card reveal"><div class="step-num">02</div><h3>Pay via UPI</h3><p>Scan the UPI QR inside your portal and submit your 12-digit UTR transaction reference.</p></div>
          <div class="step-card reveal"><div class="step-num">03</div><h3>Admin approval</h3><p>Your subscription activates and unlocks your workspace API key and device pairing.</p></div>
          <div class="step-card reveal"><div class="step-num">04</div><h3>Pair &amp; send</h3><p>Scan the WhatsApp QR code and send messages from the portal or REST API.</p></div>
        </div>
      </div>
    </section>

    <section id="pricing" class="sec-cream">
      <div class="wrap">
        <div class="sec-head center reveal">
          <span class="sec-kicker">Pricing</span>
          <h2>Published plans</h2>
          <p>Live pricing directly from published plans. Monthly quotas reset every billing cycle.</p>
          <div class="toggle-wrap" role="tablist" aria-label="Billing Period">
            <button type="button" class="toggle-btn active" id="btnMonthly">Monthly</button>
            <button type="button" class="toggle-btn" id="btnYearly">Yearly</button>
          </div>
        </div>
        <div id="plansGrid" class="plans-grid">
          <div class="plan-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted-light);">Loading published plans...</div>
        </div>
      </div>
    </section>

    <section id="faq" class="sec-white">
      <div class="wrap">
        <div class="sec-head center reveal">
          <span class="sec-kicker">FAQ</span>
          <h2>Frequently asked questions</h2>
        </div>
        <div class="faq-list">
          <div class="faq-item open"><button class="faq-q" type="button"><span>How does per-device quota work?</span><span>+</span></button><p class="faq-a">Each linked WhatsApp device gets its own monthly Send and Receive limit. Even on Yearly plans, quotas reset every subscription month.</p></div>
          <div class="faq-item"><button class="faq-q" type="button"><span>What happens if Receive limit is reached?</span><span>+</span></button><p class="faq-a">Your WhatsApp session stays connected, while new incoming messages are paused from dashboard, API, webhooks and automation until reset.</p></div>
          <div class="faq-item"><button class="faq-q" type="button"><span>Is my workspace isolated?</span><span>+</span></button><p class="faq-a">Yes. Your sessions, chats, API keys, webhooks, templates and jobs are strictly isolated to your workspace.</p></div>
          <div class="faq-item"><button class="faq-q" type="button"><span>How does plan activation work after UPI payment?</span><span>+</span></button><p class="faq-a">Pay using the UPI QR in your portal, submit your UTR transaction reference, and your workspace activates as soon as Admin approves the payment.</p></div>
        </div>
      </div>
    </section>
  </main>

  <footer class="fx">
    <section class="fx-hero">
      <span class="fx-float fx-float--a" aria-hidden="true"><svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>
      <span class="fx-float fx-float--b" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg></span>
      <span class="fx-float fx-float--c" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>
      <span class="fx-float fx-float--d" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></span>
      <div class="fx-hero-copy reveal">
        <h2>Let's launch<br />what's <span class="hx-accent">next.</span></h2>
        <p>Create your isolated workspace, pick a plan, and connect your first WhatsApp device in minutes.</p>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
          <a href="/signup" class="btn btn-primary">Create Account</a>
          <a href="/portal" class="btn btn-white">Open Customer Portal</a>
        </div>
      </div>
    </section>

    <div class="fx-body">
      <div class="wrap">
        <div class="footer-grid">
        <div class="footer-col">
          <div class="notch-lockup" style="margin-bottom:12px;"><img src="/openwa_logo.webp" alt="WhatsMsg" class="notch-mark" /><span>WhatsMsg</span></div>
          <p style="color:#9ca3af;font-size:0.88rem;max-width:34ch;margin:0;">Multi-device WhatsApp API, live chats, templates, and webhooks with isolated customer workspaces.</p>
        </div>
        <div class="footer-col">
          <h4>Platform</h4>
          <a href="#capabilities">Capabilities</a>
          <a href="#how-it-works">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <div class="footer-col">
          <h4>Workspace</h4>
          <a href="/portal">Customer Portal</a>
          <a href="/signup">Create Account</a>
          <a href="/portal">API &amp; Docs</a>
        </div>
        <div class="footer-col">
          <h4>Administration</h4>
          <a href="/login">Operator Console</a>
          <a href="/admin/plans">Plan Builder</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 WhatsMsg. All rights reserved.</span>
        <span>Built for reliable WhatsApp automation</span>
      </div>
      </div>
    </div>
  </footer>

  <script nonce="${n}">
    (function () {
      setTimeout(function () {
        var w = document.getElementById('siteWelcome');
        if (w) w.classList.add('done');
      }, 650);

      var btnMNav = document.getElementById('btnMobileNav');
      var mNav = document.getElementById('mobileNav');
      if (btnMNav && mNav) {
        btnMNav.addEventListener('click', function () { mNav.classList.toggle('open'); });
        mNav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { mNav.classList.remove('open'); }); });
      }

      document.querySelectorAll('.faq-q').forEach(function (btn) {
        btn.addEventListener('click', function () {
          btn.parentElement.classList.toggle('open');
        });
      });

      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
          });
        }, { threshold: 0.12 });
        document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });
      } else {
        document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
      }

      let period = 'monthly';
      let allPlans = [];
      const grid = document.getElementById('plansGrid');
      const btnM = document.getElementById('btnMonthly');
      const btnY = document.getElementById('btnYearly');

      function esc(s) {
        return String(s == null ? '' : s).replace(/[&"'<>]/g, function (c) {
          return ({ '&': '&amp;', '"': '&quot;', "'": '&#39;', '<': '&lt;', '>': '&gt;' })[c];
        });
      }

      function renderPlans() {
        const list = allPlans.filter(function (p) { return p.billingPeriod === period; });
        if (!list.length) {
          grid.innerHTML = '<div class="plan-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted-light);">No published ' + esc(period) + ' plans are available yet. Please check back soon.</div>';
          return;
        }
        grid.innerHTML = list.map(function (p) {
          const enabledFeatures = Object.keys(p.features || {}).filter(function (k) { return p.features[k]; });
          const enabledPlugins = Object.keys(p.plugins || {}).filter(function (k) { return p.plugins[k]; });
          const suffix = p.billingPeriod === 'yearly' ? '/year' : '/month';
          return '<div class="plan-card">'
            + '<div>'
            + '<span class="plan-badge">' + esc(p.billingPeriod.toUpperCase()) + '</span>'
            + '<h3 style="margin:12px 0 4px;font-size:1.3rem;">' + esc(p.name) + '</h3>'
            + '<p style="margin:0;color:var(--text-muted-light);font-size:0.88rem;">' + esc(p.description || '') + '</p>'
            + '<div class="plan-price">&#8377;' + Number(p.priceInr || 0).toLocaleString('en-IN') + ' <span>' + suffix + '</span></div>'
            + '<ul class="plan-list">'
            + '<li>' + Number(p.deviceLimit || 1) + ' Linked WhatsApp Device(s)</li>'
            + '<li>API Send / dev / mo: ' + (!(p.features && p.features.api_access) ? 'OFF' : (Number(p.monthlySendLimitPerDevice) < 0 ? 'Unlimited' : Number(p.monthlySendLimitPerDevice || 0).toLocaleString('en-IN'))) + '</li>'
            + '<li>API Receive / dev / mo: ' + (!(p.features && p.features.api_access) ? 'OFF' : (Number(p.monthlyReceiveLimitPerDevice) < 0 ? 'Unlimited' : Number(p.monthlyReceiveLimitPerDevice || 0).toLocaleString('en-IN'))) + '</li>'
            + '<li>Bulk Messaging: ' + (p.bulkMessagingEnabled ? ('ON (up to ' + Number(p.bulkMaxRecipients || 0) + ' recipients)') : 'OFF') + '</li>'
            + '<li>Features: ' + (enabledFeatures.length ? esc(enabledFeatures.join(', ')) : 'Core Access') + '</li>'
            + '<li>Plugins: ' + (enabledPlugins.length ? esc(enabledPlugins.join(', ')) : 'None') + '</li>'
            + '</ul>'
            + '</div>'
            + '<a class="btn btn-primary" href="/signup?plan=' + encodeURIComponent(p.slug) + '">Choose ' + esc(p.name) + '</a>'
            + '</div>';
        }).join('');
      }

      btnM.addEventListener('click', function () {
        period = 'monthly';
        btnM.classList.add('active');
        btnY.classList.remove('active');
        renderPlans();
      });
      btnY.addEventListener('click', function () {
        period = 'yearly';
        btnY.classList.add('active');
        btnM.classList.remove('active');
        renderPlans();
      });

      fetch('/api/saas/public/plans')
        .then(function (r) { return r.json(); })
        .then(function (data) {
          allPlans = Array.isArray(data && data.plans) ? data.plans : [];
          renderPlans();
        })
        .catch(function () {
          grid.innerHTML = '<div class="plan-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted-light);">Unable to load pricing right now.</div>';
        });

      function buildCornerSvg(themeId) {
        if (!themeId || themeId === 'default') return '';
        var palettes = {
          diwali: ['#F59E0B', '#EA580C', '#FDE68A'],
          holi: ['#EC4899', '#F59E0B', '#06B6D4'],
          eid: ['#FBBF24', '#10B981', '#FDE68A'],
          'durga-puja': ['#DC2626', '#D97706', '#FEF08A'],
          'chhath-puja': ['#F97316', '#EAB308', '#FED7AA'],
          'christmas-new-year': ['#15803D', '#B91C1C', '#FBBF24'],
          'raksha-bandhan': ['#E11D48', '#F59E0B', '#FECDD3'],
          'ganesh-chaturthi': ['#EA580C', '#FACC15', '#FED7AA'],
          janmashtami: ['#1D4ED8', '#F59E0B', '#93C5FD'],
          'makar-sankranti': ['#0284C7', '#F59E0B', '#EF4444'],
          gurpurab: ['#D97706', '#F59E0B', '#FDE68A'],
          onam: ['#D97706', '#15803D', '#FDE047'],
          'baisakhi-lohri': ['#EA580C', '#EAB308', '#FDE047'],
          'maha-shivratri': ['#818CF8', '#F59E0B', '#C7D2FE'],
          'basant-panchami': ['#EAB308', '#CA8A04', '#FEF08A'],
          'karwa-chauth': ['#F43F5E', '#FBBF24', '#FECDD3']
        };
        var p = palettes[themeId] || palettes.diwali;
        var topGarland = '<svg class="fest-corner fest-corner--tl" viewBox="0 0 220 140" fill="none">'
          + '<path d="M0 0 Q70 55 150 18 Q185 2 220 0 L220 0 L0 0 Z" fill="' + p[2] + '" opacity="0.22"/>'
          + '<path d="M0 10 Q68 62 156 18" stroke="' + p[0] + '" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.75"/>'
          + '<circle cx="38" cy="36" r="10" fill="' + p[0] + '" opacity="0.82"/>'
          + '<circle cx="82" cy="42" r="8" fill="' + p[1] + '" opacity="0.85"/>'
          + '<circle cx="124" cy="32" r="9" fill="' + p[0] + '" opacity="0.78"/>'
          + '<circle cx="164" cy="18" r="6" fill="' + p[1] + '" opacity="0.75"/>'
          + '</svg>';
        var bottomGlow = '<svg class="fest-corner fest-corner--bl" viewBox="0 0 240 160" fill="none">'
          + '<circle cx="44" cy="128" r="68" fill="' + p[0] + '" opacity="0.16"/>'
          + '<circle cx="105" cy="142" r="42" fill="' + p[1] + '" opacity="0.14"/>'
          + '<path d="M22 134 C34 118 54 118 66 134 C54 144 34 144 22 134 Z" fill="' + p[1] + '" opacity="0.75"/>'
          + '<path d="M44 102 C48 111 52 117 44 121 C36 117 40 111 44 102 Z" fill="' + p[0] + '" opacity="0.92"/>'
          + '</svg>';
        return topGarland + topGarland.replace('fest-corner--tl', 'fest-corner--tr') + bottomGlow + bottomGlow.replace('fest-corner--bl', 'fest-corner--br');
      }

      function applyFestivalTheme(cfg) {
        var eff = (cfg && cfg.effective_theme) ? cfg.effective_theme : 'default';
        document.documentElement.setAttribute('data-theme', eff);
        var overlayEl = document.getElementById('festOverlay');
        if (overlayEl) overlayEl.innerHTML = buildCornerSvg(eff);
        var bannerEl = document.getElementById('festBanner');
        if (bannerEl) {
          var msg = (cfg && cfg.banner_message) ? String(cfg.banner_message).trim() : '';
          if (eff !== 'default' && msg) {
            bannerEl.textContent = msg;
            bannerEl.classList.add('is-visible');
          } else {
            bannerEl.textContent = '';
            bannerEl.classList.remove('is-visible');
          }
        }
      }

      try {
        var cachedTheme = JSON.parse(localStorage.getItem('siteThemeCache') || 'null');
        if (cachedTheme) applyFestivalTheme(cachedTheme);
      } catch (e) {}

      fetch('/api/saas/public/theme')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (cfg) {
          if (!cfg) return;
          applyFestivalTheme(cfg);
          try { localStorage.setItem('siteThemeCache', JSON.stringify(cfg)); } catch (e) {}
        })
        .catch(function () {});
    })();
  </script>
</body>
</html>`;
}

function authShellCss(): string {
  return `
    :root { --notch-ink: #080809; --cream: #F5F5F0; --white: #FFFFFF; --primary: #f97316; --primary-dark: #ea580c; --text-dark: #111827; --muted-light: #4b5563; --border-light: rgba(17,24,39,0.1); }
    .auth-canvas { position: relative; min-height: 100vh; display: flex; flex-direction: column; background: linear-gradient(180deg, var(--cream) 0%, var(--cream) 60%, var(--white) 100%); color: var(--text-dark); font-family: 'Inter', system-ui, sans-serif; overflow-x: hidden; }
    .auth-canvas h1, .auth-canvas h2, .auth-canvas .font-display { font-family: 'Outfit', system-ui, sans-serif; letter-spacing: -0.025em; }
    .notch-shell { position: fixed; top: 0; left: 0; right: 0; z-index: 80; display: flex; justify-content: center; padding: 0 24px; pointer-events: none; }
    .notch-header { position: relative; isolation: isolate; width: min(860px, calc(100vw - 48px)); color: #f5f5f7; pointer-events: auto; }
    .notch-surface { position: absolute; inset: 0; z-index: -1; border-radius: 0 0 24px 24px; background: rgba(8,8,9,0.94); backdrop-filter: blur(14px); box-shadow: 0 12px 32px -14px rgba(0,0,0,0.65), inset 0 -1px rgba(255,255,255,0.1); }
    .notch-surface:before, .notch-surface:after { content: ""; position: absolute; top: 0; width: 22px; height: 22px; pointer-events: none; }
    .notch-surface:before { left: -22px; background: radial-gradient(circle at 0 100%, transparent 22px, rgba(8,8,9,0.94) 22.5px); }
    .notch-surface:after { right: -22px; background: radial-gradient(circle at 100% 100%, transparent 22px, rgba(8,8,9,0.94) 22.5px); }
    .notch-bar { display: flex; align-items: center; justify-content: space-between; gap: 14px; height: 54px; padding: 0 22px; }
    .notch-lockup { display: inline-flex; align-items: center; gap: 9px; font-family: 'Outfit', sans-serif; font-weight: 600; font-size: 1rem; color: #f5f5f7; text-decoration: none; }
    .notch-mark { width: 28px; height: 28px; border-radius: 8px; object-fit: contain; display: block; }
    .notch-links { display: flex; align-items: center; gap: 18px; font-size: 0.88rem; color: #b8bcc8; }
    .notch-links a:hover { color: #fff; }
    .auth-stage { position: relative; flex: 1; display: flex; align-items: center; justify-content: center; padding: 108px 20px 64px; }
    .auth-card { position: relative; z-index: 3; width: 100%; max-width: 470px; background: var(--white); border: 1px solid var(--border-light); border-radius: 22px; padding: 32px; box-shadow: 0 24px 60px -18px rgba(17,20,24,0.14); animation: authRise 0.65s cubic-bezier(.22,1,.36,1) both; }
    .auth-card h1 { margin: 12px 0 6px; font-size: 1.85rem; font-weight: 600; color: #111418; }
    .auth-eyebrow { display: inline-flex; align-items: center; gap: 7px; padding: 4px 12px; border-radius: 999px; background: rgba(249,115,22,0.1); color: #ea580c; font-size: 0.78rem; font-weight: 600; }
    .auth-card label { color: #374151; font-weight: 500; font-size: 0.84rem; }
    .auth-card input, .auth-card select { background: #f9fafb; border: 1px solid rgba(17,24,39,0.14); color: #111827; border-radius: 10px; padding: 11px 13px; }
    .auth-card input:focus, .auth-card select:focus { border-color: var(--primary); background: #fff; }
    .auth-btn { display: inline-flex; align-items: center; justify-content: center; height: 44px; padding: 0 22px; border-radius: 999px; font-weight: 600; font-size: 0.92rem; border: 1px solid transparent; cursor: pointer; background: var(--primary); color: #fff; transition: transform 0.18s ease, background 0.18s ease; text-decoration: none; }
    .auth-btn:hover { background: var(--primary-dark); transform: translateY(-1px); }
    .auth-btn-sm { height: 34px; padding: 0 14px; font-size: 0.82rem; }
    .auth-btn-ghost { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.14); color: #f5f5f7; }
    .auth-btn-ghost:hover { background: rgba(255,255,255,0.14); }
    .hx-tile { position: absolute; width: 58px; height: 58px; border-radius: 15px; background: var(--white); border: 1px solid rgba(17,24,39,0.08); box-shadow: 0 14px 30px -12px rgba(17,20,24,0.12); display: grid; place-items: center; color: var(--primary); z-index: 2; animation: authOrb 6s ease-in-out infinite; }
    .hx-tile svg { width: 24px; height: 24px; stroke: currentColor; fill: none; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
    .hx-tile--a { top: 22%; left: 10%; }
    .hx-tile--b { bottom: 20%; left: 13%; animation-delay: 1.2s; }
    .hx-tile--c { top: 24%; right: 10%; animation-delay: 0.7s; }
    .hx-tile--d { bottom: 20%; right: 13%; animation-delay: 1.7s; }
    .auth-foot { background: var(--notch-ink); color: #9ca3af; padding: 20px 24px; font-size: 0.84rem; border-top: 1px solid rgba(255,255,255,0.08); }
    .auth-foot-in { max-width: 1120px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
    @keyframes authRise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
    @keyframes authOrb { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
    @media (max-width: 900px) { .hx-tile, .notch-links { display: none; } }
  `;
}

export function renderSignupHtml(nonce: string): string {
  const n = escAttr(nonce || '');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Create Account — WhatsMsg</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style nonce="${n}">
    ${baseCss()}
    ${authShellCss()}
    .msg { margin-top: 12px; font-size: 0.9rem; }
  </style>
</head>
<body class="auth-canvas">
  <div class="notch-shell">
    <header class="notch-header">
      <div class="notch-surface"></div>
      <div class="notch-bar">
        <a href="/" class="notch-lockup"><img src="/openwa_logo.webp" alt="WhatsMsg" class="notch-mark" /><span>WhatsMsg</span></a>
        <nav class="notch-links"><a href="/#capabilities">Capabilities</a><a href="/#pricing">Pricing</a><a href="/#faq">FAQ</a></nav>
        <div style="display:flex;gap:8px;align-items:center;">
          <a href="/portal" class="auth-btn auth-btn-sm auth-btn-ghost">Sign in</a>
        </div>
      </div>
    </header>
  </div>

  <main class="auth-stage">
    <div class="hx-tile hx-tile--a" aria-hidden="true"><svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
    <div class="hx-tile hx-tile--b" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg></div>
    <div class="hx-tile hx-tile--c" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
    <div class="hx-tile hx-tile--d" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></div>

    <div class="auth-card">
      <span class="auth-eyebrow">New Workspace</span>
      <h1>Create your <span style="color:#f97316;">workspace</span></h1>
      <p style="margin:0 0 20px;color:var(--muted-light);font-size:0.92rem;">Sign up, verify your email, and activate your WhatsApp plan.</p>
      <form id="signupForm">
        <div class="field"><label for="name">Full Name</label><input id="name" required placeholder="Rohan Kumar" /></div>
        <div class="field"><label for="businessName">Business Name</label><input id="businessName" required placeholder="Aradhya Enterprises" /></div>
        <div class="field"><label for="email">Work Email</label><input id="email" type="email" required placeholder="you@company.com" /></div>
        <div class="field"><label for="phone">Phone / WhatsApp (Optional)</label><input id="phone" placeholder="+91 9876543210" /></div>
        <div class="field"><label for="password">Password (min 8 characters)</label><input id="password" type="password" minlength="8" required /></div>
        <div class="field"><label for="planSlug">Selected Plan</label><select id="planSlug"><option value="">Select later in portal</option></select></div>
        <button class="auth-btn" style="width:100%;" type="submit">Create Account &amp; Verify Email</button>
      </form>
      <div id="msg" class="msg"></div>
      <p style="margin:16px 0 0;font-size:0.86rem;color:var(--muted-light);text-align:center;">Already have an account? <a href="/portal" style="color:#ea580c;font-weight:600;">Sign in</a></p>
    </div>
  </main>

  <footer class="auth-foot">
    <div class="auth-foot-in">
      <span>&copy; 2026 WhatsMsg</span>
      <div style="display:flex;gap:16px;"><a href="/">Home</a><a href="/#pricing">Pricing</a><a href="/portal">Customer Portal</a></div>
    </div>
  </footer>
  <script nonce="${n}">
    (function () {
      const qs = new URLSearchParams(window.location.search);
      const prePlan = qs.get('plan') || '';
      const sel = document.getElementById('planSlug');
      fetch('/api/saas/public/plans')
        .then(function (r) { return r.json(); })
        .then(function (d) {
          (d.plans || []).forEach(function (p) {
            const opt = document.createElement('option');
            opt.value = p.slug;
            opt.textContent = p.name + ' (' + p.billingPeriod + ' - INR ' + p.priceInr + ')';
            if (p.slug === prePlan) opt.selected = true;
            sel.appendChild(opt);
          });
        });

      document.getElementById('signupForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const msg = document.getElementById('msg');
        msg.style.color = '#4b5563';
        msg.textContent = 'Creating workspace...';
        const res = await fetch('/api/saas/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: document.getElementById('name').value,
            businessName: document.getElementById('businessName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            password: document.getElementById('password').value,
            planSlug: sel.value || undefined
          })
        });
        const data = await res.json().catch(function () { return {}; });
        if (!res.ok) {
          msg.style.color = '#dc2626';
          msg.textContent = data.message || 'Signup failed.';
          return;
        }
        msg.style.color = '#059669';
        msg.innerHTML = 'Account created! Verify your email to continue: <a href="' + data.verifyUrl + '" style="text-decoration:underline;font-weight:700;">Verify Email Now</a>';
      });
    })();
  </script>
</body>
</html>`;
}

export function renderVerifyEmailHtml(nonce: string): string {
  const n = escAttr(nonce || '');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Verify Email — WhatsMsg</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style nonce="${n}">${baseCss()}${authShellCss()}</style>
</head>
<body class="auth-canvas">
  <div class="notch-shell">
    <header class="notch-header">
      <div class="notch-surface"></div>
      <div class="notch-bar">
        <a href="/" class="notch-lockup"><img src="/openwa_logo.webp" alt="WhatsMsg" class="notch-mark" /><span>WhatsMsg</span></a>
        <a href="/portal" class="auth-btn auth-btn-sm auth-btn-ghost">Customer Portal</a>
      </div>
    </header>
  </div>
  <main class="auth-stage">
    <div class="auth-card" style="text-align:center;">
      <span class="auth-eyebrow">Verification</span>
      <h1>Email Verification</h1>
      <p id="status" style="color:var(--muted-light);">Verifying your email...</p>
      <a id="goBtn" href="/portal" class="auth-btn" style="display:none;margin-top:14px;">Open Customer Portal</a>
    </div>
  </main>
  <footer class="auth-foot"><div class="auth-foot-in"><span>&copy; 2026 WhatsMsg</span><a href="/">Back to Home</a></div></footer>
  <script nonce="${n}">
    (function () {
      const token = new URLSearchParams(window.location.search).get('token') || '';
      const status = document.getElementById('status');
      const goBtn = document.getElementById('goBtn');
      if (!token) { status.textContent = 'Missing verification token.'; return; }
      fetch('/api/saas/auth/verify-email?token=' + encodeURIComponent(token))
        .then(async function (r) { return { ok: r.ok, d: await r.json() }; })
        .then(function (x) {
          if (!x.ok) { status.style.color = '#dc2626'; status.textContent = x.d.message || 'Verification failed.'; return; }
          status.style.color = '#059669';
          status.textContent = 'Email verified! Your workspace is ready.';
          goBtn.style.display = 'inline-flex';
        })
        .catch(function () { status.textContent = 'Network error during verification.'; });
    })();
  </script>
</body>
</html>`;
}

export function renderCustomerPortalHtml(nonce: string): string {
  const n = escAttr(nonce || '');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Workspace Portal — WhatsMsg</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style nonce="${n}">
    ${baseCss()}
    ${authShellCss()}
    :root { --sb-bg: #0f0f10; --card-bg: #19191b; --main-bg: #141415; --raised-bg: #232325; --green: #4cc38a; --green-soft: rgba(76,195,138,0.12); }
    body { background: var(--main-bg); margin: 0; }
    .auth-wrap { min-height: 100vh; display: flex; flex-direction: column; }
    .auth-box { max-width: 440px; width: 100%; margin: 56px auto; background: var(--card-bg); }
    .shell { display: none; min-height: 100vh; }
    .sidebar { width: 248px; background: var(--sb-bg); border-right: 1px solid var(--border); display: flex; flex-direction: column; padding: 16px 12px; position: fixed; top: 0; bottom: 0; left: 0; z-index: 40; transition: transform 0.2s ease; }
    .sb-brand { display: flex; align-items: center; gap: 10px; padding: 4px 8px 16px; border-bottom: 1px solid var(--border); margin-bottom: 12px; text-decoration: none; color: var(--ink); }
    .sb-brand .logo-img { width: 32px; height: 32px; }
    .sb-sub { font-size: 0.72rem; color: var(--muted); display: block; margin-top: 2px; }
    .sb-nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
    .sb-item { display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 12px; border-radius: 8px; color: var(--ink-2); background: transparent; border: none; font-size: 0.88rem; font-weight: 500; cursor: pointer; text-align: left; width: 100%; transition: background 0.15s, color 0.15s; }
    .sb-item svg { width: 16px; height: 16px; flex-shrink: 0; color: var(--muted); stroke: currentColor; fill: none; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
    .sb-item:hover { background: rgba(237,237,237,0.04); color: var(--ink); }
    .sb-item:hover svg { color: var(--ink-2); }
    .sb-item.active { background: var(--raised-bg); color: var(--ink); }
    .sb-item.active svg { color: var(--green); }
    .sb-footer { border-top: 1px solid var(--border); padding-top: 12px; display: flex; flex-direction: column; gap: 8px; }
    .main-area { flex: 1; margin-left: 248px; min-width: 0; display: flex; flex-direction: column; }
    .topbar { height: 60px; padding: 0 24px; border-bottom: 1px solid var(--border); background: rgba(20,20,21,0.85); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: space-between; gap: 12px; position: sticky; top: 0; z-index: 20; }
    .topbar-left { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .menu-btn { display: none; background: var(--raised-bg); border: 1px solid var(--border); color: var(--ink); border-radius: 8px; padding: 6px 10px; cursor: pointer; font-size: 1rem; }
    .content { padding: 24px; max-width: 1280px; width: 100%; margin: 0 auto; box-sizing: border-box; }
    .kpi-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-bottom: 20px; }
    .kpi-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: 20px; }
    .kpi-label { font-size: 0.78rem; color: var(--muted); font-weight: 500; }
    .kpi-val { font-size: 1.65rem; font-weight: 500; color: var(--ink); margin-top: 8px; font-variant-numeric: tabular-nums; line-height: 1.1; }
    .kpi-sub { font-size: 0.78rem; color: var(--muted); margin-top: 6px; }
    .panel { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: 20px; margin-bottom: 16px; }
    .panel h3 { margin: 0 0 8px; font-size: 1rem; font-weight: 500; }
    .tab-pane { display: none; }
    .tab-pane.active { display: block; }
    .lock-banner { background: rgba(229,169,59,0.1); border: 1px solid rgba(229,169,59,0.28); color: #f2c97d; padding: 14px 16px; border-radius: 10px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; font-size: 0.9rem; }
    .pill { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px; font-size: 0.75rem; font-weight: 500; }
    .pill-green { background: rgba(76,195,138,0.12); color: #4cc38a; border: 1px solid rgba(76,195,138,0.28); }
    .pill-amber { background: rgba(229,169,59,0.12); color: #e5a93b; border: 1px solid rgba(229,169,59,0.28); }
    .pill-red { background: rgba(229,72,77,0.12); color: #e5484d; border: 1px solid rgba(229,72,77,0.28); }
    .pill-gray { background: var(--raised-bg); color: var(--ink-2); border: 1px solid var(--border); }
    table.tbl { width: 100%; border-collapse: collapse; font-size: 0.87rem; }
    table.tbl th { text-align: left; padding: 10px 8px; border-bottom: 1px solid var(--border); color: var(--muted); font-size: 0.78rem; font-weight: 500; }
    table.tbl td { padding: 11px 8px; border-bottom: 1px solid rgba(237,237,237,0.05); vertical-align: middle; }
    .btn-sm { height: 32px; padding: 0 12px; font-size: 0.8rem; border-radius: 7px; }
    .code-box { background: var(--sb-bg); border: 1px solid var(--border); border-radius: 8px; padding: 14px; font-family: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.8rem; color: var(--ink-2); overflow-x: auto; white-space: pre-wrap; word-break: break-word; }
    .modal-bg { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.72); z-index: 60; align-items: center; justify-content: center; padding: 16px; }
    .modal-bg.open { display: flex; }
    .modal-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; max-width: 440px; width: 100%; padding: 24px; }
    .qr-frame { background: #fff; border-radius: 10px; padding: 12px; display: inline-flex; align-items: center; justify-content: center; min-width: 220px; min-height: 220px; margin: 12px 0; }
    .dev-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
    .dev-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: 18px; display: flex; flex-direction: column; gap: 12px; }
    .dev-card-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
    .dev-card-title { font-size: 1rem; font-weight: 500; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dev-rows { display: grid; }
    .dev-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 9px 0; border-bottom: 1px solid rgba(237,237,237,0.06); font-size: 0.84rem; }
    .dev-row:last-child { border-bottom: none; }
    .dev-row-k { color: var(--muted); font-size: 0.78rem; }
    .dev-row-v { color: var(--ink); font-variant-numeric: tabular-nums; text-align: right; }
    .dev-actions { display: flex; flex-wrap: wrap; gap: 8px; padding-top: 4px; }
    .dev-actions svg { width: 14px; height: 14px; stroke: currentColor; fill: none; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
    .chat-shell { display: grid; grid-template-columns: 330px 1fr; gap: 16px; height: calc(100vh - 210px); min-height: 480px; }
    .chat-pane { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; display: flex; flex-direction: column; overflow: hidden; min-height: 0; }
    .chat-pane-head { padding: 14px 16px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .chat-list-scroll { flex: 1; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 4px; }
    .chat-row { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px; border-radius: 9px; border: 1px solid transparent; background: transparent; color: var(--ink); cursor: pointer; text-align: left; }
    .chat-row:hover { background: rgba(237,237,237,0.04); }
    .chat-row.active { background: var(--raised-bg); border-color: var(--border); }
    .chat-avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--raised-bg); border: 1px solid var(--border); display: grid; place-items: center; font-size: 0.84rem; font-weight: 600; color: var(--green); flex-shrink: 0; }
    .chat-meta { flex: 1; min-width: 0; }
    .chat-name-row { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
    .chat-name { font-size: 0.88rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .chat-time { font-size: 0.72rem; color: var(--muted); flex-shrink: 0; }
    .chat-prev-row { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-top: 2px; }
    .chat-prev { font-size: 0.78rem; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .chat-unread { background: var(--green); color: #091a11; font-size: 0.7rem; font-weight: 600; border-radius: 999px; padding: 1px 7px; flex-shrink: 0; }
    .msg-scroll { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 8px; background: var(--sb-bg); }
    .msg-bubble { max-width: 74%; padding: 9px 13px; border-radius: 12px; font-size: 0.88rem; line-height: 1.45; word-break: break-word; }
    .msg-in { align-self: flex-start; background: var(--raised-bg); color: var(--ink); border-bottom-left-radius: 4px; }
    .msg-out { align-self: flex-end; background: rgba(76,195,138,0.16); border: 1px solid rgba(76,195,138,0.24); color: var(--ink); border-bottom-right-radius: 4px; }
    .msg-ts { font-size: 0.68rem; color: var(--muted); margin-top: 4px; text-align: right; }
    .chat-list-scroll, .msg-scroll { scrollbar-width: thin; scrollbar-color: #3a3a3e transparent; }
    .chat-list-scroll::-webkit-scrollbar, .msg-scroll::-webkit-scrollbar { width: 6px; }
    .chat-list-scroll::-webkit-scrollbar-track, .msg-scroll::-webkit-scrollbar-track { background: transparent; }
    .chat-list-scroll::-webkit-scrollbar-thumb, .msg-scroll::-webkit-scrollbar-thumb { background: #3a3a3e; border-radius: 999px; }
    .chat-filters { display: flex; gap: 6px; padding: 8px 12px; border-bottom: 1px solid var(--border); }
    .chat-flt { border: 1px solid var(--border); background: transparent; color: var(--muted); border-radius: 999px; padding: 3px 10px; font-size: 0.74rem; cursor: pointer; }
    .chat-flt.active { background: var(--raised-bg); color: var(--ink); border-color: rgba(237,237,237,0.2); }
    @media (max-width: 900px) { .chat-shell { grid-template-columns: 1fr; height: auto; } .chat-pane { min-height: 360px; max-height: 460px; } }
    .backdrop { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 35; }
    @media (max-width: 960px) {
      .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .sidebar { transform: translateX(-100%); }
      .sidebar.open { transform: translateX(0); }
      .backdrop.open { display: block; }
      .main-area { margin-left: 0; }
      .menu-btn { display: inline-flex; }
    }
    @media (max-width: 560px) {
      .kpi-grid { grid-template-columns: 1fr; }
      .content { padding: 14px; }
    }
  </style>
</head>
<body>
  <div id="loginView" class="auth-canvas" style="display:none;">
    <div class="notch-shell">
      <header class="notch-header">
        <div class="notch-surface"></div>
        <div class="notch-bar">
          <a href="/" class="notch-lockup"><img src="/openwa_logo.webp" alt="WhatsMsg" class="notch-mark" /><span>WhatsMsg</span></a>
          <nav class="notch-links"><a href="/#capabilities">Capabilities</a><a href="/#pricing">Pricing</a><a href="/#faq">FAQ</a></nav>
          <div style="display:flex;gap:8px;align-items:center;">
            <a href="/signup" class="auth-btn auth-btn-sm">Create Account</a>
          </div>
        </div>
      </header>
    </div>
    <main class="auth-stage">
      <div class="hx-tile hx-tile--a" aria-hidden="true"><svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
      <div class="hx-tile hx-tile--b" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg></div>
      <div class="hx-tile hx-tile--c" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
      <div class="hx-tile hx-tile--d" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></div>

      <div class="auth-card">
        <span class="auth-eyebrow">Customer Portal</span>
        <h1>Sign in to <span style="color:#f97316;">WhatsMsg</span></h1>
        <p style="margin:0 0 20px;color:var(--muted-light);font-size:0.92rem;">Manage your WhatsApp devices, API keys, webhooks, and billing.</p>
        <form id="loginForm">
          <div class="field"><label for="lEmail">Email</label><input id="lEmail" type="email" placeholder="you@company.com" required /></div>
          <div class="field"><label for="lPass">Password</label><input id="lPass" type="password" placeholder="Enter your password" required /></div>
          <button class="auth-btn" style="width:100%;" type="submit">Sign In</button>
        </form>
        <div id="lMsg" style="margin-top:12px;font-size:0.88rem;"></div>
        <p style="margin:16px 0 0;font-size:0.86rem;color:var(--muted-light);text-align:center;">New here? <a href="/signup" style="color:#ea580c;font-weight:600;">Create an account</a></p>
      </div>
    </main>
    <footer class="auth-foot">
      <div class="auth-foot-in">
        <span>&copy; 2026 WhatsMsg</span>
        <div style="display:flex;gap:16px;"><a href="/">Home</a><a href="/#pricing">Pricing</a><a href="/signup">Create Account</a></div>
      </div>
    </footer>
  </div>

  <div id="dashShell" class="shell">
    <div id="sbBackdrop" class="backdrop"></div>
    <aside id="sidebar" class="sidebar">
      <a href="/" class="sb-brand">
        <img src="/openwa_logo.webp" alt="WhatsMsg" class="logo-img" />
        <div>
          <strong style="font-size:1.05rem;">WhatsMsg</strong>
          <span class="sb-sub">Workspace Portal</span>
        </div>
      </a>
      <nav class="sb-nav">
        <button class="sb-item active" data-tab="overview" type="button"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg><span>Dashboard</span></button>
        <button class="sb-item" data-tab="devices" type="button"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg><span>Devices &amp; QR</span></button>
        <button class="sb-item" data-tab="chats" type="button"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>Chats</span></button>
        <button class="sb-item" data-tab="checker" type="button"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="m8 11 2 2 4-4"/></svg><span>Number checker</span></button>
        <button class="sb-item" data-tab="templates" type="button"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg><span>Templates</span></button>
        <button class="sb-item" data-tab="tester" type="button"><svg viewBox="0 0 24 24"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg><span>Message tester</span></button>
        <button class="sb-item" data-tab="webhooks" type="button"><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span>Webhooks</span></button>
        <button class="sb-item" data-tab="billing" type="button"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg><span>Billing &amp; plans</span></button>
        <button class="sb-item" data-tab="apidocs" type="button"><svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg><span>API &amp; docs</span></button>
      </nav>
      <div class="sb-footer">
        <div style="font-size:0.78rem;color:var(--muted);padding:0 6px;">
          <div id="sbWsName" style="color:#f8fafc;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Workspace</div>
          <div id="sbEmail" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">-</div>
        </div>
        <button id="btnLogout" class="btn btn-outline btn-sm" style="width:100%;" type="button">Logout</button>
      </div>
    </aside>

    <div class="main-area">
      <header class="topbar">
        <div class="topbar-left">
          <button id="btnMenu" class="menu-btn" type="button" aria-label="Menu">&#9776;</button>
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <h2 id="pageTitle" style="margin:0;font-size:1.15rem;">Dashboard</h2>
              <span id="subBadge" class="pill pill-gray">Checking...</span>
            </div>
            <div id="wsMeta" style="font-size:0.78rem;color:var(--muted);">Loading workspace...</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button id="btnRefreshAll" class="btn btn-outline btn-sm" type="button">Refresh</button>
        </div>
      </header>

      <div class="content">
        <div id="lockBanner" class="lock-banner" style="display:none;">
          <div><strong>Payment Pending / No Active Plan:</strong> Device pairing, API keys, webhooks, and messaging are locked until your plan payment is verified.</div>
          <button class="btn btn-primary btn-sm" id="btnGoBilling" type="button">Activate Plan</button>
        </div>

        <!-- TAB: OVERVIEW -->
        <section id="tab-overview" class="tab-pane active">
          <div class="kpi-grid">
            <div class="kpi-card">
              <div class="kpi-label">Current Plan</div>
              <div id="planName" class="kpi-val">No Plan</div>
              <div id="planSub" class="kpi-sub">Select a plan to activate</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Linked Devices</div>
              <div id="devUsage" class="kpi-val">0 / 0</div>
              <div id="devSub" class="kpi-sub">Active WhatsApp sessions</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Monthly Messages</div>
              <div id="msgUsage" class="kpi-val">0</div>
              <div id="msgSub" class="kpi-sub">Sent + Received this cycle</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Plan expiry</div>
              <div id="planExpiry" class="kpi-val">-</div>
              <div id="expirySub" class="kpi-sub">Active billing cycle</div>
            </div>
          </div>

          <div class="grid-2">
            <div class="panel">
              <h3>Subscribe / Renew Plan (UPI)</h3>
              <p style="margin:0 0 12px;color:var(--muted);font-size:0.86rem;">Instant activation after UPI payment verification.</p>
              <div class="field"><label for="buyPlanSelect">Select Published Plan</label><select id="buyPlanSelect"></select></div>
              <button id="btnPayNow" class="btn btn-primary" type="button">Pay Now</button>
              <div id="payMsg" style="margin-top:10px;font-size:0.86rem;"></div>
            </div>
            <div class="panel">
              <h3>Workspace API Key</h3>
              <p style="margin:0 0 12px;color:var(--muted);font-size:0.86rem;">Pass this key in the <code>x-api-key</code> header for all REST API requests.</p>
              <div id="apiKeyList" style="font-size:0.88rem;margin-bottom:12px;"></div>
              <button id="btnRotateKey" class="btn btn-outline" type="button">Generate / Rotate API Key</button>
              <div id="newKeyBox" style="margin-top:10px;font-size:0.84rem;word-break:break-all;"></div>
            </div>
          </div>

          <div class="panel" style="overflow-x:auto;">
            <h3>Per-Device Monthly Send &amp; Receive Usage</h3>
            <table class="tbl">
              <thead><tr><th>Device</th><th>Status</th><th>Send (Used / Limit)</th><th>Receive (Used / Limit)</th><th>Quota Reset</th></tr></thead>
              <tbody id="usageBody"><tr><td colspan="5" style="color:var(--muted);">No devices linked yet.</td></tr></tbody>
            </table>
          </div>
        </section>

        <!-- TAB: DEVICES & QR -->
        <section id="tab-devices" class="tab-pane">
          <div class="panel">
            <h3>Add New WhatsApp Device</h3>
            <p style="margin:0 0 12px;color:var(--muted);font-size:0.86rem;">Create a WhatsApp session and pair it via QR Code or 8-digit Phone Pairing Code.</p>
            <form id="createDevForm" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;">
              <div class="field" style="flex:1;min-width:220px;margin:0;">
                <label for="newDevName">Device Name</label>
                <input id="newDevName" type="text" placeholder="e.g. Support-WA-1" required minlength="2" />
              </div>
              <button class="btn btn-primary" type="submit">+ Add &amp; Pair Device</button>
            </form>
            <div id="devActionMsg" style="margin-top:10px;font-size:0.86rem;"></div>
          </div>

          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <h3 style="margin:0;">Connected devices</h3>
              <button id="btnReloadDevs" class="btn btn-outline btn-sm" type="button">Reload</button>
            </div>
            <div id="devicesBody" class="dev-grid"><div style="color:var(--muted);font-size:0.88rem;">Loading devices...</div></div>
          </div>
        </section>

        <!-- TAB: MESSAGE TESTER -->
        <section id="tab-tester" class="tab-pane">
          <div class="grid-2">
            <div class="panel">
              <h3>Send Test WhatsApp Message</h3>
              <p style="margin:0 0 14px;color:var(--muted);font-size:0.86rem;">Test live message delivery from any connected device in your workspace.</p>
              <form id="testMsgForm">
                <div class="field"><label for="testDevSelect">Select Device</label><select id="testDevSelect" required></select></div>
                <div class="field"><label for="testChatId">Recipient Number (with country code)</label><input id="testChatId" type="text" placeholder="e.g. 919876543210" required /></div>
                <div class="field"><label for="testMsgText">Message Text</label><textarea id="testMsgText" rows="3" placeholder="Hello from WhatsMsg!" required></textarea></div>
                <button class="btn btn-primary" type="submit">Send Message</button>
              </form>
              <div id="testMsgStatus" style="margin-top:10px;font-size:0.86rem;"></div>
            </div>
            <div class="panel">
              <h3>API Response</h3>
              <div id="testMsgResp" class="code-box">Send a test message to inspect the live JSON response.</div>
            </div>
          </div>
        </section>

        <!-- TAB: WEBHOOKS -->
        <section id="tab-webhooks" class="tab-pane">
          <div class="panel">
            <h3>Configure Session Webhooks</h3>
            <p style="margin:0 0 14px;color:var(--muted);font-size:0.86rem;">Receive real-time POST callbacks when messages arrive or delivery status changes.</p>
            <div class="field" style="max-width:340px;"><label for="whDevSelect">Select Device</label><select id="whDevSelect"></select></div>
            <form id="createWhForm" style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;">
              <div class="field" style="flex:1;min-width:260px;margin:0;">
                <label for="whUrl">Webhook Endpoint URL (HTTPS)</label>
                <input id="whUrl" type="url" placeholder="https://yourdomain.com/whatsapp-webhook" required />
              </div>
              <button class="btn btn-primary" type="submit">+ Add Webhook</button>
            </form>
            <div id="whMsg" style="margin-top:10px;font-size:0.86rem;"></div>
          </div>

          <div class="panel" style="overflow-x:auto;">
            <h3>Active Webhooks</h3>
            <table class="tbl">
              <thead><tr><th>URL</th><th>Events</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody id="whBody"><tr><td colspan="4" style="color:var(--muted);">Select a device to view webhooks.</td></tr></tbody>
            </table>
          </div>
        </section>

        <!-- TAB: CHATS -->
        <section id="tab-chats" class="tab-pane">
          <div class="panel" style="padding:14px 18px;margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <h3 style="margin:0;">Chats</h3>
                <select id="chatDevSelect" style="width:auto;min-width:200px;height:34px;padding:0 10px;"></select>
                <button id="btnLoadChats" class="btn btn-outline btn-sm" type="button">Refresh</button>
              </div>
              <form id="newChatForm" style="display:flex;gap:8px;align-items:center;">
                <input id="newChatPhone" type="text" placeholder="Start chat: 919876543210" style="width:210px;height:34px;padding:0 10px;font-size:0.84rem;" />
                <button class="btn btn-primary btn-sm" type="submit">Open</button>
              </form>
            </div>
            <div id="chatsNotice" style="margin-top:8px;font-size:0.82rem;color:var(--muted);"></div>
          </div>

          <div class="chat-shell">
            <div class="chat-pane">
              <div class="chat-pane-head">
                <input id="chatSearchInput" type="search" placeholder="Search conversations..." style="height:34px;padding:0 12px;font-size:0.84rem;" />
              </div>
              <div class="chat-filters">
                <button type="button" class="chat-flt active" data-cflt="all">All</button>
                <button type="button" class="chat-flt" data-cflt="direct">Direct</button>
                <button type="button" class="chat-flt" data-cflt="group">Groups</button>
              </div>
              <div id="chatListBox" class="chat-list-scroll">
                <div style="color:var(--muted);font-size:0.86rem;padding:12px;">Loading conversations...</div>
              </div>
            </div>

            <div class="chat-pane">
              <div class="chat-pane-head">
                <div style="min-width:0;">
                  <div id="chatThreadTitle" style="font-weight:500;font-size:0.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Select a conversation</div>
                  <div id="chatThreadSub" style="font-size:0.75rem;color:var(--muted);">-</div>
                </div>
                <button id="btnRefreshThread" class="btn btn-outline btn-sm" type="button" style="display:none;">Reload</button>
              </div>
              <div id="chatThreadBox" class="msg-scroll">
                <div style="color:var(--muted);font-size:0.86rem;margin:auto;">Pick a conversation on the left or start a new chat above.</div>
              </div>
              <form id="chatReplyForm" style="display:flex;gap:8px;padding:12px 14px;border-top:1px solid var(--border);background:var(--card-bg);">
                <input id="chatReplyInput" type="text" placeholder="Type a message..." required style="flex:1;height:38px;" />
                <button class="btn btn-primary btn-sm" style="height:38px;padding:0 18px;" type="submit">Send</button>
              </form>
            </div>
          </div>
        </section>

        <!-- TAB: NUMBER CHECKER -->
        <section id="tab-checker" class="tab-pane">
          <div class="panel" style="max-width:640px;">
            <h3>WhatsApp Number Checker</h3>
            <p style="margin:0 0 14px;color:var(--muted);font-size:0.86rem;">Verify whether a phone number is registered on WhatsApp before sending.</p>
            <form id="checkNumForm">
              <div class="field"><label for="chkDevSelect">Select device</label><select id="chkDevSelect" required></select></div>
              <div class="field"><label for="chkNumber">Phone number (with country code)</label><input id="chkNumber" type="text" placeholder="e.g. 919876543210" required /></div>
              <button class="btn btn-primary" type="submit">Check number</button>
            </form>
            <div id="chkResult" class="code-box" style="margin-top:14px;">Enter a number above to check registration status.</div>
          </div>
        </section>

        <!-- TAB: TEMPLATES -->
        <section id="tab-templates" class="tab-pane">
          <div class="panel">
            <h3>Message Templates</h3>
            <p style="margin:0 0 14px;color:var(--muted);font-size:0.86rem;">Create reusable templates per device for quick messaging.</p>
            <div class="field" style="max-width:340px;"><label for="tplDevSelect">Select device</label><select id="tplDevSelect"></select></div>
            <form id="createTplForm" style="display:grid;grid-template-columns:1fr 2fr auto;gap:10px;align-items:end;">
              <div class="field" style="margin:0;"><label for="tplName">Template name</label><input id="tplName" type="text" placeholder="order_confirm" required /></div>
              <div class="field" style="margin:0;"><label for="tplBody">Message body</label><input id="tplBody" type="text" placeholder="Hi {{name}}, your order is confirmed." required /></div>
              <button class="btn btn-primary" type="submit">+ Save template</button>
            </form>
            <div id="tplMsg" style="margin-top:10px;font-size:0.85rem;"></div>
          </div>
          <div class="panel" style="overflow-x:auto;">
            <h3>Saved Templates</h3>
            <table class="tbl">
              <thead><tr><th>Name</th><th>Body</th><th>Action</th></tr></thead>
              <tbody id="tplTableBody"><tr><td colspan="3" style="color:var(--muted);">Select a device to view templates.</td></tr></tbody>
            </table>
          </div>
        </section>

        <!-- TAB: BILLING & PLANS -->
        <section id="tab-billing" class="tab-pane">
          <div class="panel">
            <h3>Upgrade or Renew Subscription</h3>
            <p style="margin:0 0 12px;color:var(--muted);font-size:0.86rem;">Choose a published plan below and pay securely via UPI.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;">
              <div class="field" style="flex:1;min-width:240px;margin:0;"><label for="buyPlanSelect2">Published Plan</label><select id="buyPlanSelect2"></select></div>
              <button id="btnPayNow2" class="btn btn-primary" type="button">Pay Now</button>
            </div>
            <div id="payMsg2" style="margin-top:10px;font-size:0.86rem;"></div>
          </div>

          <div class="panel" style="overflow-x:auto;">
            <h3>Payment &amp; Billing History</h3>
            <table class="tbl">
              <thead><tr><th>Order Ref</th><th>Amount</th><th>Status</th><th>Bank Ref / UTR</th><th>Date</th></tr></thead>
              <tbody id="ordersBody"><tr><td colspan="5" style="color:var(--muted);">No payments yet.</td></tr></tbody>
            </table>
          </div>
        </section>

        <!-- TAB: API & DOCS -->
        <section id="tab-apidocs" class="tab-pane">
          <div class="panel">
            <h3>REST API Authentication</h3>
            <p style="margin:0 0 10px;color:var(--muted);font-size:0.88rem;">Base URL: <code>https://whatsmsg.in</code> &middot; Header: <code>x-api-key: YOUR_WORKSPACE_KEY</code></p>
            <div id="apiKeyList2" style="margin-bottom:10px;"></div>
            <button id="btnRotateKey2" class="btn btn-outline btn-sm" type="button">Generate / Rotate API Key</button>
            <div id="newKeyBox2" style="margin-top:10px;font-size:0.84rem;word-break:break-all;"></div>
          </div>
          <div class="panel">
            <h3>Send Text Message (cURL)</h3>
            <div id="docCurl" class="code-box">curl -X POST "https://whatsmsg.in/api/messages/SESSION_ID/send-text" \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: YOUR_API_KEY" \\
  -d '{"chatId":"919876543210","text":"Hello from WhatsMsg!"}'</div>
          </div>
          <div class="panel">
            <h3>List Devices (cURL)</h3>
            <div class="code-box">curl -X GET "https://whatsmsg.in/api/sessions" \\
  -H "x-api-key: YOUR_API_KEY"</div>
          </div>
        </section>
      </div>
    </div>
  </div>

  <!-- MANUAL UPI PAYMENT MODAL -->
  <div id="upiModal" class="modal-bg">
    <div class="modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h3 style="margin:0;">Pay via UPI</h3>
        <button id="btnCloseUpi" class="btn btn-outline btn-sm" type="button">Close</button>
      </div>
      <div style="text-align:center;margin-top:10px;">
        <div style="font-size:1.45rem;font-weight:800;color:#34d399;" id="upiModalAmt">&#8377;0</div>
        <div style="font-size:0.8rem;color:var(--muted);">Order: <code id="upiModalRef">-</code></div>
        <div id="upiQrBox" class="qr-frame" style="min-width:200px;min-height:200px;"><span style="color:#475569;font-size:0.85rem;">Loading UPI QR...</span></div>
        <div style="font-size:0.88rem;margin-bottom:8px;">
          UPI ID: <code id="upiModalId">-</code>
          <button id="btnCopyUpi" class="btn btn-outline btn-sm" type="button" style="margin-left:6px;">Copy</button>
        </div>
        <div id="upiModalNote" style="font-size:0.8rem;color:var(--muted);margin-bottom:10px;"></div>
        <a id="upiDeepLink" href="#" class="btn btn-outline btn-sm" style="display:inline-flex;margin-bottom:10px;">Open UPI App</a>
      </div>
      <hr style="border:none;border-top:1px solid var(--border);margin:12px 0;" />
      <form id="utrForm">
        <div class="field" style="margin-bottom:10px;">
          <label for="utrInput">Enter UTR / Transaction ID after payment</label>
          <input id="utrInput" type="text" placeholder="e.g. 432198765432" required minlength="6" />
        </div>
        <button class="btn btn-primary" style="width:100%;" type="submit">Submit UTR for Admin Approval</button>
      </form>
      <div id="utrMsg" style="margin-top:10px;font-size:0.85rem;"></div>
    </div>
  </div>

  <!-- SESSION DETAILS MODAL -->
  <div id="sessionDetailModal" class="modal-bg">
    <div class="modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <h3 style="margin:0;">Session Details</h3>
        <button id="btnCloseDetail" class="btn btn-outline btn-sm" type="button">Close</button>
      </div>
      <div id="sessionDetailBody" class="dev-rows"></div>
    </div>
  </div>

  <!-- QR & PAIRING MODAL -->
  <div id="qrModal" class="modal-bg">
    <div class="modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h3 id="qrModalTitle" style="margin:0;">Pair WhatsApp Device</h3>
        <button id="btnCloseQr" class="btn btn-outline btn-sm" type="button">Close</button>
      </div>
      <div style="text-align:center;">
        <div id="qrContainer" class="qr-frame"><span style="color:#475569;font-size:0.85rem;">Loading QR...</span></div>
        <div id="qrStatusText" style="font-size:0.85rem;color:var(--muted);">Open WhatsApp &rarr; Linked Devices &rarr; Link a Device</div>
      </div>
      <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;" />
      <form id="pairCodeForm" style="display:flex;gap:8px;align-items:flex-end;">
        <div class="field" style="flex:1;margin:0;">
          <label for="pairPhone">Or Pair via Phone Number</label>
          <input id="pairPhone" type="text" placeholder="e.g. 919876543210" />
        </div>
        <button class="btn btn-outline btn-sm" type="submit">Get Code</button>
      </form>
      <div id="pairCodeResult" style="margin-top:10px;font-size:0.9rem;font-weight:700;"></div>
    </div>
  </div>

  <script nonce="${n}">
    (function () {
      const loginView = document.getElementById('loginView');
      const dashShell = document.getElementById('dashShell');
      const sidebar = document.getElementById('sidebar');
      const sbBackdrop = document.getElementById('sbBackdrop');
      let currentSessions = [];
      let qrPollTimer = null;
      let activeQrSessionId = null;

      function esc(s) {
        return String(s == null ? '' : s).replace(/[&"'<>]/g, function (c) {
          return ({ '&':'&amp;','"':'&quot;',"'":'&#39;','<':'&lt;','>':'&gt;' })[c];
        });
      }

      function statusPill(st) {
        var s = String(st || '').toUpperCase();
        var cls = 'pill-gray';
        if (s === 'ACTIVE' || s === 'READY' || s === 'OBSERVED_SUCCESS' || s === 'RECONCILED' || s === 'SUCCESS') cls = 'pill-green';
        else if (s === 'PENDING' || s === 'PENDING_PAYMENT' || s === 'QR_READY' || s === 'STARTING') cls = 'pill-amber';
        else if (s === 'FAILED' || s === 'EXPIRED' || s === 'DISCONNECTED' || s === 'STOPPED') cls = 'pill-red';
        return '<span class="pill ' + cls + '">' + esc(s || 'UNKNOWN') + '</span>';
      }

      function switchTab(tab) {
        document.querySelectorAll('.sb-item').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-tab') === tab);
        });
        document.querySelectorAll('.tab-pane').forEach(function (p) {
          p.classList.toggle('active', p.id === 'tab-' + tab);
        });
        var titles = { overview: 'Dashboard', devices: 'Devices & QR', chats: 'Chats', checker: 'Number checker', templates: 'Templates', tester: 'Message tester', webhooks: 'Webhooks', billing: 'Billing & plans', apidocs: 'API & docs' };
        document.getElementById('pageTitle').textContent = titles[tab] || 'Dashboard';
        sidebar.classList.remove('open');
        sbBackdrop.classList.remove('open');
        if (['devices', 'chats', 'checker', 'templates', 'tester', 'webhooks'].includes(tab)) loadSessions();
      }

      document.querySelectorAll('.sb-item').forEach(function (btn) {
        btn.addEventListener('click', function () { switchTab(btn.getAttribute('data-tab')); });
      });
      document.getElementById('btnMenu').addEventListener('click', function () {
        sidebar.classList.toggle('open');
        sbBackdrop.classList.toggle('open');
      });
      sbBackdrop.addEventListener('click', function () {
        sidebar.classList.remove('open');
        sbBackdrop.classList.remove('open');
      });
      document.getElementById('btnGoBilling').addEventListener('click', function () { switchTab('billing'); });
      document.getElementById('btnRefreshAll').addEventListener('click', loadMe);

      async function loadSessions() {
        const res = await fetch('/api/saas/portal/sessions');
        if (!res.ok) return;
        const d = await res.json().catch(function () { return {}; });
        currentSessions = d.sessions || [];

        function timeAgo(iso) {
          if (!iso) return '-';
          var mins = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
          if (mins < 1) return 'Just now';
          if (mins < 60) return mins + ' min ago';
          var hrs = Math.floor(mins / 60);
          if (hrs < 24) return hrs + ' hr ago';
          return new Date(iso).toLocaleDateString();
        }

        const devBody = document.getElementById('devicesBody');
        devBody.innerHTML = currentSessions.length ? currentSessions.map(function (s) {
          var isConn = String(s.status || '').toUpperCase() === 'READY';
          var stLabel = isConn ? 'Connected' : String(s.status || 'UNKNOWN');
          var stCls = isConn ? 'pill-green' : (String(s.status || '').toUpperCase() === 'QR_READY' ? 'pill-amber' : 'pill-red');
          var shortId = String(s.id || '').slice(0, 12);
          var phoneTxt = s.phoneNumber ? esc(s.phoneNumber) : '<span style="color:var(--muted);">Not paired</span>';
          var icoEye = '<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
          var icoQr = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M17 17h4v4h-4z"/></svg>';
          var icoSync = '<svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>';
          var icoStop = '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1"/></svg>';
          var icoTrash = '<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>';
          return '<div class="dev-card">' +
            '<div class="dev-card-head"><div class="dev-card-title">' + esc(s.name) + '</div><span class="pill ' + stCls + '">' + esc(stLabel) + '</span></div>' +
            '<div class="dev-rows">' +
              '<div class="dev-row"><span class="dev-row-k">Phone</span><span class="dev-row-v">' + phoneTxt + '</span></div>' +
              '<div class="dev-row"><span class="dev-row-k">Session ID</span><span class="dev-row-v mono" title="' + esc(s.id) + '">' + esc(shortId) + '</span></div>' +
              '<div class="dev-row"><span class="dev-row-k">Last active</span><span class="dev-row-v">' + esc(timeAgo(s.updatedAt || s.createdAt)) + '</span></div>' +
            '</div>' +
            '<div class="dev-actions">' +
              (isConn
                ? '<button class="btn btn-outline btn-sm" data-act="view" data-id="' + esc(s.id) + '" type="button">' + icoEye + '<span>View</span></button>' +
                  '<button class="btn btn-outline btn-sm" data-act="stop" data-id="' + esc(s.id) + '" type="button">' + icoStop + '<span>Stop</span></button>' +
                  '<button class="btn btn-outline btn-sm" style="color:#e5484d;" data-act="logout" data-id="' + esc(s.id) + '" type="button">' + icoSync + '<span>Unlink</span></button>'
                : '<button class="btn btn-outline btn-sm" data-act="qr" data-id="' + esc(s.id) + '" data-name="' + esc(s.name) + '" type="button">' + icoQr + '<span>Pair QR</span></button>' +
                  '<button class="btn btn-outline btn-sm" data-act="start" data-id="' + esc(s.id) + '" type="button">' + icoSync + '<span>Reconnect</span></button>') +
              '<button class="btn btn-outline btn-sm" style="color:#e5484d;" data-act="del" data-id="' + esc(s.id) + '" type="button">' + icoTrash + '<span>Delete</span></button>' +
              (isConn ? '<button class="btn btn-outline btn-sm" style="color:#e5484d;" data-act="force-kill" data-id="' + esc(s.id) + '" type="button"><span>Kill Stuck</span></button>' : '') +
            '</div>' +
          '</div>';
        }).join('') : '<div style="color:var(--muted);font-size:0.88rem;">No devices created yet. Add one above to pair via QR.</div>';

        ['testDevSelect', 'whDevSelect', 'chatDevSelect', 'chkDevSelect', 'tplDevSelect'].forEach(function (selId) {
          var sel = document.getElementById(selId);
          if (!sel) return;
          var prev = sel.value;
          sel.innerHTML = currentSessions.length ? currentSessions.map(function (s) {
            return '<option value="' + esc(s.id) + '">' + esc(s.name) + ' (' + esc(s.status) + ')</option>';
          }).join('') : '<option value="">No devices available</option>';
          if (prev && currentSessions.some(function (s) { return s.id === prev; })) sel.value = prev;
        });

        if (currentSessions.length && document.getElementById('docCurl')) {
          document.getElementById('docCurl').textContent = [
            'curl -X POST "https://whatsmsg.in/api/messages/' + currentSessions[0].id + '/send-text" \\\\',
            '  -H "Content-Type: application/json" \\\\',
            '  -H "x-api-key: YOUR_API_KEY" \\\\',
            '  -d ' + JSON.stringify({ chatId: '919876543210@c.us', text: 'Hello from WhatsMsg!' })
          ].join('\\n');
        }
        loadWebhooks();
        loadTemplates();
        if (document.getElementById('tab-chats').classList.contains('active')) loadChats();
      }

      let activeChatId = null;
      let loadedChats = [];
      let chatFilter = 'all';

      function fmtMsgTime(ts) {
        if (!ts) return '';
        var n = Number(ts);
        var d = !isNaN(n) ? new Date(n < 1e12 ? n * 1000 : n) : new Date(ts);
        if (isNaN(d.getTime())) return '';
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }

      function renderChatList() {
        const box = document.getElementById('chatListBox');
        const q = (document.getElementById('chatSearchInput')?.value || '').trim().toLowerCase();
        const filtered = loadedChats.filter(function (c) {
          var cid = String(c.id || c.chatId || '').toLowerCase();
          var name = String(c.name || c.pushName || '').toLowerCase();
          if (chatFilter === 'direct' && (cid.endsWith('@g.us') || cid.endsWith('@newsletter'))) return false;
          if (chatFilter === 'group' && !cid.endsWith('@g.us')) return false;
          return !q || cid.includes(q) || name.includes(q);
        });
        box.innerHTML = filtered.length ? filtered.map(function (c) {
          var cid = c.id || c.chatId || '';
          var title = c.name || c.pushName || cid;
          var initial = String(title || '?').trim().charAt(0).toUpperCase() || '?';
          var prev = (c.lastMessage && (c.lastMessage.body || c.lastMessage.text)) || c.lastMessageBody || '';
          var ts = fmtMsgTime(c.timestamp || (c.lastMessage && c.lastMessage.timestamp));
          var unread = Number(c.unreadCount || 0);
          return '<button type="button" class="chat-row' + (cid === activeChatId ? ' active' : '') + '" data-chat="' + esc(cid) + '" data-title="' + esc(title) + '">' +
            '<div class="chat-avatar">' + esc(initial) + '</div>' +
            '<div class="chat-meta">' +
              '<div class="chat-name-row"><span class="chat-name">' + esc(title) + '</span><span class="chat-time">' + esc(ts) + '</span></div>' +
              '<div class="chat-prev-row"><span class="chat-prev">' + esc(prev || cid) + '</span>' + (unread > 0 ? '<span class="chat-unread">' + unread + '</span>' : '') + '</div>' +
            '</div>' +
          '</button>';
        }).join('') : '<div style="color:var(--muted);font-size:0.84rem;padding:12px;">No conversations found.</div>';
      }

      async function loadChats() {
        const sid = document.getElementById('chatDevSelect').value;
        const notice = document.getElementById('chatsNotice');
        const box = document.getElementById('chatListBox');
        if (!sid) { box.innerHTML = '<div style="color:var(--muted);padding:12px;">Create and pair a device first.</div>'; return; }
        notice.style.color = 'var(--muted)';
        notice.textContent = 'Syncing conversations...';
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/chats');
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) {
          notice.style.color = '#e5a93b';
          notice.textContent = d.message || 'Chats feature is not enabled on your plan.';
          loadedChats = [];
          renderChatList();
          return;
        }
        notice.textContent = '';
        loadedChats = d.chats || [];
        renderChatList();
      }

      async function openChat(chatId, title) {
        activeChatId = chatId;
        renderChatList();
        const sid = document.getElementById('chatDevSelect').value;
        document.getElementById('chatThreadTitle').textContent = title || chatId;
        document.getElementById('chatThreadSub').textContent = chatId;
        document.getElementById('btnRefreshThread').style.display = 'inline-flex';
        const box = document.getElementById('chatThreadBox');
        box.innerHTML = '<div style="color:var(--muted);font-size:0.84rem;margin:auto;">Loading messages...</div>';
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/chats/' + encodeURIComponent(chatId) + '/messages');
        const d = await res.json().catch(function () { return {}; });
        const msgs = d.messages || [];
        box.innerHTML = msgs.length ? msgs.map(function (m) {
          var fromMe = m.fromMe !== undefined ? Boolean(m.fromMe) : (m.direction === 'outgoing');
          var txt = m.body || m.text || m.caption || (m.type && m.type !== 'text' ? '[' + m.type + ']' : '[Media]');
          var ts = fmtMsgTime(m.timestamp || m.createdAt);
          return '<div class="msg-bubble ' + (fromMe ? 'msg-out' : 'msg-in') + '"><div>' + esc(txt) + '</div>' + (ts ? '<div class="msg-ts">' + esc(ts) + '</div>' : '') + '</div>';
        }).join('') : '<div style="color:var(--muted);font-size:0.84rem;margin:auto;">No messages stored for this chat yet. Send a message below to start!</div>';
        box.scrollTop = box.scrollHeight;
      }

      document.getElementById('chatDevSelect').addEventListener('change', loadChats);
      document.getElementById('chatSearchInput').addEventListener('input', renderChatList);
      document.querySelectorAll('.chat-flt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          chatFilter = btn.getAttribute('data-cflt') || 'all';
          document.querySelectorAll('.chat-flt').forEach(function (b) { b.classList.toggle('active', b === btn); });
          renderChatList();
        });
      });
      document.getElementById('btnRefreshThread').addEventListener('click', function () {
        if (activeChatId) openChat(activeChatId, document.getElementById('chatThreadTitle').textContent);
      });
      document.getElementById('newChatForm').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var raw = document.getElementById('newChatPhone').value.trim();
        if (!raw) return;
        var cid = raw.includes('@') ? raw : (raw.replace(/[^\d]/g, '') + '@c.us');
        document.getElementById('newChatPhone').value = '';
        openChat(cid, raw);
      });

      async function loadTemplates() {
        const sid = document.getElementById('tplDevSelect').value;
        const tbody = document.getElementById('tplTableBody');
        if (!tbody) return;
        if (!sid) { tbody.innerHTML = '<tr><td colspan="3" style="color:var(--muted);">Create a device first.</td></tr>'; return; }
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/templates');
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) {
          tbody.innerHTML = '<tr><td colspan="3" style="color:#e5a93b;">' + esc(d.message || 'Templates unavailable on current plan.') + '</td></tr>';
          return;
        }
        const list = d.templates || [];
        tbody.innerHTML = list.length ? list.map(function (t) {
          return '<tr><td><code>' + esc(t.name) + '</code></td><td>' + esc(t.body) + '</td><td><button class="btn btn-outline btn-sm" style="color:#e5484d;" data-tpl-del="' + esc(t.id) + '" type="button">Delete</button></td></tr>';
        }).join('') : '<tr><td colspan="3" style="color:var(--muted);">No templates saved yet.</td></tr>';
      }

      document.getElementById('btnLoadChats').addEventListener('click', loadChats);
      document.getElementById('chatListBox').addEventListener('click', function (ev) {
        var btn = ev.target.closest('button[data-chat]');
        if (btn) openChat(btn.getAttribute('data-chat'), btn.getAttribute('data-title'));
      });
      document.getElementById('chatReplyForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const sid = document.getElementById('chatDevSelect').value;
        const text = document.getElementById('chatReplyInput').value.trim();
        if (!sid || !activeChatId || !text) return;
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/send-text', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chatId: activeChatId, text: text })
        });
        if (res.ok) {
          document.getElementById('chatReplyInput').value = '';
          openChat(activeChatId);
        }
      });

      document.getElementById('checkNumForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const sid = document.getElementById('chkDevSelect').value;
        const num = document.getElementById('chkNumber').value.trim();
        const out = document.getElementById('chkResult');
        if (!sid) { out.textContent = 'Create and pair a device first.'; return; }
        out.textContent = 'Checking...';
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/check-number?number=' + encodeURIComponent(num));
        const d = await res.json().catch(function () { return {}; });
        out.textContent = JSON.stringify(d, null, 2);
      });

      document.getElementById('tplDevSelect').addEventListener('change', loadTemplates);
      document.getElementById('createTplForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const sid = document.getElementById('tplDevSelect').value;
        const msg = document.getElementById('tplMsg');
        if (!sid) { msg.style.color = '#e5484d'; msg.textContent = 'Select a device first.'; return; }
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/templates', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: document.getElementById('tplName').value.trim(),
            body: document.getElementById('tplBody').value.trim()
          })
        });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { msg.style.color = '#e5484d'; msg.textContent = d.message || 'Could not save template.'; return; }
        document.getElementById('tplName').value = '';
        document.getElementById('tplBody').value = '';
        msg.style.color = '#4cc38a';
        msg.textContent = 'Template saved.';
        loadTemplates();
      });
      document.getElementById('tplTableBody').addEventListener('click', async function (ev) {
        var btn = ev.target.closest('button[data-tpl-del]');
        if (!btn) return;
        const sid = document.getElementById('tplDevSelect').value;
        await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/templates/' + encodeURIComponent(btn.getAttribute('data-tpl-del')), { method: 'DELETE' });
        loadTemplates();
      });

      async function loadWebhooks() {
        const sid = document.getElementById('whDevSelect').value;
        const body = document.getElementById('whBody');
        if (!sid) { body.innerHTML = '<tr><td colspan="4" style="color:var(--muted);">Create a device first.</td></tr>'; return; }
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/webhooks');
        if (!res.ok) {
          const e = await res.json().catch(function () { return {}; });
          body.innerHTML = '<tr><td colspan="4" style="color:#fbbf24;">' + esc(e.message || 'Webhooks unavailable on current plan.') + '</td></tr>';
          return;
        }
        const d = await res.json().catch(function () { return {}; });
        const list = d.webhooks || [];
        body.innerHTML = list.length ? list.map(function (w) {
          return '<tr><td><code>' + esc(w.url) + '</code></td><td>' + esc((w.events || []).join(', ')) + '</td><td>' + statusPill(w.isActive ? 'ACTIVE' : 'STOPPED') + '</td><td><div style="display:flex;gap:6px;"><button class="btn btn-outline btn-sm" data-wh="test" data-id="' + esc(w.id) + '" type="button">Test</button><button class="btn btn-outline btn-sm" style="color:#f87171;" data-wh="del" data-id="' + esc(w.id) + '" type="button">Delete</button></div></td></tr>';
        }).join('') : '<tr><td colspan="4" style="color:var(--muted);">No webhooks configured for this device.</td></tr>';
      }

      let activeUpiOrderRef = null;

      function openUpiModal(d) {
        activeUpiOrderRef = d.orderRef;
        document.getElementById('upiModalAmt').textContent = 'INR ' + Number(d.amountInr || 0);
        document.getElementById('upiModalRef').textContent = d.orderRef || '-';
        document.getElementById('upiModalId').textContent = d.upiId || '-';
        document.getElementById('upiModalNote').textContent = d.instructions || ('Pay to ' + (d.payeeName || 'WhatsMsg') + ' and submit your UTR below.');
        document.getElementById('upiDeepLink').setAttribute('href', d.upiUri || '#');
        document.getElementById('upiQrBox').innerHTML = d.qrCodeDataUrl
          ? '<img src="' + esc(d.qrCodeDataUrl) + '" alt="UPI QR" style="width:200px;height:200px;display:block;" />'
          : '<span style="color:#475569;font-size:0.84rem;">Pay using UPI ID above</span>';
        document.getElementById('utrInput').value = '';
        document.getElementById('utrMsg').textContent = '';
        document.getElementById('upiModal').classList.add('open');
      }

      document.getElementById('btnCloseUpi').addEventListener('click', function () {
        document.getElementById('upiModal').classList.remove('open');
      });
      document.getElementById('btnCopyUpi').addEventListener('click', function () {
        var txt = document.getElementById('upiModalId').textContent || '';
        if (navigator.clipboard && txt) navigator.clipboard.writeText(txt);
        document.getElementById('utrMsg').style.color = '#34d399';
        document.getElementById('utrMsg').textContent = 'UPI ID copied!';
      });
      document.getElementById('utrForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const msg = document.getElementById('utrMsg');
        const utr = document.getElementById('utrInput').value.trim();
        msg.style.color = '#94a3b8';
        msg.textContent = 'Submitting UTR...';
        const res = await fetch('/api/saas/billing/submit-utr', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderRef: activeUpiOrderRef, utr: utr })
        });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { msg.style.color = '#ef4444'; msg.textContent = d.message || 'UTR submission failed.'; return; }
        msg.style.color = '#34d399';
        msg.textContent = 'UTR submitted! Your plan will activate as soon as Admin approves it.';
        loadMe();
      });

      async function startCheckout(selectId, msgId) {
        const payMsg = document.getElementById(msgId);
        const slug = document.getElementById(selectId).value;
        if (!slug) { payMsg.textContent = 'Please select a published plan.'; return; }
        payMsg.style.color = '#94a3b8';
        payMsg.textContent = 'Generating UPI payment QR...';
        const res = await fetch('/api/saas/billing/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ planSlug: slug })
        });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { payMsg.style.color = '#ef4444'; payMsg.textContent = d.message || 'Failed to create UPI order.'; return; }
        payMsg.style.color = '#34d399';
        payMsg.textContent = 'UPI order ready: ' + d.orderRef;
        openUpiModal(d);
      }

      async function rotateKey(boxId) {
        const box = document.getElementById(boxId);
        const res = await fetch('/api/saas/api-keys/rotate', { method: 'POST' });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { box.style.color = '#ef4444'; box.textContent = d.message || 'Cannot generate key.'; return; }
        box.style.color = '#34d399';
        box.innerHTML = 'New API Key (copy now): <code>' + esc(d.plainKey) + '</code>';
        loadMe();
      }

      async function loadMe() {
        const res = await fetch('/api/saas/me');
        if (!res.ok) {
          loginView.style.display = 'flex';
          dashShell.style.display = 'none';
          return;
        }
        const d = await res.json();
        loginView.style.display = 'none';
        dashShell.style.display = 'flex';

        const wsName = d.workspace ? d.workspace.name : 'My Workspace';
        document.getElementById('sbWsName').textContent = wsName;
        document.getElementById('sbEmail').textContent = d.user.email;
        document.getElementById('wsMeta').textContent = wsName + ' · ' + d.user.email;

        const sub = d.subscription;
        const isActive = sub && sub.status === 'active';
        const badge = document.getElementById('subBadge');
        badge.className = 'pill ' + (isActive ? 'pill-green' : 'pill-amber');
        badge.textContent = sub ? sub.status.toUpperCase() : 'NO PLAN';
        document.getElementById('lockBanner').style.display = isActive ? 'none' : 'flex';

        document.getElementById('planName').textContent = sub && sub.plan ? sub.plan.name : 'Not Selected';
        document.getElementById('planSub').textContent = sub && sub.plan ? ('Billing: ' + sub.plan.billingPeriod) : 'Select a plan below';
        const devLimit = sub && sub.planVersion ? sub.planVersion.deviceLimit : 0;
        const linked = d.usage ? d.usage.linkedDevices : 0;
        document.getElementById('devUsage').textContent = linked + ' / ' + devLimit;
        document.getElementById('planExpiry').textContent = sub && sub.expiresAt ? new Date(sub.expiresAt).toLocaleDateString() : 'Pending';

        const devs = (d.usage && d.usage.devices) || [];
        var totalMsgs = devs.reduce(function (acc, item) { return acc + Number(item.sentUsed || 0) + Number(item.receivedUsed || 0); }, 0);
        document.getElementById('msgUsage').textContent = String(totalMsgs);

        document.getElementById('usageBody').innerHTML = devs.length ? devs.map(function (dev) {
          var sTxt = dev.isSendUnlimited ? (dev.sentUsed + ' / Unlimited') : (dev.sentUsed + ' / ' + dev.sendRemaining + ' left');
          var rTxt = dev.isReceiveUnlimited ? (dev.receivedUsed + ' / Unlimited') : (dev.receivedUsed + ' / ' + dev.receiveRemaining + ' left');
          return '<tr><td><strong>' + esc(dev.name) + '</strong></td><td>' + statusPill(dev.status) + '</td><td>' + sTxt + '</td><td>' + rTxt + '</td><td>' + (dev.resetAt ? new Date(dev.resetAt).toLocaleDateString() : '-') + '</td></tr>';
        }).join('') : '<tr><td colspan="5" style="color:var(--muted);">No devices linked yet.</td></tr>';

        const [pRes, bRes] = await Promise.all([fetch('/api/saas/public/plans'), fetch('/api/saas/billing/history')]);
        const pData = await pRes.json().catch(function () { return {}; });
        ['buyPlanSelect', 'buyPlanSelect2'].forEach(function (id) {
          const sel = document.getElementById(id);
          sel.innerHTML = '';
          (pData.plans || []).forEach(function (p) {
            const opt = document.createElement('option');
            opt.value = p.slug;
            opt.textContent = p.name + ' (' + p.billingPeriod + ' - INR ' + p.priceInr + ')';
            if (sub && sub.plan && sub.plan.slug === p.slug) opt.selected = true;
            sel.appendChild(opt);
          });
        });

        const bData = await bRes.json().catch(function () { return {}; });
        const keys = bData.apiKeys || [];
        const keyHtml = keys.length ? keys.map(function (k) { return '<div>Active Key Prefix: <code>' + esc(k.keyPrefix) + '...</code></div>'; }).join('') : '<span style="color:var(--muted);">No API key yet (unlocks after payment).</span>';
        document.getElementById('apiKeyList').innerHTML = keyHtml;
        document.getElementById('apiKeyList2').innerHTML = keyHtml;

        const orders = bData.orders || [];
        document.getElementById('ordersBody').innerHTML = orders.length ? orders.map(function (o) {
          return '<tr><td><code>' + esc(o.orderRef) + '</code></td><td>&#8377;' + Number(o.amountInr || 0) + '</td><td>' + statusPill(o.status) + '</td><td>' + esc(o.bankReference || '-') + '</td><td>' + new Date(o.createdAt).toLocaleString() + '</td></tr>';
        }).join('') : '<tr><td colspan="5" style="color:var(--muted);">No payments yet.</td></tr>';

        loadSessions();
      }

      async function pollQr() {
        if (!activeQrSessionId) return;
        const qrContainer = document.getElementById('qrContainer');
        const qrStatus = document.getElementById('qrStatusText');
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(activeQrSessionId) + '/qr');
        const d = await res.json().catch(function () { return {}; });
        if (res.ok && d.qrCode) {
          if (String(d.qrCode).startsWith('data:')) {
            qrContainer.innerHTML = '<img src="' + esc(d.qrCode) + '" alt="WhatsApp QR" style="width:210px;height:210px;display:block;" />';
          } else {
            qrContainer.innerHTML = '<div style="color:#0f172a;font-size:0.72rem;word-break:break-all;padding:8px;">' + esc(d.qrCode) + '</div>';
          }
          qrStatus.textContent = 'Status: ' + (d.status || 'QR_READY') + ' · Scan with WhatsApp';
        } else {
          qrContainer.innerHTML = '<span style="color:#475569;font-size:0.84rem;padding:12px;">' + esc(d.message || 'Waiting for QR...') + '</span>';
          if (d.message && d.message.toLowerCase().includes('already authenticated')) {
            closeQrModal();
            loadMe();
          }
        }
      }

      function openQrModal(sessionId, name) {
        activeQrSessionId = sessionId;
        document.getElementById('qrModalTitle').textContent = 'Pair: ' + (name || 'Device');
        document.getElementById('pairCodeResult').textContent = '';
        document.getElementById('qrModal').classList.add('open');
        pollQr();
        if (qrPollTimer) clearInterval(qrPollTimer);
        qrPollTimer = setInterval(pollQr, 4000);
      }

      function closeQrModal() {
        document.getElementById('qrModal').classList.remove('open');
        activeQrSessionId = null;
        if (qrPollTimer) { clearInterval(qrPollTimer); qrPollTimer = null; }
      }

      document.getElementById('btnCloseQr').addEventListener('click', closeQrModal);
      document.getElementById('btnPayNow').addEventListener('click', function () { startCheckout('buyPlanSelect', 'payMsg'); });
      document.getElementById('btnPayNow2').addEventListener('click', function () { startCheckout('buyPlanSelect2', 'payMsg2'); });
      document.getElementById('btnRotateKey').addEventListener('click', function () { rotateKey('newKeyBox'); });
      document.getElementById('btnRotateKey2').addEventListener('click', function () { rotateKey('newKeyBox2'); });
      document.getElementById('btnReloadDevs').addEventListener('click', loadSessions);
      document.getElementById('whDevSelect').addEventListener('change', loadWebhooks);

      document.getElementById('createDevForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const msg = document.getElementById('devActionMsg');
        const name = document.getElementById('newDevName').value.trim();
        msg.style.color = '#94a3b8';
        msg.textContent = 'Creating device session...';
        const res = await fetch('/api/saas/portal/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name })
        });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { msg.style.color = '#ef4444'; msg.textContent = d.message || 'Could not create device.'; return; }
        document.getElementById('newDevName').value = '';
        msg.style.color = '#34d399';
        msg.textContent = 'Device created! Opening QR pairing...';
        await loadMe();
        if (d.session && d.session.id) openQrModal(d.session.id, d.session.name);
      });

      function openDetailModal(sessionId) {
        var s = currentSessions.find(function (x) { return x.id === sessionId; });
        if (!s) return;
        var isConn = String(s.status || '').toUpperCase() === 'READY';
        document.getElementById('sessionDetailBody').innerHTML =
          '<div class="dev-row"><span class="dev-row-k">Name</span><span class="dev-row-v">' + esc(s.name) + '</span></div>' +
          '<div class="dev-row"><span class="dev-row-k">Status</span><span class="dev-row-v">' + statusPill(isConn ? 'Connected' : s.status) + '</span></div>' +
          '<div class="dev-row"><span class="dev-row-k">Session ID</span><span class="dev-row-v mono" style="font-size:0.78rem;">' + esc(s.id) + '</span></div>' +
          '<div class="dev-row"><span class="dev-row-k">Phone</span><span class="dev-row-v">' + esc(s.phoneNumber || 'Not paired') + '</span></div>' +
          '<div class="dev-row"><span class="dev-row-k">Push name</span><span class="dev-row-v">' + esc(s.pushName || '-') + '</span></div>' +
          '<div class="dev-row"><span class="dev-row-k">Created</span><span class="dev-row-v">' + esc(s.createdAt ? new Date(s.createdAt).toLocaleString() : '-') + '</span></div>' +
          '<div class="dev-row"><span class="dev-row-k">Last active</span><span class="dev-row-v">' + esc(s.updatedAt ? new Date(s.updatedAt).toLocaleString() : '-') + '</span></div>';
        document.getElementById('sessionDetailModal').classList.add('open');
      }
      document.getElementById('btnCloseDetail').addEventListener('click', function () {
        document.getElementById('sessionDetailModal').classList.remove('open');
      });

      document.getElementById('devicesBody').addEventListener('click', async function (ev) {
        var btn = ev.target.closest('button[data-act]');
        if (!btn) return;
        var act = btn.getAttribute('data-act');
        var id = btn.getAttribute('data-id');
        var msg = document.getElementById('devActionMsg');
        if (act === 'view') { openDetailModal(id); return; }
        if (act === 'qr') { openQrModal(id, btn.getAttribute('data-name')); return; }
        if (act === 'del' && !confirm('Delete this WhatsApp device session?')) return;
        if (act === 'logout' && !confirm('Unlink this WhatsApp device? You will need to scan QR again to reconnect.')) return;
        if (act === 'force-kill' && !confirm('Force-kill this stuck session process?')) return;
        var url = '/api/saas/portal/sessions/' + encodeURIComponent(id) + (act === 'del' ? '' : '/' + act);
        var res = await fetch(url, { method: act === 'del' ? 'DELETE' : 'POST' });
        var d = await res.json().catch(function () { return {}; });
        if (!res.ok) { msg.style.color = '#ef4444'; msg.textContent = d.message || 'Action failed.'; return; }
        msg.style.color = '#34d399';
        msg.textContent = 'Device updated.';
        loadMe();
      });

      document.getElementById('pairCodeForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        if (!activeQrSessionId) return;
        const out = document.getElementById('pairCodeResult');
        const phone = document.getElementById('pairPhone').value.trim();
        out.style.color = '#94a3b8';
        out.textContent = 'Requesting pairing code...';
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(activeQrSessionId) + '/pairing-code', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phoneNumber: phone })
        });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { out.style.color = '#ef4444'; out.textContent = d.message || 'Pairing code failed.'; return; }
        out.style.color = '#34d399';
        out.textContent = 'Pairing Code: ' + d.pairingCode;
      });

      document.getElementById('testMsgForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const sid = document.getElementById('testDevSelect').value;
        const st = document.getElementById('testMsgStatus');
        const respBox = document.getElementById('testMsgResp');
        if (!sid) { st.style.color = '#ef4444'; st.textContent = 'Create and pair a device first.'; return; }
        st.style.color = '#94a3b8';
        st.textContent = 'Sending message...';
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/send-text', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chatId: document.getElementById('testChatId').value.trim(),
            text: document.getElementById('testMsgText').value
          })
        });
        const d = await res.json().catch(function () { return {}; });
        respBox.textContent = JSON.stringify(d, null, 2);
        if (!res.ok) { st.style.color = '#ef4444'; st.textContent = d.message || 'Send failed.'; return; }
        st.style.color = '#34d399';
        st.textContent = 'Message sent!';
        loadMe();
      });

      document.getElementById('createWhForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const sid = document.getElementById('whDevSelect').value;
        const msg = document.getElementById('whMsg');
        if (!sid) { msg.style.color = '#ef4444'; msg.textContent = 'Select a device first.'; return; }
        const res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/webhooks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: document.getElementById('whUrl').value.trim() })
        });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { msg.style.color = '#ef4444'; msg.textContent = d.message || 'Failed to add webhook.'; return; }
        document.getElementById('whUrl').value = '';
        msg.style.color = '#34d399';
        msg.textContent = 'Webhook added!';
        loadWebhooks();
      });

      document.getElementById('whBody').addEventListener('click', async function (ev) {
        var btn = ev.target.closest('button[data-wh]');
        if (!btn) return;
        var act = btn.getAttribute('data-wh');
        var id = btn.getAttribute('data-id');
        var sid = document.getElementById('whDevSelect').value;
        var msg = document.getElementById('whMsg');
        if (act === 'del') {
          await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/webhooks/' + encodeURIComponent(id), { method: 'DELETE' });
          loadWebhooks();
          return;
        }
        if (act === 'test') {
          var res = await fetch('/api/saas/portal/sessions/' + encodeURIComponent(sid) + '/webhooks/' + encodeURIComponent(id) + '/test', { method: 'POST' });
          var d = await res.json().catch(function () { return {}; });
          msg.style.color = d.success ? '#34d399' : '#ef4444';
          msg.textContent = d.success ? ('Test webhook delivered (HTTP ' + (d.statusCode || 200) + ')') : (d.error || 'Webhook test failed.');
        }
      });

      document.getElementById('loginForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const lMsg = document.getElementById('lMsg');
        const res = await fetch('/api/saas/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: document.getElementById('lEmail').value,
            password: document.getElementById('lPass').value
          })
        });
        const data = await res.json().catch(function () { return {}; });
        if (!res.ok) {
          lMsg.style.color = '#ef4444';
          lMsg.textContent = data.message || 'Sign in failed.';
          return;
        }
        loadMe();
      });

      document.getElementById('btnLogout').addEventListener('click', async function () {
        await fetch('/api/saas/auth/logout', { method: 'POST' });
        loadMe();
      });

      loadMe();
    })();
  </script>
</body>
</html>`;
}
