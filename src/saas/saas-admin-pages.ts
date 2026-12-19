import { FESTIVAL_THEMES, buildFestivalThemesCss, getFestivalCornerArtJs } from './festival-themes';

function escAttr(v: string): string {
  return String(v || '').replace(/[&"'<>]/g, (c) => ({ '&': '&amp;', '"': '&quot;', "'": '&#39;', '<': '&lt;', '>': '&gt;' }[c] || c));
}

export function renderAdminPlansHtml(nonce: string): string {
  const n = escAttr(nonce || '');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Plans | WhatsMsg</title>
  <style nonce="${n}">
    :root {
      --bg: #141415;
      --sidebar: #0f0f10;
      --card: #19191b;
      --inp: #232325;
      --border: rgba(237, 237, 237, 0.08);
      --ink: #ededed;
      --muted: #85858b;
      --brand: #4cc38a;
      --brand-soft: rgba(76, 195, 138, 0.12);
      --warn: #e5a93b;
      --danger: #e5484d;
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: var(--bg); color: var(--ink); font-family: 'Inter', system-ui, -apple-system, Segoe UI, Roboto, sans-serif; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
    a { color: inherit; text-decoration: none; }
    .shell { display: flex; min-height: 100vh; }
    .sidebar { width: 240px; flex-shrink: 0; background: var(--sidebar); border-right: 1px solid var(--border); padding: 16px 12px; display: flex; flex-direction: column; justify-content: space-between; }
    .brand { display: flex; align-items: center; gap: 10px; padding: 4px 10px 16px; }
    .brand img { width: 30px; height: 30px; border-radius: 7px; }
    .brand-name { font-weight: 600; font-size: 1rem; letter-spacing: -0.02em; }
    .brand-ver { font-size: 0.72rem; color: var(--muted); display: block; }
    .nav { display: grid; gap: 4px; }
    .nav-item { display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 12px; border-radius: 8px; font-size: 0.88rem; color: #a1a1a6; font-weight: 500; transition: 0.15s ease; }
    .nav-item:hover { background: rgba(237,237,237,0.04); color: var(--ink); }
    .nav-item.active { background: var(--inp); color: var(--ink); }
    .main { flex: 1; min-width: 0; padding: 24px 28px; }
    .page-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
    .page-head h1 { margin: 0; font-size: 1.5rem; font-weight: 500; display: flex; align-items: center; gap: 10px; }
    .page-sub { margin: 4px 0 0; color: var(--muted); font-size: 0.9rem; }
    .grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 20px; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 20px; min-width: 0; }
    .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    label { display: block; font-size: 0.8rem; color: var(--muted); margin-bottom: 5px; font-weight: 600; }
    input, select, textarea { width: 100%; padding: 9px 11px; border-radius: 8px; border: 1px solid var(--border); background: var(--inp); color: var(--ink); font-size: 0.9rem; outline: none; }
    input:focus, select:focus { border-color: var(--brand); }
    input:disabled { opacity: 0.45; cursor: not-allowed; }
    .field { margin-bottom: 12px; }
    .switches { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 8px; }
    .sw { display: flex; align-items: center; gap: 8px; padding: 8px 10px; background: var(--inp); border: 1px solid var(--border); border-radius: 8px; font-size: 0.84rem; cursor: pointer; }
    .sw input { width: auto; accent-color: var(--brand); }
    .quota-box { border: 1px solid rgba(16,185,129,0.24); background: rgba(16,185,129,0.05); border-radius: 10px; padding: 14px; margin: 12px 0; }
    .quota-box.is-disabled { opacity: 0.55; border-color: var(--border); background: rgba(255,255,255,0.02); }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 9px 15px; border-radius: 8px; font-weight: 600; font-size: 0.88rem; border: 1px solid transparent; cursor: pointer; }
    .btn-primary { background: var(--brand); color: #052e1f; }
    .btn-primary:hover { background: #34d399; }
    .btn-outline { background: transparent; border-color: var(--border); color: var(--ink); }
    .btn-outline:hover { border-color: var(--brand); background: var(--brand-soft); }
    .badge { display: inline-block; padding: 3px 9px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; background: var(--brand-soft); color: #34d399; border: 1px solid rgba(16,185,129,0.3); }
    .badge-warn { background: rgba(245,158,11,0.14); color: #fcd34d; border-color: rgba(245,158,11,0.3); }
    .err-box { background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.35); color: #fca5a5; padding: 10px 12px; border-radius: 8px; font-size: 0.84rem; margin-top: 10px; }
    table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
    th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.04em; }
    .admin-tabs { display: inline-flex; gap: 6px; background: var(--card); border: 1px solid var(--border); padding: 4px; border-radius: 10px; margin-bottom: 18px; }
    .admin-tab { border: 0; background: transparent; color: var(--muted); padding: 8px 16px; border-radius: 8px; font-weight: 600; font-size: 0.86rem; cursor: pointer; }
    .admin-tab.is-active { background: var(--inp); color: var(--ink); }
    .is-hidden { display: none !important; }
    /* Festival Theme Manager (CSP-safe: zero inline style=) */
    .ft-status-bar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 16px 20px; margin-bottom: 16px; }
    .ft-status-title { margin: 0; font-size: 1.05rem; font-weight: 600; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .ft-status-meta { font-size: 0.82rem; color: var(--muted); margin-top: 4px; }
    .ft-toggle-row { display: inline-flex; align-items: center; gap: 10px; font-size: 0.86rem; font-weight: 600; cursor: pointer; }
    .ft-toggle-row input { width: 18px; height: 18px; accent-color: var(--brand); cursor: pointer; }
    .ft-schedule-card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 18px 20px; margin-bottom: 16px; }
    .ft-schedule-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 12px; align-items: end; }
    .ft-banner-row { display: flex; gap: 8px; align-items: center; }
    .ft-banner-row .btn { white-space: nowrap; flex-shrink: 0; }
    .ft-actions-row { display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap; margin-top: 14px; }
    .ft-toolbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 14px; }
    .ft-search { max-width: 300px; }
    .ft-view-toggle { display: inline-flex; background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 3px; gap: 4px; }
    .ft-view-btn { border: 0; background: transparent; color: var(--muted); padding: 6px 12px; border-radius: 6px; font-size: 0.82rem; font-weight: 600; cursor: pointer; }
    .ft-view-btn.is-active { background: var(--inp); color: var(--ink); }
    .ft-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 14px; }
    .ft-grid.is-list { grid-template-columns: 1fr; gap: 8px; }
    .ft-card { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 10px; transition: border-color 0.16s ease, transform 0.16s ease; }
    .ft-card:hover { border-color: rgba(237,237,237,0.22); transform: translateY(-2px); }
    .ft-card.is-selected { border-color: var(--brand); box-shadow: 0 0 0 1px var(--brand); }
    .ft-grid.is-list .ft-card { flex-direction: row; align-items: center; padding: 10px 14px; }
    .ft-thumb { position: relative; height: 88px; border-radius: 9px; padding: 10px; display: flex; align-items: flex-end; justify-content: space-between; border: 1px solid rgba(255,255,255,0.1); background: var(--sw-bg, #232325); overflow: hidden; }
    .ft-thumb-art { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
    .ft-thumb-art .fest-corner { position: absolute; pointer-events: none; opacity: 0.9; }
    .ft-thumb-art .fest-corner--tl { top: 0; left: 0; width: 46%; }
    .ft-thumb-art .fest-corner--tr { top: 0; right: 0; width: 46%; transform: scaleX(-1); }
    .ft-thumb-art .fest-corner--bl, .ft-thumb-art .fest-corner--br { display: none; }
    .ft-grid.is-list .ft-thumb-art { display: none; }
    .ft-preview-stage .fest-overlay { position: absolute; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
    .ft-preview-stage .fest-corner { position: absolute; pointer-events: none; opacity: 0.92; }
    .ft-preview-stage .fest-corner--tl { top: 0; left: 0; width: 175px; }
    .ft-preview-stage .fest-corner--tr { top: 0; right: 0; width: 175px; transform: scaleX(-1); }
    .ft-preview-stage .fest-corner--bl { bottom: 0; left: 0; width: 160px; }
    .ft-preview-stage .fest-corner--br { bottom: 0; right: 0; width: 160px; transform: scaleX(-1); }
    .ft-thumb-pill { position: relative; z-index: 2; font-size: 0.72rem; font-weight: 700; color: #111827; background: rgba(255,255,255,0.92); padding: 3px 9px; border-radius: 999px; box-shadow: 0 2px 6px rgba(0,0,0,0.14); }
    .ft-thumb-active { position: absolute; top: 8px; right: 8px; z-index: 2; }
    .ft-grid.is-list .ft-thumb { width: 108px; height: 42px; flex-shrink: 0; padding: 6px; }
    .ft-grid.is-list .ft-thumb-pill { display: none; }
    .ft-dots { position: relative; z-index: 2; display: inline-flex; gap: 5px; background: rgba(255,255,255,0.88); padding: 4px 7px; border-radius: 999px; box-shadow: 0 2px 6px rgba(0,0,0,0.12); }
    .ft-dot { width: 9px; height: 9px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.15); }
    .ft-dot-1 { background: var(--sw-1, #fff); }
    .ft-dot-2 { background: var(--sw-2, #ea580c); }
    .ft-dot-3 { background: var(--sw-3, #111); }
    .ft-card-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .ft-card-name { margin: 0; font-size: 0.96rem; font-weight: 600; }
    .ft-card-tag { font-size: 0.76rem; color: var(--muted); }
    .ft-card-desc { margin: 4px 0 0; font-size: 0.8rem; color: var(--muted); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .ft-grid.is-list .ft-card-desc { display: none; }
    .ft-card-actions { display: flex; gap: 8px; }
    .ft-card-actions .btn { padding: 6px 11px; font-size: 0.8rem; }
    .ft-dialog { width: min(860px, 94vw); border: 1px solid var(--border); border-radius: 16px; background: var(--card); color: var(--ink); padding: 0; overflow: hidden; }
    .ft-dialog::backdrop { background: rgba(0,0,0,0.72); backdrop-filter: blur(4px); }
    .ft-dialog-head { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; border-bottom: 1px solid var(--border); }
    .ft-dialog-title { margin: 0; font-size: 1rem; font-weight: 600; }
    .ft-preview-stage { position: relative; min-height: 300px; padding: 42px 24px; text-align: center; background: var(--fest-hero-bg, #F5F5F0); color: var(--fest-ink, #111418); overflow: hidden; }
    .ft-preview-nav { display: flex; justify-content: space-between; align-items: center; max-width: 520px; margin: 0 auto 24px; padding: 8px 16px; border-radius: 999px; background: rgba(8,8,9,0.92); color: #f5f5f7; font-size: 0.82rem; font-weight: 600; position: relative; z-index: 3; }
    .ft-preview-banner { display: inline-block; padding: 5px 14px; border-radius: 999px; font-size: 0.78rem; font-weight: 500; margin-bottom: 12px; background: var(--fest-banner-bg); color: var(--fest-banner-ink); border: 1px solid var(--fest-banner-line); position: relative; z-index: 3; }
    .ft-preview-h2 { margin: 0 0 8px; font-size: 1.85rem; font-weight: 700; color: var(--fest-ink, #111418); position: relative; z-index: 3; }
    .ft-preview-accent { color: var(--fest-accent, #EA580C); }
    .ft-preview-p { margin: 0 auto 18px; max-width: 440px; font-size: 0.88rem; color: var(--fest-muted, #4B5563); position: relative; z-index: 3; }
    .ft-dialog-foot { display: flex; justify-content: flex-end; gap: 10px; padding: 14px 18px; border-top: 1px solid var(--border); }
    .ft-toast { position: fixed; right: 22px; bottom: 22px; z-index: 90; background: #0f0f10; color: #f5f5f7; border: 1px solid rgba(255,255,255,0.14); padding: 10px 16px; border-radius: 999px; font-size: 0.84rem; font-weight: 600; box-shadow: 0 12px 28px rgba(0,0,0,0.4); }
    ${buildFestivalThemesCss()}
    ${FESTIVAL_THEMES.map((t) => `.ft-card[data-swatch-theme="${t.id}"] { --sw-bg: ${t.vars['--fest-hero-bg']}; --sw-1: ${t.swatches[0]}; --sw-2: ${t.swatches[1]}; --sw-3: ${t.swatches[2]}; }`).join('\n    ')}
    @media (max-width: 960px) { .ft-schedule-grid { grid-template-columns: 1fr; } }
    @media (max-width: 960px) {
      .shell { flex-direction: column; }
      .sidebar { width: 100%; border-right: 0; border-bottom: 1px solid var(--border); }
      .nav { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
      .grid, .row-2, .switches { grid-template-columns: 1fr; }
      .main { padding: 18px 14px; }
    }
  </style>
</head>
<body>
  <div class="shell">
    <aside class="sidebar">
      <div>
        <div class="brand">
          <img src="/openwa_logo.webp" alt="WhatsMsg" />
          <div>
            <span class="brand-name">WhatsMsg</span>
            <span class="brand-ver">SaaS Admin</span>
          </div>
        </div>
        <nav class="nav">
          <a class="nav-item" href="/login">Dashboard</a>
          <a class="nav-item" href="/sessions">Sessions</a>
          <a class="nav-item" href="/chats">Chats</a>
          <a class="nav-item" href="/webhooks">Webhooks</a>
          <a class="nav-item" href="/templates">Templates</a>
          <a class="nav-item" href="/api-keys">API Keys</a>
          <a class="nav-item active" href="/admin/plans">Plans</a>
          <a class="nav-item" href="/">Public Landing</a>
        </nav>
      </div>
      <button id="btnAdminLogout" class="btn btn-outline" type="button" style="width:100%;display:none;">Lock / Logout</button>
    </aside>

    <main class="main">
      <div class="page-head">
        <div>
          <h1>Plans &amp; Quotas <span class="badge">CONNECTED</span></h1>
          <p class="page-sub">Create, preview, and publish Monthly or Yearly WhatsMsg SaaS plans with API quotas and plugin gates.</p>
        </div>
      </div>

      <div id="authCard" class="card" style="max-width:440px;margin:48px auto;display:none;">
        <h2 style="margin:0 0 8px;">Admin API Key Required</h2>
        <p style="margin:0 0 14px;color:var(--muted);font-size:0.88rem;">Enter your Super Admin API Key (<code>x-api-key</code>) to create, preview, and publish plans.</p>
        <form id="authForm">
          <div class="field"><label for="adminKeyInput">Admin API Key</label><input id="adminKeyInput" type="password" required /></div>
          <button class="btn btn-primary" style="width:100%;" type="submit">Unlock Plan Builder</button>
        </form>
        <div id="authErr" style="color:#fca5a5;font-size:0.85rem;margin-top:10px;"></div>
      </div>

      <div id="builderApp" style="display:none;">
        <div class="admin-tabs">
          <button type="button" id="tabBtnPlans" class="admin-tab is-active">Plans &amp; Billing</button>
          <button type="button" id="tabBtnThemes" class="admin-tab">Festival Themes</button>
        </div>
        <div id="plansTabPanel">
        <div class="grid">
          <section class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
              <h2 id="formTitle" style="margin:0;font-size:1.15rem;font-weight:500;">Create new plan</h2>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn btn-outline" data-preset="starter" type="button" style="height:30px;padding:0 10px;font-size:0.78rem;">Preset: Starter</button>
                <button class="btn btn-outline" data-preset="pro" type="button" style="height:30px;padding:0 10px;font-size:0.78rem;">Preset: Pro</button>
                <button class="btn btn-outline" data-preset="business" type="button" style="height:30px;padding:0 10px;font-size:0.78rem;">Preset: Business</button>
                <button id="btnResetForm" class="btn btn-outline" type="button" style="height:30px;padding:0 10px;font-size:0.78rem;">+ Blank</button>
              </div>
            </div>
            <p style="margin:0 0 14px;color:var(--muted);font-size:0.84rem;">Set price, device slots, and which workspace tabs/APIs this plan unlocks. Click <strong>Publish Plan</strong> to make it live for customers.</p>
            <input id="editPlanId" type="hidden" />
            <div class="row-2">
              <div class="field"><label for="pName">Plan Name</label><input id="pName" placeholder="Starter Monthly" required /></div>
              <div class="field"><label for="pSlug">Slug (URL ID)</label><input id="pSlug" placeholder="starter-monthly" /></div>
            </div>
            <div class="row-2">
              <div class="field"><label for="pPeriod">Billing Period</label><select id="pPeriod"><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select></div>
              <div class="field"><label for="pPrice">Price (INR)</label><input id="pPrice" type="number" min="0" value="999" /></div>
            </div>
            <div class="field"><label for="pDesc">Description</label><input id="pDesc" placeholder="Best for growing teams" /></div>
            <div class="row-2">
              <div class="field"><label for="pDevLimit">Max Linked Devices</label><input id="pDevLimit" type="number" min="1" value="1" /></div>
              <div class="field"><label for="pBulkCap">Bulk Cap (recipients/campaign)</label><input id="pBulkCap" type="number" min="0" value="0" /></div>
            </div>
            <div class="row-2" style="margin-bottom:12px;">
              <label class="sw"><input id="pBulkOn" type="checkbox" /> Bulk Messaging ON</label>
              <label class="sw"><input id="pPublic" type="checkbox" checked /> Visible on Public Pricing</label>
            </div>

            <label>Customer Features (ON/OFF)</label>
            <div id="featureSwitches" class="switches"></div>

            <div id="apiQuotaBox" class="quota-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
                <strong style="font-size:0.88rem;">API Messaging Quotas (<code>api_access</code> only)</strong>
                <span id="apiQuotaNote" style="font-size:0.76rem;color:var(--muted);">Applies to API send &amp; receive per device/month</span>
              </div>
              <div class="row-2">
                <div class="field" style="margin-bottom:0;">
                  <label for="pSendLimit">Monthly Send Limit / Device</label>
                  <input id="pSendLimit" type="number" min="0" value="5000" />
                  <label class="sw" style="margin-top:6px;"><input id="pSendUnlimited" type="checkbox" /> Unlimited Send</label>
                </div>
                <div class="field" style="margin-bottom:0;">
                  <label for="pRecvLimit">Monthly Receive Limit / Device</label>
                  <input id="pRecvLimit" type="number" min="0" value="5000" />
                  <label class="sw" style="margin-top:6px;"><input id="pRecvUnlimited" type="checkbox" /> Unlimited Receive</label>
                </div>
              </div>
            </div>

            <label style="margin-top:14px;">Approved Plugins (ON/OFF)</label>
            <div id="pluginSwitches" class="switches"></div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;">
              <button id="btnSaveDraft" class="btn btn-outline" type="button">Save Draft</button>
              <button id="btnPreview" class="btn btn-outline" type="button">Preview &amp; Check Dependencies</button>
              <button id="btnPublish" class="btn btn-primary" type="button">Publish Plan</button>
            </div>
            <div id="formMsg" style="margin-top:10px;font-size:0.88rem;"></div>
            <div id="depErrors" class="err-box" style="display:none;"></div>
          </section>

          <aside style="display:grid;gap:20px;align-content:start;">
            <div class="card">
              <h3 style="margin:0 0 8px;font-size:0.98rem;font-weight:500;">How plans work</h3>
              <ol style="margin:0;padding-left:18px;color:var(--muted);font-size:0.84rem;display:grid;gap:6px;">
                <li><strong>Pick limits &amp; features:</strong> Devices = max WhatsApp numbers a customer can pair. Features control which tabs &amp; APIs unlock in <code>/portal</code>.</li>
                <li><strong>Save Draft &amp; Publish:</strong> Only <em>Published</em> + <em>Visible</em> plans appear on the landing page and customer portal.</li>
                <li><strong>Manual UPI Approval:</strong> Customers scan your UPI QR, submit their UTR, and you click <em>Approve</em> below to activate their workspace.</li>
              </ol>
            </div>

            <div class="card">
              <h3 style="margin:0 0 10px;">Live Pricing Card Preview</h3>
              <div id="previewCard" style="background:var(--inp);border:1px solid var(--border);border-radius:10px;padding:16px;"></div>
            </div>

            <div class="card">
              <h3 style="margin:0 0 10px;">All Plans &amp; Versions</h3>
              <div id="plansList" style="display:grid;gap:10px;"></div>
            </div>
          </aside>
        </div>

        <section class="card" style="margin-top:20px;">
          <h3 style="margin:0 0 8px;">Manual UPI Payment Settings</h3>
          <p style="margin:0 0 12px;color:var(--muted);font-size:0.86rem;">Customers will scan this UPI QR / ID in their portal and submit their UTR for your manual approval.</p>
          <form id="upiSettingsForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;align-items:end;">
            <div class="field" style="margin:0;"><label for="upiIdInput">Your UPI ID</label><input id="upiIdInput" type="text" placeholder="e.g. business@ybl" required /></div>
            <div class="field" style="margin:0;"><label for="upiPayeeInput">Payee / Business Name</label><input id="upiPayeeInput" type="text" placeholder="WhatsMsg" /></div>
            <div class="field" style="margin:0;"><label for="upiNoteInput">Payment Instructions (Optional)</label><input id="upiNoteInput" type="text" placeholder="e.g. Pay & enter 12-digit UTR" /></div>
            <div><button class="btn btn-primary" type="submit">Save UPI Settings</button></div>
          </form>
          <div id="upiSettingsMsg" style="margin-top:10px;font-size:0.86rem;"></div>
        </section>

        <section class="card" style="margin-top:20px;overflow-x:auto;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;">Customer UPI Payments (Manual Approval)</h3>
            <button id="btnReloadOrders" class="btn btn-outline" type="button">Refresh Orders</button>
          </div>
          <table>
            <thead><tr><th>Order Ref</th><th>Workspace / Email</th><th>Plan</th><th>Amount</th><th>UTR / Txn Ref</th><th>Status</th><th>Action</th></tr></thead>
            <tbody id="ordersAdminBody"><tr><td colspan="7" style="color:var(--muted);">Loading...</td></tr></tbody>
          </table>
          <div id="ordersAdminMsg" style="margin-top:10px;font-size:0.86rem;"></div>
        </section>

        <section class="card" style="margin-top:20px;overflow-x:auto;">
          <h3 style="margin:0 0 12px;">Customer Subscriptions &amp; Plan Versions</h3>
          <table>
            <thead><tr><th>Workspace</th><th>Customer</th><th>Plan</th><th>Version</th><th>Status</th><th>Expires</th><th>Change Plan</th></tr></thead>
            <tbody id="subsBody"><tr><td colspan="7" style="color:var(--muted);">Loading...</td></tr></tbody>
          </table>
          <div id="subsMsg" style="margin-top:10px;font-size:0.86rem;"></div>
        </section>
        </div>

        <section id="themesTabPanel" class="is-hidden">
          <div class="ft-status-bar">
            <div>
              <h2 class="ft-status-title">
                <span id="ftLiveName">Default</span>
                <span id="ftStatusPill" class="badge">Active Live</span>
              </h2>
              <div id="ftLiveMeta" class="ft-status-meta">Classic Brand · Last published: —</div>
            </div>
            <label class="ft-toggle-row">
              <input type="checkbox" id="ftEnableToggle" checked />
              <span>Enable Festive Theme</span>
            </label>
          </div>

          <div class="ft-schedule-card">
            <div class="ft-schedule-grid">
              <div>
                <label for="ftBannerInput">Festive Banner Message (Optional, max 140 chars)</label>
                <div class="ft-banner-row">
                  <input id="ftBannerInput" type="text" maxlength="140" placeholder="Optional announcement shown on hero..." />
                  <button type="button" id="ftUseSampleBtn" class="btn btn-outline">Use sample</button>
                </div>
              </div>
              <div>
                <label for="ftStartInput">Scheduled Start (IST, optional)</label>
                <input id="ftStartInput" type="date" />
              </div>
              <div>
                <label for="ftEndInput">Scheduled End (IST, optional)</label>
                <input id="ftEndInput" type="date" />
              </div>
            </div>
            <div class="ft-actions-row">
              <button type="button" id="ftPreviewSelectedBtn" class="btn btn-outline">Preview Selected Hero</button>
              <button type="button" id="ftPublishBtn" class="btn btn-primary">Save &amp; Publish Live</button>
            </div>
          </div>

          <div class="ft-toolbar">
            <input id="ftSearchInput" type="search" class="ft-search" placeholder="Search 17 festival themes..." />
            <div class="ft-view-toggle">
              <button type="button" id="ftGridViewBtn" class="ft-view-btn is-active">Grid</button>
              <button type="button" id="ftListViewBtn" class="ft-view-btn">List</button>
            </div>
          </div>

          <div id="ftThemesGrid" class="ft-grid"></div>
        </section>
      </div>
    </main>
  </div>

  <dialog id="themePreviewDialog" class="ft-dialog">
    <div class="ft-dialog-head">
      <h3 id="ftDialogTitle" class="ft-dialog-title">Hero Preview</h3>
      <button type="button" id="ftDialogCloseBtn" class="btn btn-outline">Close</button>
    </div>
    <div id="ftPreviewStage" class="ft-preview-stage">
      <div id="ftPreviewOverlay" class="fest-overlay" aria-hidden="true"></div>
      <div class="ft-preview-nav">
        <span>WhatsMsg</span>
        <span>Capabilities · Pricing · Portal</span>
      </div>
      <div id="ftPreviewBanner" class="ft-preview-banner is-hidden"></div>
      <h2 class="ft-preview-h2">WhatsApp API Platform <span class="ft-preview-accent">Built to Scale</span></h2>
      <p class="ft-preview-p">Preview of your live landing hero with the selected festival theme palette and banner message.</p>
    </div>
    <div class="ft-dialog-foot">
      <button type="button" id="ftDialogSelectBtn" class="btn btn-outline">Select Theme</button>
      <button type="button" id="ftDialogPublishBtn" class="btn btn-primary">Save &amp; Publish Live</button>
    </div>
  </dialog>
  <div id="themeToast" class="ft-toast is-hidden">Festival theme published live</div>

  <script nonce="${n}">
    (function () {
      const KEY = 'whatsmsg_admin_api_key';
      let catalog = { features: [], plugins: [] };
      const getKey = function () { return sessionStorage.getItem(KEY) || ''; };

      async function api(url, opts) {
        const headers = Object.assign(
          { 'Content-Type': 'application/json', 'X-Requested-With': 'OpenWA-Dashboard' },
          getKey() ? { 'x-api-key': getKey() } : {},
          (opts && opts.headers) || {}
        );
        return fetch(url, Object.assign({}, opts, { headers }));
      }

      function esc(s) {
        return String(s == null ? '' : s).replace(/[&"'<>]/g, function (c) {
          return ({ '&': '&amp;', '"': '&quot;', "'": '&#39;', '<': '&lt;', '>': '&gt;' })[c];
        });
      }

      function syncQuotaControls() {
        const apiCb = document.querySelector('[data-feat="api_access"]');
        const apiOn = apiCb ? apiCb.checked : true;
        const box = document.getElementById('apiQuotaBox');
        const sendUnl = document.getElementById('pSendUnlimited');
        const recvUnl = document.getElementById('pRecvUnlimited');
        const sendInp = document.getElementById('pSendLimit');
        const recvInp = document.getElementById('pRecvLimit');
        if (!apiOn) {
          box.classList.add('is-disabled');
          sendUnl.disabled = true;
          recvUnl.disabled = true;
          sendInp.disabled = true;
          recvInp.disabled = true;
        } else {
          box.classList.remove('is-disabled');
          sendUnl.disabled = false;
          recvUnl.disabled = false;
          sendInp.disabled = sendUnl.checked;
          recvInp.disabled = recvUnl.checked;
        }
      }

      function readForm() {
        const features = {};
        document.querySelectorAll('[data-feat]').forEach(function (el) { features[el.getAttribute('data-feat')] = el.checked; });
        const plugins = {};
        document.querySelectorAll('[data-plug]').forEach(function (el) { plugins[el.getAttribute('data-plug')] = el.checked; });
        const apiOn = Boolean(features.api_access);
        const sendLimit = !apiOn ? 0 : (document.getElementById('pSendUnlimited').checked ? -1 : Number(document.getElementById('pSendLimit').value || 0));
        const recvLimit = !apiOn ? 0 : (document.getElementById('pRecvUnlimited').checked ? -1 : Number(document.getElementById('pRecvLimit').value || 0));
        return {
          name: document.getElementById('pName').value,
          slug: document.getElementById('pSlug').value || undefined,
          billingPeriod: document.getElementById('pPeriod').value,
          priceInr: Number(document.getElementById('pPrice').value || 0),
          description: document.getElementById('pDesc').value,
          deviceLimit: Number(document.getElementById('pDevLimit').value || 1),
          bulkMaxRecipients: Number(document.getElementById('pBulkCap').value || 0),
          monthlySendLimitPerDevice: sendLimit,
          monthlyReceiveLimitPerDevice: recvLimit,
          bulkMessagingEnabled: document.getElementById('pBulkOn').checked,
          isPublic: document.getElementById('pPublic').checked,
          features: features,
          plugins: plugins
        };
      }

      function renderLivePreview() {
        syncQuotaControls();
        const f = readForm();
        const feats = Object.keys(f.features).filter(function (k) { return f.features[k]; });
        const plugs = Object.keys(f.plugins).filter(function (k) { return f.plugins[k]; });
        const sendTxt = !f.features.api_access ? 'API OFF' : (f.monthlySendLimitPerDevice < 0 ? 'Unlimited' : f.monthlySendLimitPerDevice);
        const recvTxt = !f.features.api_access ? 'API OFF' : (f.monthlyReceiveLimitPerDevice < 0 ? 'Unlimited' : f.monthlyReceiveLimitPerDevice);
        document.getElementById('previewCard').innerHTML =
          '<span class="badge">' + esc(f.billingPeriod.toUpperCase()) + (f.isPublic ? ' &middot; PUBLIC' : ' &middot; HIDDEN') + '</span>'
          + '<h4 style="margin:10px 0 4px;">' + esc(f.name || 'Untitled Plan') + '</h4>'
          + '<div style="font-size:1.6rem;font-weight:800;margin:6px 0;">&#8377;' + Number(f.priceInr || 0).toLocaleString('en-IN') + '</div>'
          + '<div style="font-size:0.84rem;color:var(--muted);display:grid;gap:4px;">'
          + '<div>Devices: ' + f.deviceLimit + '</div>'
          + '<div>API Send/dev/mo: ' + esc(sendTxt) + ' | API Receive/dev/mo: ' + esc(recvTxt) + '</div>'
          + '<div>Bulk: ' + (f.bulkMessagingEnabled ? ('ON (cap ' + f.bulkMaxRecipients + ')') : 'OFF') + '</div>'
          + '<div>Features: ' + (feats.join(', ') || 'None') + '</div>'
          + '<div>Plugins: ' + (plugs.join(', ') || 'None') + '</div>'
          + '</div>';
      }

      const FEATURE_HINTS = {
        api_access: { label: 'REST API & Message Tester', hint: 'Unlocks x-api-key, Send/Receive quotas, Number Checker & Tester' },
        webhooks: { label: 'Webhooks', hint: 'Real-time HTTP callbacks for incoming messages & status updates' },
        templates: { label: 'Message Templates', hint: 'Save and reuse message templates in customer portal' },
        automation: { label: 'Automation Rules', hint: 'Auto-replies and scheduled workflow rules' },
        chats: { label: 'Live Chats Inbox', hint: 'View conversations and reply directly from /portal' },
        analytics: { label: 'Usage Analytics', hint: 'Show message volume charts and per-device stats' },
        plugins: { label: 'Plugins Access', hint: 'Allow approved plugins toggled below' }
      };

      function buildSwitches() {
        document.getElementById('featureSwitches').innerHTML = (catalog.features || []).map(function (k) {
          var meta = FEATURE_HINTS[k] || { label: k, hint: '' };
          return '<label class="sw" style="flex-direction:column;align-items:flex-start;gap:2px;"><span style="display:flex;align-items:center;gap:8px;font-weight:500;"><input type="checkbox" data-feat="' + esc(k) + '"' + (k === 'api_access' ? ' checked' : '') + ' /> ' + esc(meta.label) + '</span>' + (meta.hint ? '<span style="font-size:0.74rem;color:var(--muted);padding-left:22px;">' + esc(meta.hint) + '</span>' : '') + '</label>';
        }).join('');
        document.getElementById('pluginSwitches').innerHTML = (catalog.plugins || []).map(function (p) {
          return '<label class="sw"><input type="checkbox" data-plug="' + esc(p.id) + '" /> ' + esc(p.name) + '</label>';
        }).join('');
        document.querySelectorAll('#builderApp input, #builderApp select').forEach(function (el) {
          el.addEventListener('change', renderLivePreview);
          el.addEventListener('input', renderLivePreview);
        });
      }

      document.querySelectorAll('button[data-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var p = btn.getAttribute('data-preset');
          var presets = {
            starter: { name: 'Starter', slug: 'starter-monthly', price: 499, desc: '1 WhatsApp device with REST API and webhooks', dev: 1, send: 2000, recv: 2000, bulk: false, cap: 0, feats: ['api_access', 'webhooks', 'analytics'] },
            pro: { name: 'Pro', slug: 'pro-monthly', price: 1499, desc: '3 devices, live Chats inbox, templates & bulk', dev: 3, send: 10000, recv: 10000, bulk: true, cap: 200, feats: ['api_access', 'webhooks', 'chats', 'templates', 'analytics'] },
            business: { name: 'Business Unlimited', slug: 'business-monthly', price: 3999, desc: '10 devices, unlimited API messaging & plugins', dev: 10, send: -1, recv: -1, bulk: true, cap: 1000, feats: ['api_access', 'webhooks', 'chats', 'templates', 'automation', 'analytics', 'plugins'] }
          };
          var cfg = presets[p];
          if (!cfg) return;
          document.getElementById('editPlanId').value = '';
          document.getElementById('formTitle').textContent = 'Create new plan (' + cfg.name + ')';
          document.getElementById('pSlug').disabled = false;
          document.getElementById('pPeriod').disabled = false;
          document.getElementById('pName').value = cfg.name;
          document.getElementById('pSlug').value = cfg.slug;
          document.getElementById('pPeriod').value = 'monthly';
          document.getElementById('pPrice').value = cfg.price;
          document.getElementById('pDesc').value = cfg.desc;
          document.getElementById('pDevLimit').value = cfg.dev;
          document.getElementById('pBulkOn').checked = cfg.bulk;
          document.getElementById('pBulkCap').value = cfg.cap;
          document.getElementById('pPublic').checked = true;
          document.getElementById('pSendUnlimited').checked = cfg.send < 0;
          document.getElementById('pRecvUnlimited').checked = cfg.recv < 0;
          document.getElementById('pSendLimit').value = cfg.send < 0 ? 0 : cfg.send;
          document.getElementById('pRecvLimit').value = cfg.recv < 0 ? 0 : cfg.recv;
          document.querySelectorAll('[data-feat]').forEach(function (el) { el.checked = cfg.feats.includes(el.getAttribute('data-feat')); });
          renderLivePreview();
        });
      });

      function loadPlanIntoForm(item) {
        const p = item.plan;
        const v = item.draftVersion || item.publishedVersion || {};
        document.getElementById('editPlanId').value = p.id;
        document.getElementById('formTitle').textContent = 'Edit Plan: ' + p.name;
        document.getElementById('pName').value = p.name;
        document.getElementById('pSlug').value = p.slug;
        document.getElementById('pSlug').disabled = true;
        document.getElementById('pPeriod').value = p.billingPeriod;
        document.getElementById('pPeriod').disabled = true;
        document.getElementById('pDesc').value = p.description || '';
        document.getElementById('pPrice').value = v.priceInr || 0;
        document.getElementById('pDevLimit').value = v.deviceLimit || 1;
        const sLim = Number(v.monthlySendLimitPerDevice ?? 0);
        const rLim = Number(v.monthlyReceiveLimitPerDevice ?? 0);
        document.getElementById('pSendUnlimited').checked = sLim < 0;
        document.getElementById('pSendLimit').value = sLim < 0 ? 0 : sLim;
        document.getElementById('pRecvUnlimited').checked = rLim < 0;
        document.getElementById('pRecvLimit').value = rLim < 0 ? 0 : rLim;
        document.getElementById('pBulkOn').checked = Boolean(v.bulkMessagingEnabled);
        document.getElementById('pBulkCap').value = v.bulkMaxRecipients || 0;
        document.getElementById('pPublic').checked = Boolean(p.isPublic);
        const fMap = v.featuresJson || {};
        const pMap = v.pluginsJson || {};
        document.querySelectorAll('[data-feat]').forEach(function (el) { el.checked = Boolean(fMap[el.getAttribute('data-feat')]); });
        document.querySelectorAll('[data-plug]').forEach(function (el) { el.checked = Boolean(pMap[el.getAttribute('data-plug')]); });
        renderLivePreview();
      }

      async function loadAll() {
        const catRes = await api('/api/saas/admin/catalog');
        if (!catRes.ok) {
          document.getElementById('authCard').style.display = 'block';
          document.getElementById('builderApp').style.display = 'none';
          document.getElementById('btnAdminLogout').style.display = 'none';
          return false;
        }
        document.getElementById('authCard').style.display = 'none';
        document.getElementById('builderApp').style.display = 'block';
        document.getElementById('btnAdminLogout').style.display = 'inline-flex';
        catalog = await catRes.json();
        buildSwitches();
        renderLivePreview();

        const [pRes, sRes, uRes, oRes] = await Promise.all([
          api('/api/saas/admin/plans'),
          api('/api/saas/admin/subscriptions'),
          api('/api/saas/admin/upi-settings'),
          api('/api/saas/admin/orders')
        ]);
        if (uRes.ok) {
          const uData = await uRes.json().catch(function () { return {}; });
          document.getElementById('upiIdInput').value = uData.upiId || '';
          document.getElementById('upiPayeeInput').value = uData.payeeName || 'WhatsMsg';
          document.getElementById('upiNoteInput').value = uData.instructions || '';
        }
        if (oRes.ok) {
          const oData = await oRes.json().catch(function () { return {}; });
          const orders = oData.orders || [];
          document.getElementById('ordersAdminBody').innerHTML = orders.length
            ? orders.map(function (o) {
                var isDone = o.status === 'observed_success' || o.status === 'reconciled';
                var isClosed = isDone || o.status === 'failed' || o.status === 'expired';
                var stLabel = o.gatewayStatus === 'UTR_SUBMITTED' && !isDone ? 'UTR_SUBMITTED' : String(o.status || '').toUpperCase();
                var actHtml = isClosed
                  ? '<span class="badge">' + esc(stLabel) + '</span>'
                  : '<div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="btn btn-primary" data-ord-act="approve" data-id="' + esc(o.id) + '" type="button">Approve</button><button class="btn btn-outline" data-ord-act="reject" data-id="' + esc(o.id) + '" type="button">Reject</button></div>';
                return '<tr><td><code>' + esc(o.orderRef) + '</code></td><td><strong>' + esc(o.workspaceName) + '</strong><div style="font-size:0.78rem;color:var(--muted);">' + esc(o.ownerEmail) + '</div></td><td>' + esc(o.planName) + ' (' + esc(o.billingPeriod) + ')</td><td>&#8377;' + Number(o.amountInr || 0) + '</td><td><code>' + esc(o.bankReference || '-') + '</code></td><td><span class="badge">' + esc(stLabel) + '</span></td><td>' + actHtml + '</td></tr>';
              }).join('')
            : '<tr><td colspan="7" style="color:var(--muted);">No payment orders yet.</td></tr>';
        }
        const pData = await pRes.json();
        const listEl = document.getElementById('plansList');
        const items = pData.plans || [];
        listEl.innerHTML = items.length ? '' : '<div style="color:var(--muted);font-size:0.86rem;">No plans created yet.</div>';
        items.forEach(function (it) {
          const row = document.createElement('div');
          row.style.cssText = 'padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--inp);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;';
          const pub = it.publishedVersion ? ('v' + it.publishedVersion.versionNumber + ' Published') : 'Not Published';
          const dr = it.draftVersion ? ('v' + it.draftVersion.versionNumber + ' Draft') : '';
          row.innerHTML = '<div><strong>' + esc(it.plan.name) + '</strong> <span class="badge">' + esc(pub) + '</span> ' + (dr ? '<span class="badge badge-warn">' + esc(dr) + '</span>' : '') + '</div>';
          const acts = document.createElement('div');
          acts.style.cssText = 'display:flex;gap:6px;align-items:center;';
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn btn-outline';
          btn.textContent = 'Edit';
          btn.addEventListener('click', function () { loadPlanIntoForm(it); });
          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'btn btn-outline';
          delBtn.style.cssText = 'color:#e5484d;border-color:rgba(229,72,77,0.35);';
          delBtn.textContent = 'Delete';
          delBtn.addEventListener('click', async function () {
            if (!confirm('Delete plan "' + it.plan.name + '"?')) return;
            const dRes = await api('/api/saas/admin/plans/' + encodeURIComponent(it.plan.id), { method: 'DELETE' });
            const dData = await dRes.json().catch(function () { return {}; });
            const msgEl = document.getElementById('formMsg');
            if (!dRes.ok) {
              msgEl.style.color = '#fca5a5';
              msgEl.textContent = dData.message || 'Could not delete plan.';
              return;
            }
            msgEl.style.color = '#34d399';
            msgEl.textContent = 'Deleted plan: ' + it.plan.name;
            loadAll();
          });
          acts.appendChild(btn);
          acts.appendChild(delBtn);
          row.appendChild(acts);
          listEl.appendChild(row);
        });

        if (!sRes.ok) {
          document.getElementById('subsBody').innerHTML = '<tr><td colspan="7" style="color:#fca5a5;">Failed to load customer subscriptions.</td></tr>';
        } else {
          const sData = await sRes.json().catch(function () { return {}; });
          const subs = sData.subscriptions || [];
          const publishedPlans = items.filter(function (it) {
            return Boolean(it.publishedVersion || (it.plan && it.plan.currentPublishedVersionId));
          });
          document.getElementById('subsBody').innerHTML = subs.length
            ? subs.map(function (s) {
                const curPlanId = s.plan ? s.plan.id : '';
                const optionsHtml = publishedPlans.length
                  ? publishedPlans.map(function (it) {
                      const pl = it.plan || {};
                      const sel = pl.id === curPlanId ? ' selected' : '';
                      const price = it.publishedVersion ? ' (INR ' + it.publishedVersion.priceInr + '/' + pl.billingPeriod + ')' : '';
                      return '<option value="' + esc(pl.id) + '"' + sel + '>' + esc((pl.name || '') + price) + '</option>';
                    }).join('')
                  : '<option value="">No published plans</option>';
                return '<tr><td>' + esc(s.workspace ? s.workspace.name : '-') + '</td><td>' + esc(s.customer ? s.customer.email : '-') + '</td><td>' + esc(s.plan ? s.plan.name : '-') + '</td><td>v' + esc(s.planVersion ? s.planVersion.versionNumber : '-') + '</td><td><span class="badge">' + esc(s.status) + '</span></td><td>' + (s.expiresAt ? new Date(s.expiresAt).toLocaleDateString() : '-') + '</td><td><div style="display:flex;gap:6px;align-items:center;"><select class="sub-plan-select" data-sub-id="' + esc(s.subscriptionId) + '" data-cur-plan="' + esc(curPlanId) + '" style="min-width:170px;padding:6px 8px;font-size:0.82rem;">' + optionsHtml + '</select><button type="button" class="btn btn-outline sub-plan-save" data-sub-id="' + esc(s.subscriptionId) + '">Change</button></div></td></tr>';
              }).join('')
            : '<tr><td colspan="7" style="color:var(--muted);">No customer subscriptions yet.</td></tr>';
        }

        document.querySelectorAll('.sub-plan-save').forEach(function (btn) {
          btn.addEventListener('click', async function () {
            const subId = btn.getAttribute('data-sub-id');
            const sel = document.querySelector('.sub-plan-select[data-sub-id="' + subId + '"]');
            const msgEl = document.getElementById('subsMsg');
            const planId = sel ? sel.value : '';
            if (!planId) {
              msgEl.style.color = '#fca5a5';
              msgEl.textContent = 'Select a published plan first.';
              return;
            }
            const planLabel = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : 'selected plan';
            if (!confirm('Change customer subscription to "' + planLabel + '"?')) return;
            btn.disabled = true;
            msgEl.style.color = 'var(--muted)';
            msgEl.textContent = 'Updating customer plan...';
            const res = await api('/api/saas/admin/subscriptions/' + encodeURIComponent(subId) + '/plan', {
              method: 'PUT',
              body: JSON.stringify({ planId: planId }),
            });
            const d = await res.json().catch(function () { return {}; });
            btn.disabled = false;
            if (!res.ok) {
              msgEl.style.color = '#fca5a5';
              msgEl.textContent = d.message || 'Failed to change plan.';
              return;
            }
            msgEl.style.color = '#34d399';
            msgEl.textContent = 'Updated subscription to ' + (d.planName || 'new plan') + ' (v' + (d.versionNumber || '?') + ').';
            await loadAll();
          });
        });
        return true;
      }

      async function saveDraftOnly() {
        const msg = document.getElementById('formMsg');
        const errBox = document.getElementById('depErrors');
        errBox.style.display = 'none';
        const id = document.getElementById('editPlanId').value;
        const payload = readForm();
        const res = id
          ? await api('/api/saas/admin/plans/' + encodeURIComponent(id) + '/draft', { method: 'PUT', body: JSON.stringify(payload) })
          : await api('/api/saas/admin/plans', { method: 'POST', body: JSON.stringify(payload) });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) {
          msg.style.color = '#fca5a5';
          msg.textContent = d.message || 'Save failed.';
          return null;
        }
        document.getElementById('editPlanId').value = d.plan.id;
        msg.style.color = '#34d399';
        msg.textContent = 'Saved draft v' + d.draftVersion.versionNumber + '.';
        if (d.errors && d.errors.length) {
          errBox.style.display = 'block';
          errBox.innerHTML = '<strong>Dependency Issues:</strong><br/>' + d.errors.map(esc).join('<br/>');
        }
        return d.plan.id;
      }

      document.getElementById('btnSaveDraft').addEventListener('click', async function () {
        if (await saveDraftOnly()) loadAll();
      });

      document.getElementById('btnPreview').addEventListener('click', async function () {
        const id = await saveDraftOnly();
        if (!id) return;
        const res = await api('/api/saas/admin/plans/' + encodeURIComponent(id) + '/preview', { method: 'POST' });
        const d = await res.json();
        const errBox = document.getElementById('depErrors');
        if (d.errors && d.errors.length) {
          errBox.style.display = 'block';
          errBox.innerHTML = '<strong>Cannot publish yet:</strong><br/>' + d.errors.map(esc).join('<br/>');
        } else {
          errBox.style.display = 'none';
          document.getElementById('formMsg').textContent = 'Preview valid! Ready to publish.';
        }
      });

      document.getElementById('btnPublish').addEventListener('click', async function () {
        const id = await saveDraftOnly();
        if (!id) return;
        const res = await api('/api/saas/admin/plans/' + encodeURIComponent(id) + '/publish', {
          method: 'POST',
          body: JSON.stringify({ isPublic: document.getElementById('pPublic').checked })
        });
        const d = await res.json().catch(function () { return {}; });
        const errBox = document.getElementById('depErrors');
        if (!res.ok) {
          if (d.errors && d.errors.length) {
            errBox.style.display = 'block';
            errBox.innerHTML = '<strong>Publish blocked:</strong><br/>' + d.errors.map(esc).join('<br/>');
          } else {
            document.getElementById('formMsg').style.color = '#fca5a5';
            document.getElementById('formMsg').textContent = d.message || 'Publish failed.';
          }
          return;
        }
        errBox.style.display = 'none';
        document.getElementById('formMsg').style.color = '#34d399';
        document.getElementById('formMsg').textContent = 'Published v' + d.publishedVersion.versionNumber + ' live!';
        loadAll();
      });

      document.getElementById('btnResetForm').addEventListener('click', function () {
        document.getElementById('editPlanId').value = '';
        document.getElementById('formTitle').textContent = 'Create New Plan';
        document.getElementById('pSlug').disabled = false;
        document.getElementById('pPeriod').disabled = false;
        document.getElementById('pName').value = '';
        document.getElementById('pSlug').value = '';
        document.getElementById('pDesc').value = '';
        document.getElementById('pSendUnlimited').checked = false;
        document.getElementById('pRecvUnlimited').checked = false;
        document.getElementById('pSendLimit').value = 5000;
        document.getElementById('pRecvLimit').value = 5000;
        renderLivePreview();
      });

      document.getElementById('upiSettingsForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const msg = document.getElementById('upiSettingsMsg');
        const res = await api('/api/saas/admin/upi-settings', {
          method: 'PUT',
          body: JSON.stringify({
            upiId: document.getElementById('upiIdInput').value.trim(),
            payeeName: document.getElementById('upiPayeeInput').value.trim(),
            instructions: document.getElementById('upiNoteInput').value.trim()
          })
        });
        const d = await res.json().catch(function () { return {}; });
        if (!res.ok) { msg.style.color = '#fca5a5'; msg.textContent = d.message || 'Failed to save UPI settings.'; return; }
        msg.style.color = '#34d399';
        msg.textContent = 'UPI settings saved: ' + d.upiId;
      });

      document.getElementById('btnReloadOrders').addEventListener('click', loadAll);

      document.getElementById('ordersAdminBody').addEventListener('click', async function (ev) {
        var btn = ev.target.closest('button[data-ord-act]');
        if (!btn) return;
        var act = btn.getAttribute('data-ord-act');
        var id = btn.getAttribute('data-id');
        var msg = document.getElementById('ordersAdminMsg');
        if (act === 'reject' && !confirm('Reject this payment order?')) return;
        var res = await api('/api/saas/admin/orders/' + encodeURIComponent(id) + '/' + act, {
          method: 'POST',
          body: JSON.stringify({})
        });
        var d = await res.json().catch(function () { return {}; });
        if (!res.ok) { msg.style.color = '#fca5a5'; msg.textContent = d.message || 'Action failed.'; return; }
        msg.style.color = '#34d399';
        msg.textContent = act === 'approve' ? ('Approved & Activated: ' + d.orderRef) : ('Rejected: ' + d.orderRef);
        loadAll();
      });

      document.getElementById('authForm').addEventListener('submit', async function (ev) {
        ev.preventDefault();
        sessionStorage.setItem(KEY, document.getElementById('adminKeyInput').value.trim());
        const ok = await loadAll();
        if (!ok) document.getElementById('authErr').textContent = 'Invalid or non-admin API Key.';
      });

      document.getElementById('btnAdminLogout').addEventListener('click', function () {
        sessionStorage.removeItem(KEY);
        loadAll();
      });

      /* Festival Theme Manager Controller (CSP-safe) */
      ${getFestivalCornerArtJs()}
      var FEST_THEMES = ${JSON.stringify(FESTIVAL_THEMES.map((t) => ({ id: t.id, name: t.name, tag: t.tag, desc: t.desc, defaultBanner: t.defaultBanner })))};
      var themeState = { active_theme: 'default', effective_theme: 'default', theme_enabled: true, banner_message: '', scheduled_start: '', scheduled_end: '', schedule_state: 'always', updated_at: 0 };
      var selectedThemeId = 'default';
      var previewThemeId = 'default';
      var ftListMode = false;

      var tabBtnPlans = document.getElementById('tabBtnPlans');
      var tabBtnThemes = document.getElementById('tabBtnThemes');
      var plansTabPanel = document.getElementById('plansTabPanel');
      var themesTabPanel = document.getElementById('themesTabPanel');

      function switchAdminTab(which) {
        var isThemes = which === 'themes';
        tabBtnPlans.classList.toggle('is-active', !isThemes);
        tabBtnThemes.classList.toggle('is-active', isThemes);
        plansTabPanel.classList.toggle('is-hidden', isThemes);
        themesTabPanel.classList.toggle('is-hidden', !isThemes);
        if (isThemes) loadThemeSettings();
      }
      tabBtnPlans.addEventListener('click', function () { switchAdminTab('plans'); });
      tabBtnThemes.addEventListener('click', function () { switchAdminTab('themes'); });

      function showThemeToast(msg) {
        var t = document.getElementById('themeToast');
        t.textContent = msg || 'Festival theme published live';
        t.classList.remove('is-hidden');
        setTimeout(function () { t.classList.add('is-hidden'); }, 2600);
      }

      function formatStatusLabel(st) {
        if (st === 'paused') return 'Paused (Showing Default)';
        if (st === 'upcoming') return 'Scheduled (upcoming)';
        if (st === 'ended') return 'Scheduled (ended)';
        if (st === 'scheduled') return 'Scheduled Live';
        return 'Active Live';
      }

      function renderThemeStatus() {
        var meta = FEST_THEMES.find(function (x) { return x.id === themeState.active_theme; }) || FEST_THEMES[0];
        document.getElementById('ftLiveName').textContent = meta.name;
        var pill = document.getElementById('ftStatusPill');
        pill.textContent = formatStatusLabel(themeState.schedule_state);
        pill.className = 'badge' + (themeState.schedule_state === 'paused' || themeState.schedule_state === 'ended' ? ' badge-warn' : '');
        var ts = themeState.updated_at ? new Date(themeState.updated_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST' : '—';
        document.getElementById('ftLiveMeta').textContent = meta.tag + ' · Last published: ' + ts;
        document.getElementById('ftEnableToggle').checked = Boolean(themeState.theme_enabled);
        document.getElementById('ftBannerInput').value = themeState.banner_message || '';
        document.getElementById('ftStartInput').value = themeState.scheduled_start || '';
        document.getElementById('ftEndInput').value = themeState.scheduled_end || '';
      }

      function renderThemeCards() {
        var q = (document.getElementById('ftSearchInput').value || '').trim().toLowerCase();
        var gridEl = document.getElementById('ftThemesGrid');
        gridEl.classList.toggle('is-list', ftListMode);
        var filtered = FEST_THEMES.filter(function (t) {
          if (!q) return true;
          return t.name.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q);
        });
        gridEl.innerHTML = filtered.map(function (t) {
          var isLive = themeState.active_theme === t.id;
          var isSel = selectedThemeId === t.id;
          return '<div class="ft-card' + (isSel ? ' is-selected' : '') + '" data-swatch-theme="' + esc(t.id) + '">'
            + '<div class="ft-thumb"><div class="ft-thumb-art" aria-hidden="true">' + buildCornerSvg(t.id) + '</div>'
            + '<span class="ft-thumb-pill">' + esc(t.name) + '</span>'
            + '<div class="ft-dots"><span class="ft-dot ft-dot-1"></span><span class="ft-dot ft-dot-2"></span><span class="ft-dot ft-dot-3"></span></div>'
            + (isLive ? '<span class="badge ft-thumb-active">Active</span>' : '')
            + '</div>'
            + '<div class="ft-card-body">'
            + '<div class="ft-card-head"><h4 class="ft-card-name">' + esc(t.name) + '</h4><span class="ft-card-tag">' + esc(t.tag) + '</span></div>'
            + '<p class="ft-card-desc">' + esc(t.desc) + '</p>'
            + '</div>'
            + '<div class="ft-card-actions">'
            + '<button type="button" class="btn ' + (isSel ? 'btn-primary' : 'btn-outline') + '" data-ft-select="' + esc(t.id) + '">' + (isSel ? 'Selected ✓' : 'Select') + '</button>'
            + '<button type="button" class="btn btn-outline" data-ft-preview="' + esc(t.id) + '">Preview</button>'
            + '</div>'
            + '</div>';
        }).join('');
      }

      async function loadThemeSettings() {
        renderThemeStatus();
        renderThemeCards();
        try {
          var res = await api('/api/saas/admin/theme', { method: 'POST', body: JSON.stringify({ action: 'get' }) });
          if (!res.ok) {
            showThemeToast('Could not load saved theme from server');
            return;
          }
          themeState = await res.json();
          selectedThemeId = themeState.active_theme || 'default';
          renderThemeStatus();
          renderThemeCards();
        } catch (e) {
          showThemeToast('Network error loading theme settings');
        }
      }

      async function saveThemeSettings(overrideEnabled) {
        var payload = {
          action: 'save',
          active_theme: selectedThemeId,
          theme_enabled: overrideEnabled !== undefined ? overrideEnabled : document.getElementById('ftEnableToggle').checked,
          banner_message: document.getElementById('ftBannerInput').value.trim().slice(0, 140),
          scheduled_start: document.getElementById('ftStartInput').value || '',
          scheduled_end: document.getElementById('ftEndInput').value || ''
        };
        var res = await api('/api/saas/admin/theme', { method: 'POST', body: JSON.stringify(payload) });
        var d = await res.json().catch(function () { return {}; });
        if (!res.ok) { showThemeToast(d.message || 'Save failed'); return; }
        themeState = d;
        selectedThemeId = d.active_theme;
        renderThemeStatus();
        renderThemeCards();
        showThemeToast('Festival theme published live');
      }

      var dialogEl = document.getElementById('themePreviewDialog');
      function openThemePreview(themeId) {
        previewThemeId = themeId || selectedThemeId || 'default';
        var meta = FEST_THEMES.find(function (x) { return x.id === previewThemeId; }) || FEST_THEMES[0];
        document.getElementById('ftDialogTitle').textContent = 'Hero Preview — ' + meta.name;
        document.documentElement.setAttribute('data-theme', previewThemeId);
        var ovEl = document.getElementById('ftPreviewOverlay');
        if (ovEl) ovEl.innerHTML = buildCornerSvg(previewThemeId);
        var bEl = document.getElementById('ftPreviewBanner');
        var msg = document.getElementById('ftBannerInput').value.trim() || meta.defaultBanner || '';
        if (previewThemeId !== 'default' && msg) {
          bEl.textContent = msg;
          bEl.classList.remove('is-hidden');
        } else {
          bEl.textContent = '';
          bEl.classList.add('is-hidden');
        }
        if (typeof dialogEl.showModal === 'function') dialogEl.showModal();
      }

      dialogEl.addEventListener('close', function () {
        document.documentElement.removeAttribute('data-theme');
      });
      dialogEl.addEventListener('click', function (ev) {
        if (ev.target === dialogEl) dialogEl.close();
      });
      document.getElementById('ftDialogCloseBtn').addEventListener('click', function () { dialogEl.close(); });
      document.getElementById('ftDialogSelectBtn').addEventListener('click', function () {
        selectedThemeId = previewThemeId;
        renderThemeCards();
        dialogEl.close();
      });
      document.getElementById('ftDialogPublishBtn').addEventListener('click', async function () {
        selectedThemeId = previewThemeId;
        await saveThemeSettings();
        dialogEl.close();
      });

      document.getElementById('ftThemesGrid').addEventListener('click', function (ev) {
        var selBtn = ev.target.closest('button[data-ft-select]');
        if (selBtn) {
          selectedThemeId = selBtn.getAttribute('data-ft-select');
          renderThemeCards();
          return;
        }
        var prevBtn = ev.target.closest('button[data-ft-preview]');
        if (prevBtn) openThemePreview(prevBtn.getAttribute('data-ft-preview'));
      });

      document.getElementById('ftEnableToggle').addEventListener('change', function (ev) {
        saveThemeSettings(ev.target.checked);
      });
      document.getElementById('ftUseSampleBtn').addEventListener('click', function () {
        var meta = FEST_THEMES.find(function (x) { return x.id === selectedThemeId; }) || FEST_THEMES[0];
        document.getElementById('ftBannerInput').value = meta.defaultBanner || 'Special festive offers live on WhatsMsg.';
      });
      document.getElementById('ftPreviewSelectedBtn').addEventListener('click', function () { openThemePreview(selectedThemeId); });
      document.getElementById('ftPublishBtn').addEventListener('click', function () { saveThemeSettings(); });
      document.getElementById('ftSearchInput').addEventListener('input', renderThemeCards);
      document.getElementById('ftGridViewBtn').addEventListener('click', function () {
        ftListMode = false;
        this.classList.add('is-active');
        document.getElementById('ftListViewBtn').classList.remove('is-active');
        renderThemeCards();
      });
      document.getElementById('ftListViewBtn').addEventListener('click', function () {
        ftListMode = true;
        this.classList.add('is-active');
        document.getElementById('ftGridViewBtn').classList.remove('is-active');
        renderThemeCards();
      });

      loadAll();
    })();
  </script>
</body>
</html>`;
}
