function escAttr(v: string): string {
  return String(v || '').replace(/[&"'<>]/g, (c) => ({ '&': '&amp;', '"': '&quot;', "'": '&#39;', '<': '&lt;', '>': '&gt;' }[c] || c));
}

function baseCss(): string {
  return `
    :root {
      --bg: #0f172a;
      --surface: #162032;
      --surface-2: #0f172a;
      --border: rgba(148,163,184,0.14);
      --ink: #f1f5f9;
      --muted: #94a3b8;
      --brand: #10b981;
      --brand-dark: #059669;
      --brand-soft: rgba(16,185,129,0.14);
      --warn: #f59e0b;
      --danger: #ef4444;
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: var(--bg); color: var(--ink); font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; line-height: 1.55; overflow-x: hidden; }
    a { color: inherit; text-decoration: none; }
    .wrap { max-width: 1160px; margin: 0 auto; padding: 0 20px; }
    .nav { position: sticky; top: 0; z-index: 40; background: rgba(7,13,12,0.88); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); }
    .nav-in { display: flex; align-items: center; justify-content: space-between; min-height: 64px; gap: 16px; flex-wrap: wrap; padding: 10px 0; }
    .logo { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 1.15rem; letter-spacing: -0.02em; }
    .logo-badge { width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, var(--brand), #0d9488); display: grid; place-items: center; font-weight: 900; color: #04130f; }
    .nav-links { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; font-size: 0.92rem; color: var(--muted); }
    .nav-links a:hover { color: var(--ink); }
    .nav-cta { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 18px; border-radius: 8px; font-weight: 600; font-size: 0.92rem; border: 1px solid transparent; cursor: pointer; transition: 0.16s ease; }
    .btn-primary { background: var(--brand); color: #03150f; }
    .btn-primary:hover { background: #34d399; }
    .btn-outline { background: transparent; border-color: var(--border); color: var(--ink); }
    .btn-outline:hover { border-color: var(--brand); background: var(--brand-soft); }
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 24px; }
    .badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; background: var(--brand-soft); color: #6ee7b7; border: 1px solid rgba(16,185,129,0.28); }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
    input, select { width: 100%; padding: 11px 13px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface-2); color: var(--ink); font-size: 0.94rem; outline: none; }
    input:focus, select:focus { border-color: var(--brand); }
    label { display: block; font-size: 0.84rem; color: var(--muted); margin-bottom: 6px; font-weight: 600; }
    .field { margin-bottom: 14px; }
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
  <style nonce="${n}">
    ${baseCss()}
    .hero { padding: 64px 0 48px; }
    .hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 36px; align-items: center; }
    .hero h1 { font-size: clamp(2rem, 4.2vw, 3.25rem); line-height: 1.1; letter-spacing: -0.03em; margin: 14px 0 16px; }
    .hero p { font-size: 1.06rem; color: var(--muted); margin: 0 0 26px; max-width: 56ch; }
    .preview-card { background: linear-gradient(180deg, #101c19, #0a1210); border: 1px solid rgba(16,185,129,0.28); border-radius: 16px; padding: 20px; box-shadow: 0 24px 60px rgba(0,0,0,0.45); }
    .preview-stat { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
    .mini-box { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 10px; padding: 12px; }
    .mini-label { font-size: 0.74rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; }
    .mini-val { font-size: 1.25rem; font-weight: 800; margin-top: 4px; color: #6ee7b7; }
    .sec { padding: 54px 0; border-top: 1px solid var(--border); }
    .sec-head { text-align: center; max-width: 680px; margin: 0 auto 36px; }
    .sec-head h2 { font-size: clamp(1.5rem, 3vw, 2.2rem); margin: 8px 0 10px; letter-spacing: -0.02em; }
    .sec-head p { color: var(--muted); margin: 0; }
    .toggle-wrap { display: inline-flex; background: var(--surface); border: 1px solid var(--border); border-radius: 999px; padding: 4px; gap: 4px; margin-top: 18px; }
    .toggle-btn { border: 0; background: transparent; color: var(--muted); padding: 8px 18px; border-radius: 999px; font-weight: 700; cursor: pointer; font-size: 0.88rem; }
    .toggle-btn.active { background: var(--brand); color: #03150f; }
    .plan-card { display: flex; flex-direction: column; justify-content: space-between; }
    .plan-price { font-size: 2.1rem; font-weight: 800; margin: 10px 0 4px; }
    .plan-price span { font-size: 0.92rem; color: var(--muted); font-weight: 500; }
    .plan-list { list-style: none; padding: 0; margin: 16px 0 22px; display: grid; gap: 8px; font-size: 0.9rem; color: #d5e2de; }
    .plan-list li::before { content: "✓ "; color: var(--brand); font-weight: 800; }
    .faq-item { border: 1px solid var(--border); border-radius: 12px; padding: 16px 18px; background: var(--surface); }
    .faq-item h4 { margin: 0 0 6px; font-size: 1rem; }
    .faq-item p { margin: 0; color: var(--muted); font-size: 0.92rem; }
    footer { border-top: 1px solid var(--border); padding: 28px 0; color: var(--muted); font-size: 0.88rem; text-align: center; }
    @media (max-width: 900px) { .hero-grid { grid-template-columns: 1fr; } .hero { padding: 40px 0 32px; } }
  </style>
</head>
<body>
  <header class="nav">
    <div class="wrap nav-in">
      <a href="/" class="logo"><span class="logo-badge">W</span><span>WhatsMsg</span></a>
      <nav class="nav-links">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div class="nav-cta">
        <a href="/portal" class="btn btn-outline">Login</a>
        <a href="#pricing" class="btn btn-primary">View Plans</a>
      </div>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <span class="badge">Multi-Device WhatsApp API &amp; Automation</span>
          <h1>Connect WhatsApp Devices, Automate &amp; Scale Messaging</h1>
          <p>Launch your dedicated WhatsApp workspace in minutes. Pick a transparent monthly or yearly plan, pay securely via UPI, scan QR to link devices, and track per-device Send &amp; Receive quotas in real time.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <a href="#pricing" class="btn btn-primary">View Plans</a>
            <a href="/portal" class="btn btn-outline">Customer Login</a>
            <a href="/signup" class="btn btn-outline">Create Account</a>
          </div>
        </div>
        <div class="preview-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:0.95rem;">Workspace Live Preview</strong>
            <span class="badge">Active Plan</span>
          </div>
          <div class="preview-stat">
            <div class="mini-box"><div class="mini-label">Linked Devices</div><div class="mini-val">2 / 3 Slots</div></div>
            <div class="mini-box"><div class="mini-label">Send Quota / Device</div><div class="mini-val">4,120 / 5,000</div></div>
            <div class="mini-box"><div class="mini-label">Receive Quota</div><div class="mini-val">1,890 / 5,000</div></div>
            <div class="mini-box"><div class="mini-label">Webhooks &amp; API</div><div class="mini-val">Enabled</div></div>
          </div>
          <div style="margin-top:14px;padding:12px;border-radius:10px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.22);font-size:0.84rem;color:#b7e4d4;">
            Isolated sessions, API keys, webhooks, templates, bulk campaigns &amp; approved plugins per workspace.
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="badge">Platform Capabilities</span>
          <h2>Everything Your Business Needs on WhatsApp</h2>
          <p>Only the features included in your subscribed plan are unlocked in your isolated workspace.</p>
        </div>
        <div class="grid-3">
          <div class="card"><h3>REST API &amp; Webhooks</h3><p style="color:var(--muted);margin:0;">Send text, media, OTPs and receive real-time signed webhooks with per-workspace API keys.</p></div>
          <div class="card"><h3>Per-Device Quotas</h3><p style="color:var(--muted);margin:0;">Clear monthly Send and Receive limits per linked device with automatic monthly quota resets.</p></div>
          <div class="card"><h3>Bulk, Templates &amp; Plugins</h3><p style="color:var(--muted);margin:0;">Run capped bulk campaigns, reusable templates, auto-reply rules, and approved integrations.</p></div>
        </div>
      </div>
    </section>

    <section id="how-it-works" class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="badge">3 Simple Steps</span>
          <h2>Choose a Plan &rarr; Pay &rarr; Connect Device</h2>
        </div>
        <div class="grid-3">
          <div class="card"><strong>1. Choose a Plan</strong><p style="color:var(--muted);margin:8px 0 0;">Compare monthly or yearly plans based on linked device slots, Send/Receive quotas, and plugins.</p></div>
          <div class="card"><strong>2. Signup &amp; Pay via UPI</strong><p style="color:var(--muted);margin:8px 0 0;">Verify your email, create your isolated workspace, and pay safely through Aradhya Pay UPI checkout.</p></div>
          <div class="card"><strong>3. Connect Device</strong><p style="color:var(--muted);margin:8px 0 0;">Scan QR or enter pairing code from your dashboard and start sending via API, Bulk, or Chats.</p></div>
        </div>
      </div>
    </section>

    <section id="pricing" class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="badge">Transparent Pricing</span>
          <h2>Published Plans</h2>
          <p>Live pricing directly from Super Admin published plans. Monthly quota resets every subscription month.</p>
          <div class="toggle-wrap" role="tablist" aria-label="Billing Period">
            <button type="button" class="toggle-btn active" id="btnMonthly">Monthly</button>
            <button type="button" class="toggle-btn" id="btnYearly">Yearly</button>
          </div>
        </div>
        <div id="plansGrid" class="grid-3">
          <div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">Loading published plans...</div>
        </div>
      </div>
    </section>

    <section id="faq" class="sec">
      <div class="wrap">
        <div class="sec-head">
          <span class="badge">FAQ</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div class="grid-2">
          <div class="faq-item"><h4>How does per-device quota work?</h4><p>Each linked WhatsApp device gets its own monthly Send and Receive limit. Even on Yearly plans, quotas reset every subscription month.</p></div>
          <div class="faq-item"><h4>What happens if Receive limit is reached?</h4><p>Your WhatsApp session stays connected, while new incoming messages are paused from dashboard, API, webhooks and automation until reset.</p></div>
          <div class="faq-item"><h4>Is my workspace isolated?</h4><p>Yes. Your sessions, chats, API keys, webhooks, templates and jobs are strictly isolated to your workspace.</p></div>
          <div class="faq-item"><h4>When does my plan activate after UPI payment?</h4><p>Once payment is verified by our payment gateway webhook, your workspace subscription unlocks automatically.</p></div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="wrap">WhatsMsg SaaS Platform &middot; <a href="/portal">Customer Portal</a> &middot; <a href="/login">Operator Console</a></div>
  </footer>

  <script nonce="${n}">
    (function () {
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
          grid.innerHTML = '<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">No published ' + esc(period) + ' plans are available yet. Please check back soon or contact support.</div>';
          return;
        }
        grid.innerHTML = list.map(function (p) {
          const enabledFeatures = Object.keys(p.features || {}).filter(function (k) { return p.features[k]; });
          const enabledPlugins = Object.keys(p.plugins || {}).filter(function (k) { return p.plugins[k]; });
          const suffix = p.billingPeriod === 'yearly' ? '/year' : '/month';
          return '<div class="card plan-card">'
            + '<div>'
            + '<span class="badge">' + esc(p.billingPeriod.toUpperCase()) + '</span>'
            + '<h3 style="margin:12px 0 4px;">' + esc(p.name) + '</h3>'
            + '<p style="margin:0;color:var(--muted);font-size:0.88rem;">' + esc(p.description || '') + '</p>'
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
          grid.innerHTML = '<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">Unable to load pricing right now.</div>';
        });
    })();
  </script>
</body>
</html>`;
}

export function renderSignupHtml(nonce: string): string {
  const n = escAttr(nonce || '');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Create Account — WhatsMsg</title>
  <style nonce="${n}">
    ${baseCss()}
    .auth-box { max-width: 480px; margin: 44px auto; }
    .msg { margin-top: 12px; font-size: 0.9rem; }
  </style>
</head>
<body>
  <header class="nav"><div class="wrap nav-in"><a href="/" class="logo"><span class="logo-badge">W</span><span>WhatsMsg</span></a><div class="nav-cta"><a href="/portal" class="btn btn-outline">Login</a></div></div></header>
  <main class="wrap">
    <div class="card auth-box">
      <h1 style="margin:0 0 6px;font-size:1.5rem;">Create Your Workspace</h1>
      <p style="margin:0 0 18px;color:var(--muted);font-size:0.9rem;">Sign up, verify your email, and activate your WhatsApp plan.</p>
      <form id="signupForm">
        <div class="field"><label for="name">Full Name</label><input id="name" required placeholder="Rohan Kumar" /></div>
        <div class="field"><label for="businessName">Business Name</label><input id="businessName" required placeholder="Aradhya Enterprises" /></div>
        <div class="field"><label for="email">Work Email</label><input id="email" type="email" required placeholder="you@company.com" /></div>
        <div class="field"><label for="phone">Phone / WhatsApp (Optional)</label><input id="phone" placeholder="+91 9876543210" /></div>
        <div class="field"><label for="password">Password (min 8 characters)</label><input id="password" type="password" minlength="8" required /></div>
        <div class="field"><label for="planSlug">Selected Plan</label><select id="planSlug"><option value="">Select later in portal</option></select></div>
        <button class="btn btn-primary" style="width:100%;" type="submit">Create Account &amp; Verify Email</button>
      </form>
      <div id="msg" class="msg"></div>
      <p style="margin:16px 0 0;font-size:0.86rem;color:var(--muted);">Already have an account? <a href="/portal" style="color:var(--brand);font-weight:700;">Sign in</a></p>
    </div>
  </main>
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
        msg.style.color = '#98aba5';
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
          msg.style.color = '#ef4444';
          msg.textContent = data.message || 'Signup failed.';
          return;
        }
        msg.style.color = '#34d399';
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
  <style nonce="${n}">${baseCss()}.box{max-width:460px;margin:60px auto;text-align:center;}</style>
</head>
<body>
  <main class="wrap"><div class="card box"><h1 style="margin:0 0 10px;">Email Verification</h1><p id="status" style="color:var(--muted);">Verifying your email...</p><a id="goBtn" href="/portal" class="btn btn-primary" style="display:none;margin-top:14px;">Open Customer Portal</a></div></main>
  <script nonce="${n}">
    (function () {
      const token = new URLSearchParams(window.location.search).get('token') || '';
      const status = document.getElementById('status');
      const goBtn = document.getElementById('goBtn');
      if (!token) { status.textContent = 'Missing verification token.'; return; }
      fetch('/api/saas/auth/verify-email?token=' + encodeURIComponent(token))
        .then(async function (r) { return { ok: r.ok, d: await r.json() }; })
        .then(function (x) {
          if (!x.ok) { status.style.color = '#ef4444'; status.textContent = x.d.message || 'Verification failed.'; return; }
          status.style.color = '#34d399';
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
  <title>Customer Portal — WhatsMsg</title>
  <style nonce="${n}">
    ${baseCss()}
    .auth-box { max-width: 440px; margin: 48px auto; }
    .dash { padding: 28px 0 48px; }
    .lock-banner { background: rgba(245,158,11,0.12); border: 1px solid rgba(245,158,11,0.35); color: #fcd34d; padding: 14px 16px; border-radius: 10px; margin-bottom: 18px; }
  </style>
</head>
<body>
  <header class="nav">
    <div class="wrap nav-in">
      <a href="/" class="logo"><span class="logo-badge">W</span><span>WhatsMsg Portal</span></a>
      <div class="nav-cta">
        <a href="/#pricing" class="btn btn-outline">Plans</a>
        <button id="btnLogout" class="btn btn-outline" style="display:none;" type="button">Logout</button>
      </div>
    </div>
  </header>
  <main class="wrap">
    <div id="loginView" class="card auth-box" style="display:none;">
      <h1 style="margin:0 0 6px;font-size:1.45rem;">Customer Sign In</h1>
      <p style="margin:0 0 18px;color:var(--muted);font-size:0.9rem;">Sign in to manage your workspace, billing, and WhatsApp devices.</p>
      <form id="loginForm">
        <div class="field"><label for="lEmail">Email</label><input id="lEmail" type="email" required /></div>
        <div class="field"><label for="lPass">Password</label><input id="lPass" type="password" required /></div>
        <button class="btn btn-primary" style="width:100%;" type="submit">Sign In</button>
      </form>
      <div id="lMsg" style="margin-top:12px;font-size:0.88rem;"></div>
      <p style="margin:14px 0 0;font-size:0.86rem;color:var(--muted);">New here? <a href="/signup" style="color:var(--brand);font-weight:700;">Create an account</a></p>
    </div>

    <div id="dashView" class="dash" style="display:none;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
        <div><h1 id="wsTitle" style="margin:0 0 4px;">Workspace</h1><div id="wsMeta" style="color:var(--muted);font-size:0.9rem;"></div></div>
        <span id="subBadge" class="badge">Checking subscription...</span>
      </div>
      <div id="lockBanner" class="lock-banner" style="display:none;">
        <strong>Payment Pending / No Active Plan:</strong> Device pairing, API keys, and messaging are locked until your plan payment is verified.
      </div>
      <div class="grid-3">
        <div class="card"><div class="mini-label">Current Plan</div><div id="planName" style="font-size:1.3rem;font-weight:800;margin-top:6px;">No Plan</div></div>
        <div class="card"><div class="mini-label">Linked Devices</div><div id="devUsage" style="font-size:1.3rem;font-weight:800;margin-top:6px;">0 / 0</div></div>
        <div class="card"><div class="mini-label">Plan Expiry</div><div id="planExpiry" style="font-size:1.3rem;font-weight:800;margin-top:6px;">-</div></div>
      </div>

      <div class="grid-2" style="margin-top:18px;">
        <section class="card">
          <h3 style="margin:0 0 10px;">Subscribe / Renew Plan (UPI)</h3>
          <div class="field"><label for="buyPlanSelect">Select Published Plan</label><select id="buyPlanSelect"></select></div>
          <button id="btnPayNow" class="btn btn-primary" type="button">Pay via Aradhya Pay UPI</button>
          <div id="payMsg" style="margin-top:10px;font-size:0.86rem;"></div>
        </section>
        <section class="card">
          <h3 style="margin:0 0 10px;">Workspace API Key</h3>
          <p style="margin:0 0 10px;color:var(--muted);font-size:0.86rem;">Use your workspace key as <code>x-api-key</code> when calling REST APIs.</p>
          <div id="apiKeyList" style="font-size:0.88rem;margin-bottom:10px;"></div>
          <button id="btnRotateKey" class="btn btn-outline" type="button">Generate / Rotate API Key</button>
          <div id="newKeyBox" style="margin-top:10px;font-size:0.84rem;word-break:break-all;"></div>
        </section>
      </div>

      <section class="card" style="margin-top:18px;overflow-x:auto;">
        <h3 style="margin:0 0 10px;">Per-Device Monthly Send &amp; Receive Usage</h3>
        <table style="width:100%;border-collapse:collapse;font-size:0.88rem;">
          <thead><tr><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Device</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Status</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Send (Used / Remaining)</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Receive (Used / Remaining)</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Quota Reset</th></tr></thead>
          <tbody id="usageBody"><tr><td colspan="5" style="padding:10px;color:var(--muted);">No devices linked yet.</td></tr></tbody>
        </table>
      </section>

      <section class="card" style="margin-top:18px;overflow-x:auto;">
        <h3 style="margin:0 0 10px;">Payment &amp; Billing History</h3>
        <table style="width:100%;border-collapse:collapse;font-size:0.88rem;">
          <thead><tr><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Order Ref</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Amount</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Status</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Date</th></tr></thead>
          <tbody id="ordersBody"><tr><td colspan="4" style="padding:10px;color:var(--muted);">No payments yet.</td></tr></tbody>
        </table>
      </section>
    </div>
  </main>
  <script nonce="${n}">
    (function () {
      const loginView = document.getElementById('loginView');
      const dashView = document.getElementById('dashView');
      const btnLogout = document.getElementById('btnLogout');
      function esc(s) { return String(s == null ? '' : s).replace(/[&"'<>]/g, function (c) { return ({ '&':'&amp;','"':'&quot;',"'":'&#39;','<':'&lt;','>':'&gt;' })[c]; }); }

      async function loadMe() {
        const res = await fetch('/api/saas/me');
        if (!res.ok) {
          loginView.style.display = 'block';
          dashView.style.display = 'none';
          btnLogout.style.display = 'none';
          return;
        }
        const d = await res.json();
        loginView.style.display = 'none';
        dashView.style.display = 'block';
        btnLogout.style.display = 'inline-flex';
        document.getElementById('wsTitle').textContent = d.workspace ? d.workspace.name : 'My Workspace';
        document.getElementById('wsMeta').textContent = d.user.email + ' (' + (d.user.businessName || d.user.name) + ')';
        const sub = d.subscription;
        const isActive = sub && sub.status === 'active';
        document.getElementById('subBadge').textContent = sub ? sub.status.toUpperCase() : 'NO PLAN';
        document.getElementById('lockBanner').style.display = isActive ? 'none' : 'block';
        document.getElementById('planName').textContent = sub && sub.plan ? (sub.plan.name + ' (' + sub.plan.billingPeriod + ')') : 'Not Selected';
        const devLimit = sub && sub.planVersion ? sub.planVersion.deviceLimit : 0;
        document.getElementById('devUsage').textContent = (d.usage ? d.usage.linkedDevices : 0) + ' / ' + devLimit;
        document.getElementById('planExpiry').textContent = sub && sub.expiresAt ? new Date(sub.expiresAt).toLocaleDateString() : 'Pending Payment';

        const devs = (d.usage && d.usage.devices) || [];
        document.getElementById('usageBody').innerHTML = devs.length ? devs.map(function (dev) {
          var sTxt = dev.isSendUnlimited ? (dev.sentUsed + ' / Unlimited') : (dev.sentUsed + ' / ' + dev.sendRemaining + ' left');
          var rTxt = dev.isReceiveUnlimited ? (dev.receivedUsed + ' / Unlimited') : (dev.receivedUsed + ' / ' + dev.receiveRemaining + ' left');
          return '<tr><td style="padding:8px;">' + esc(dev.name) + '</td><td style="padding:8px;">' + esc(dev.status) + '</td><td style="padding:8px;">' + sTxt + '</td><td style="padding:8px;">' + rTxt + '</td><td style="padding:8px;">' + (dev.resetAt ? new Date(dev.resetAt).toLocaleDateString() : '-') + '</td></tr>';
        }).join('') : '<tr><td colspan="5" style="padding:10px;color:var(--muted);">No devices linked yet.</td></tr>';

        const [pRes, bRes] = await Promise.all([fetch('/api/saas/public/plans'), fetch('/api/saas/billing/history')]);
        const pData = await pRes.json().catch(function () { return {}; });
        const sel = document.getElementById('buyPlanSelect');
        sel.innerHTML = '';
        (pData.plans || []).forEach(function (p) {
          const opt = document.createElement('option');
          opt.value = p.slug;
          opt.textContent = p.name + ' (' + p.billingPeriod + ' - INR ' + p.priceInr + ')';
          if (sub && sub.plan && sub.plan.slug === p.slug) opt.selected = true;
          sel.appendChild(opt);
        });

        const bData = await bRes.json().catch(function () { return {}; });
        const keys = bData.apiKeys || [];
        document.getElementById('apiKeyList').innerHTML = keys.length ? keys.map(function (k) { return '<div>Active Key Prefix: <code>' + esc(k.keyPrefix) + '...</code></div>'; }).join('') : '<span style="color:var(--muted);">No API key yet (unlocks after payment).</span>';
        const orders = bData.orders || [];
        document.getElementById('ordersBody').innerHTML = orders.length ? orders.map(function (o) {
          return '<tr><td style="padding:8px;"><code>' + esc(o.orderRef) + '</code></td><td style="padding:8px;">&#8377;' + Number(o.amountInr || 0) + '</td><td style="padding:8px;"><span class="badge">' + esc(o.status) + '</span></td><td style="padding:8px;">' + new Date(o.createdAt).toLocaleString() + '</td></tr>';
        }).join('') : '<tr><td colspan="4" style="padding:10px;color:var(--muted);">No payments yet.</td></tr>';
      }

      document.getElementById('btnPayNow').addEventListener('click', async function () {
        const payMsg = document.getElementById('payMsg');
        const slug = document.getElementById('buyPlanSelect').value;
        if (!slug) { payMsg.textContent = 'Please select a published plan.'; return; }
        payMsg.textContent = 'Creating YouPI-PG checkout...';
        const res = await fetch('/api/saas/billing/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ planSlug: slug })
        });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { payMsg.style.color = '#ef4444'; payMsg.textContent = d.message || 'Checkout creation failed.'; return; }
        payMsg.style.color = '#34d399';
        payMsg.innerHTML = 'Order created! <a href="' + esc(d.checkoutUrl) + '" target="_blank" style="text-decoration:underline;font-weight:700;">Open UPI Checkout</a>';
      });

      document.getElementById('btnRotateKey').addEventListener('click', async function () {
        const box = document.getElementById('newKeyBox');
        const res = await fetch('/api/saas/api-keys/rotate', { method: 'POST' });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { box.style.color = '#ef4444'; box.textContent = d.message || 'Cannot generate key.'; return; }
        box.style.color = '#34d399';
        box.textContent = 'New API Key (copy now): ' + d.plainKey;
        loadMe();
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

      btnLogout.addEventListener('click', async function () {
        await fetch('/api/saas/auth/logout', { method: 'POST' });
        loadMe();
      });

      loadMe();
    })();
  </script>
</body>
</html>`;
}
