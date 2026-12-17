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
  <title>Workspace Portal — WhatsMsg</title>
  <style nonce="${n}">
    ${baseCss()}
    :root { --sb-bg: #0f172a; --card-bg: #131c2e; --main-bg: #0b1120; --green: #10b981; --green-soft: rgba(16,185,129,0.14); }
    body { background: var(--main-bg); margin: 0; }
    .auth-wrap { min-height: 100vh; display: flex; flex-direction: column; }
    .auth-box { max-width: 440px; width: 100%; margin: 56px auto; background: var(--card-bg); }
    .shell { display: none; min-height: 100vh; }
    .sidebar { width: 248px; background: var(--sb-bg); border-right: 1px solid var(--border); display: flex; flex-direction: column; padding: 18px 14px; position: fixed; top: 0; bottom: 0; left: 0; z-index: 40; transition: transform 0.2s ease; }
    .sb-brand { display: flex; align-items: center; gap: 10px; padding: 6px 8px 18px; border-bottom: 1px solid var(--border); margin-bottom: 14px; text-decoration: none; color: #fff; }
    .sb-brand .logo-badge { width: 34px; height: 34px; font-size: 1rem; }
    .sb-sub { font-size: 0.72rem; color: var(--muted); display: block; margin-top: 2px; }
    .sb-nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
    .sb-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 9px; color: #94a3b8; background: transparent; border: none; font-size: 0.9rem; font-weight: 600; cursor: pointer; text-align: left; width: 100%; transition: all 0.15s; }
    .sb-item:hover { background: rgba(255,255,255,0.04); color: #f8fafc; }
    .sb-item.active { background: var(--green-soft); color: #34d399; }
    .sb-footer { border-top: 1px solid var(--border); padding-top: 12px; display: flex; flex-direction: column; gap: 8px; }
    .main-area { flex: 1; margin-left: 248px; min-width: 0; display: flex; flex-direction: column; }
    .topbar { height: 64px; padding: 0 24px; border-bottom: 1px solid var(--border); background: rgba(15,23,42,0.75); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: space-between; gap: 12px; position: sticky; top: 0; z-index: 20; }
    .topbar-left { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .menu-btn { display: none; background: rgba(255,255,255,0.06); border: 1px solid var(--border); color: #fff; border-radius: 8px; padding: 7px 10px; cursor: pointer; font-size: 1rem; }
    .content { padding: 24px; max-width: 1240px; width: 100%; margin: 0 auto; box-sizing: border-box; }
    .kpi-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-bottom: 20px; }
    .kpi-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: 18px; }
    .kpi-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); font-weight: 700; }
    .kpi-val { font-size: 1.55rem; font-weight: 800; color: #f8fafc; margin-top: 8px; }
    .kpi-sub { font-size: 0.78rem; color: var(--muted); margin-top: 4px; }
    .panel { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: 20px; margin-bottom: 18px; }
    .panel h3 { margin: 0 0 8px; font-size: 1.05rem; }
    .tab-pane { display: none; }
    .tab-pane.active { display: block; }
    .lock-banner { background: rgba(245,158,11,0.12); border: 1px solid rgba(245,158,11,0.35); color: #fcd34d; padding: 14px 16px; border-radius: 10px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.04em; }
    .pill-green { background: rgba(16,185,129,0.16); color: #34d399; border: 1px solid rgba(16,185,129,0.35); }
    .pill-amber { background: rgba(245,158,11,0.16); color: #fbbf24; border: 1px solid rgba(245,158,11,0.35); }
    .pill-red { background: rgba(239,68,68,0.16); color: #f87171; border: 1px solid rgba(239,68,68,0.35); }
    .pill-gray { background: rgba(148,163,184,0.14); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.28); }
    table.tbl { width: 100%; border-collapse: collapse; font-size: 0.87rem; }
    table.tbl th { text-align: left; padding: 10px 8px; border-bottom: 1px solid var(--border); color: var(--muted); font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.04em; }
    table.tbl td { padding: 11px 8px; border-bottom: 1px solid rgba(255,255,255,0.05); vertical-align: middle; }
    .btn-sm { padding: 6px 11px; font-size: 0.78rem; border-radius: 7px; }
    .code-box { background: #090e1a; border: 1px solid var(--border); border-radius: 9px; padding: 14px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.8rem; color: #e2e8f0; overflow-x: auto; white-space: pre-wrap; word-break: break-word; }
    .modal-bg { display: none; position: fixed; inset: 0; background: rgba(2,6,23,0.78); z-index: 60; align-items: center; justify-content: center; padding: 16px; }
    .modal-bg.open { display: flex; }
    .modal-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 14px; max-width: 440px; width: 100%; padding: 22px; }
    .qr-frame { background: #fff; border-radius: 10px; padding: 12px; display: inline-flex; align-items: center; justify-content: center; min-width: 220px; min-height: 220px; margin: 12px 0; }
    .backdrop { display: none; position: fixed; inset: 0; background: rgba(2,6,23,0.6); z-index: 35; }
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
  <div id="loginView" class="auth-wrap" style="display:none;">
    <header class="nav">
      <div class="wrap nav-in">
        <a href="/" class="logo"><span class="logo-badge">W</span><span>WhatsMsg</span></a>
        <div class="nav-cta">
          <a href="/#pricing" class="btn btn-outline">Plans</a>
          <a href="/signup" class="btn btn-primary">Create Account</a>
        </div>
      </div>
    </header>
    <main class="wrap">
      <div class="card auth-box">
        <h1 style="margin:0 0 6px;font-size:1.45rem;">Customer Portal Sign In</h1>
        <p style="margin:0 0 18px;color:var(--muted);font-size:0.9rem;">Sign in to manage your WhatsApp devices, API keys, webhooks, and billing.</p>
        <form id="loginForm">
          <div class="field"><label for="lEmail">Email</label><input id="lEmail" type="email" required /></div>
          <div class="field"><label for="lPass">Password</label><input id="lPass" type="password" required /></div>
          <button class="btn btn-primary" style="width:100%;" type="submit">Sign In</button>
        </form>
        <div id="lMsg" style="margin-top:12px;font-size:0.88rem;"></div>
        <p style="margin:14px 0 0;font-size:0.86rem;color:var(--muted);">New here? <a href="/signup" style="color:var(--brand);font-weight:700;">Create an account</a></p>
      </div>
    </main>
  </div>

  <div id="dashShell" class="shell">
    <div id="sbBackdrop" class="backdrop"></div>
    <aside id="sidebar" class="sidebar">
      <a href="/" class="sb-brand">
        <span class="logo-badge">W</span>
        <div>
          <strong style="font-size:1.05rem;">WhatsMsg</strong>
          <span class="sb-sub">Workspace Portal</span>
        </div>
      </a>
      <nav class="sb-nav">
        <button class="sb-item active" data-tab="overview" type="button">Dashboard</button>
        <button class="sb-item" data-tab="devices" type="button">Devices &amp; QR</button>
        <button class="sb-item" data-tab="tester" type="button">Message Tester</button>
        <button class="sb-item" data-tab="webhooks" type="button">Webhooks</button>
        <button class="sb-item" data-tab="billing" type="button">Billing &amp; Plans</button>
        <button class="sb-item" data-tab="apidocs" type="button">API &amp; Docs</button>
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
              <div class="kpi-label">Plan Expiry</div>
              <div id="planExpiry" class="kpi-val">-</div>
              <div id="expirySub" class="kpi-sub">Auto-checked via gateway</div>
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

          <div class="panel" style="overflow-x:auto;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <h3 style="margin:0;">Connected Devices</h3>
              <button id="btnReloadDevs" class="btn btn-outline btn-sm" type="button">Reload</button>
            </div>
            <table class="tbl">
              <thead><tr><th>Name</th><th>Status</th><th>Phone / Account</th><th>Actions</th></tr></thead>
              <tbody id="devicesBody"><tr><td colspan="4" style="color:var(--muted);">Loading devices...</td></tr></tbody>
            </table>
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
        var titles = { overview: 'Dashboard', devices: 'Devices & QR', tester: 'Message Tester', webhooks: 'Webhooks', billing: 'Billing & Plans', apidocs: 'API & Docs' };
        document.getElementById('pageTitle').textContent = titles[tab] || 'Dashboard';
        sidebar.classList.remove('open');
        sbBackdrop.classList.remove('open');
        if (tab === 'devices' || tab === 'tester' || tab === 'webhooks') loadSessions();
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

        const devBody = document.getElementById('devicesBody');
        devBody.innerHTML = currentSessions.length ? currentSessions.map(function (s) {
          var acct = s.phoneNumber ? (esc(s.phoneNumber) + (s.pushName ? ' (' + esc(s.pushName) + ')' : '')) : '<span style="color:var(--muted);">Not paired</span>';
          var actions = '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button class="btn btn-primary btn-sm" data-act="qr" data-id="' + esc(s.id) + '" data-name="' + esc(s.name) + '" type="button">Pair QR</button>' +
            '<button class="btn btn-outline btn-sm" data-act="start" data-id="' + esc(s.id) + '" type="button">Start</button>' +
            '<button class="btn btn-outline btn-sm" data-act="stop" data-id="' + esc(s.id) + '" type="button">Stop</button>' +
            '<button class="btn btn-outline btn-sm" style="color:#f87171;border-color:rgba(239,68,68,0.4);" data-act="del" data-id="' + esc(s.id) + '" type="button">Delete</button>' +
            '</div>';
          return '<tr><td><strong>' + esc(s.name) + '</strong><div style="font-size:0.74rem;color:var(--muted);"><code>' + esc(s.id) + '</code></div></td><td>' + statusPill(s.status) + '</td><td>' + acct + '</td><td>' + actions + '</td></tr>';
        }).join('') : '<tr><td colspan="4" style="color:var(--muted);">No devices created yet. Add one above to pair via QR!</td></tr>';

        ['testDevSelect', 'whDevSelect'].forEach(function (selId) {
          var sel = document.getElementById(selId);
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
      }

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

      document.getElementById('devicesBody').addEventListener('click', async function (ev) {
        var btn = ev.target.closest('button[data-act]');
        if (!btn) return;
        var act = btn.getAttribute('data-act');
        var id = btn.getAttribute('data-id');
        var msg = document.getElementById('devActionMsg');
        if (act === 'qr') { openQrModal(id, btn.getAttribute('data-name')); return; }
        if (act === 'del' && !confirm('Delete this WhatsApp device session?')) return;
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
