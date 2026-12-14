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
  <title>Super Admin Plan Builder — WhatsMsg</title>
  <style nonce="${n}">
    :root { --bg:#070d0c; --card:#0d1614; --inp:#121f1c; --border:rgba(255,255,255,0.09); --ink:#f1f7f5; --muted:#98aba5; --brand:#10b981; --warn:#f59e0b; --danger:#ef4444; }
    * { box-sizing:border-box; }
    html,body { margin:0; padding:0; background:var(--bg); color:var(--ink); font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif; overflow-x:hidden; }
    .wrap { max-width:1240px; margin:0 auto; padding:20px; }
    .topbar { border-bottom:1px solid var(--border); background:#09110f; padding:12px 20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; }
    .grid { display:grid; grid-template-columns:1.15fr 0.85fr; gap:20px; margin-top:18px; }
    .card { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:20px; min-width:0; }
    .row-2 { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
    label { display:block; font-size:0.8rem; color:var(--muted); margin-bottom:5px; font-weight:600; }
    input, select, textarea { width:100%; padding:9px 11px; border-radius:8px; border:1px solid var(--border); background:var(--inp); color:var(--ink); font-size:0.9rem; }
    .field { margin-bottom:12px; }
    .switches { display:grid; grid-template-columns:repeat(2,1fr); gap:8px; margin-top:8px; }
    .sw { display:flex; align-items:center; gap:8px; padding:8px 10px; background:var(--inp); border:1px solid var(--border); border-radius:8px; font-size:0.84rem; cursor:pointer; }
    .sw input { width:auto; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:9px 15px; border-radius:8px; font-weight:600; font-size:0.88rem; border:1px solid transparent; cursor:pointer; }
    .btn-primary { background:var(--brand); color:#03150f; }
    .btn-outline { background:transparent; border-color:var(--border); color:var(--ink); }
    .badge { display:inline-block; padding:3px 9px; border-radius:999px; font-size:0.74rem; font-weight:700; background:rgba(16,185,129,0.14); color:#6ee7b7; border:1px solid rgba(16,185,129,0.3); }
    .badge-warn { background:rgba(245,158,11,0.14); color:#fcd34d; border-color:rgba(245,158,11,0.3); }
    .err-box { background:rgba(239,68,68,0.12); border:1px solid rgba(239,68,68,0.35); color:#fca5a5; padding:10px 12px; border-radius:8px; font-size:0.84rem; margin-top:10px; }
    table { width:100%; border-collapse:collapse; font-size:0.85rem; }
    th, td { text-align:left; padding:9px 10px; border-bottom:1px solid var(--border); }
    @media (max-width: 960px) { .grid, .row-2, .switches { grid-template-columns:1fr; } }
  </style>
</head>
<body>
  <header class="topbar">
    <div style="display:flex;align-items:center;gap:10px;">
      <strong>WhatsMsg Super Admin</strong>
      <span class="badge">Plan Builder</span>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <a class="btn btn-outline" href="/">Public Landing</a>
      <a class="btn btn-outline" href="/login">Operator Dashboard</a>
      <button id="btnAdminLogout" class="btn btn-outline" type="button" style="display:none;">Lock / Logout</button>
    </div>
  </header>

  <main class="wrap">
    <div id="authCard" class="card" style="max-width:440px;margin:48px auto;display:none;">
      <h2 style="margin:0 0 8px;">Admin API Key Required</h2>
      <p style="margin:0 0 14px;color:var(--muted);font-size:0.88rem;">Enter your Super Admin API Key (role: admin) to create, preview, and publish SaaS plans.</p>
      <form id="authForm">
        <div class="field"><label for="adminKeyInput">Admin API Key (x-api-key)</label><input id="adminKeyInput" type="password" required /></div>
        <button class="btn btn-primary" style="width:100%;" type="submit">Unlock Plan Builder</button>
      </form>
      <div id="authErr" style="color:#fca5a5;font-size:0.85rem;margin-top:10px;"></div>
    </div>

    <div id="builderApp" style="display:none;">
      <div class="grid">
        <section class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <h2 id="formTitle" style="margin:0;font-size:1.2rem;">Create New Plan</h2>
            <button id="btnResetForm" class="btn btn-outline" type="button">+ New Plan</button>
          </div>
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
          <div class="row-2">
            <div class="field"><label for="pSendLimit">Monthly Send Limit / Device</label><input id="pSendLimit" type="number" min="0" value="5000" /></div>
            <div class="field"><label for="pRecvLimit">Monthly Receive Limit / Device</label><input id="pRecvLimit" type="number" min="0" value="5000" /></div>
          </div>
          <div class="row-2" style="margin-bottom:12px;">
            <label class="sw"><input id="pBulkOn" type="checkbox" /> Bulk Messaging ON</label>
            <label class="sw"><input id="pPublic" type="checkbox" checked /> Visible on Public Pricing</label>
          </div>

          <label>Customer Features (ON/OFF)</label>
          <div id="featureSwitches" class="switches"></div>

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
            <h3 style="margin:0 0 10px;">Live Pricing Card Preview</h3>
            <div id="previewCard" style="background:var(--inp);border:1px solid var(--border);border-radius:10px;padding:16px;"></div>
          </div>

          <div class="card">
            <h3 style="margin:0 0 10px;">All Plans &amp; Versions</h3>
            <div id="plansList" style="display:grid;gap:10px;"></div>
          </div>
        </aside>
      </div>

      <section class="card" style="margin-top:20px;overflow-x:auto;">
        <h3 style="margin:0 0 12px;">Customer Subscriptions &amp; Plan Versions</h3>
        <table>
          <thead><tr><th>Workspace</th><th>Customer</th><th>Plan</th><th>Version</th><th>Status</th><th>Expires</th></tr></thead>
          <tbody id="subsBody"><tr><td colspan="6" style="color:var(--muted);">Loading...</td></tr></tbody>
        </table>
      </section>
    </div>
  </main>

  <script nonce="${n}">
    (function () {
      const KEY = 'whatsmsg_admin_api_key';
      let catalog = { features: [], plugins: [] };
      const getKey = function () { return sessionStorage.getItem(KEY) || ''; };

      async function api(url, opts) {
        const headers = Object.assign({ 'Content-Type': 'application/json', 'x-api-key': getKey() }, (opts && opts.headers) || {});
        return fetch(url, Object.assign({}, opts, { headers }));
      }

      function esc(s) {
        return String(s == null ? '' : s).replace(/[&"'<>]/g, function (c) {
          return ({ '&': '&amp;', '"': '&quot;', "'": '&#39;', '<': '&lt;', '>': '&gt;' })[c];
        });
      }

      function readForm() {
        const features = {};
        document.querySelectorAll('[data-feat]').forEach(function (el) { features[el.getAttribute('data-feat')] = el.checked; });
        const plugins = {};
        document.querySelectorAll('[data-plug]').forEach(function (el) { plugins[el.getAttribute('data-plug')] = el.checked; });
        return {
          name: document.getElementById('pName').value,
          slug: document.getElementById('pSlug').value || undefined,
          billingPeriod: document.getElementById('pPeriod').value,
          priceInr: Number(document.getElementById('pPrice').value || 0),
          description: document.getElementById('pDesc').value,
          deviceLimit: Number(document.getElementById('pDevLimit').value || 1),
          bulkMaxRecipients: Number(document.getElementById('pBulkCap').value || 0),
          monthlySendLimitPerDevice: Number(document.getElementById('pSendLimit').value || 0),
          monthlyReceiveLimitPerDevice: Number(document.getElementById('pRecvLimit').value || 0),
          bulkMessagingEnabled: document.getElementById('pBulkOn').checked,
          isPublic: document.getElementById('pPublic').checked,
          features: features,
          plugins: plugins
        };
      }

      function renderLivePreview() {
        const f = readForm();
        const feats = Object.keys(f.features).filter(function (k) { return f.features[k]; });
        const plugs = Object.keys(f.plugins).filter(function (k) { return f.plugins[k]; });
        document.getElementById('previewCard').innerHTML =
          '<span class="badge">' + esc(f.billingPeriod.toUpperCase()) + (f.isPublic ? ' &middot; PUBLIC' : ' &middot; HIDDEN') + '</span>'
          + '<h4 style="margin:10px 0 4px;">' + esc(f.name || 'Untitled Plan') + '</h4>'
          + '<div style="font-size:1.6rem;font-weight:800;margin:6px 0;">&#8377;' + Number(f.priceInr || 0).toLocaleString('en-IN') + '</div>'
          + '<div style="font-size:0.84rem;color:var(--muted);display:grid;gap:4px;">'
          + '<div>Devices: ' + f.deviceLimit + '</div>'
          + '<div>Send/dev/mo: ' + f.monthlySendLimitPerDevice + ' | Receive/dev/mo: ' + f.monthlyReceiveLimitPerDevice + '</div>'
          + '<div>Bulk: ' + (f.bulkMessagingEnabled ? ('ON (cap ' + f.bulkMaxRecipients + ')') : 'OFF') + '</div>'
          + '<div>Features: ' + (feats.join(', ') || 'None') + '</div>'
          + '<div>Plugins: ' + (plugs.join(', ') || 'None') + '</div>'
          + '</div>';
      }

      function buildSwitches() {
        document.getElementById('featureSwitches').innerHTML = (catalog.features || []).map(function (k) {
          return '<label class="sw"><input type="checkbox" data-feat="' + esc(k) + '" /> ' + esc(k) + '</label>';
        }).join('');
        document.getElementById('pluginSwitches').innerHTML = (catalog.plugins || []).map(function (p) {
          return '<label class="sw"><input type="checkbox" data-plug="' + esc(p.id) + '" /> ' + esc(p.name) + '</label>';
        }).join('');
        document.querySelectorAll('#builderApp input, #builderApp select').forEach(function (el) {
          el.addEventListener('change', renderLivePreview);
          el.addEventListener('input', renderLivePreview);
        });
      }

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
        document.getElementById('pSendLimit').value = v.monthlySendLimitPerDevice || 0;
        document.getElementById('pRecvLimit').value = v.monthlyReceiveLimitPerDevice || 0;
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

        const [pRes, sRes] = await Promise.all([api('/api/saas/admin/plans'), api('/api/saas/admin/subscriptions')]);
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
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn btn-outline';
          btn.textContent = 'Edit';
          btn.addEventListener('click', function () { loadPlanIntoForm(it); });
          row.appendChild(btn);
          listEl.appendChild(row);
        });

        const sData = await sRes.json();
        const subs = sData.subscriptions || [];
        document.getElementById('subsBody').innerHTML = subs.length
          ? subs.map(function (s) {
              return '<tr><td>' + esc(s.workspace ? s.workspace.name : '-') + '</td><td>' + esc(s.customer ? s.customer.email : '-') + '</td><td>' + esc(s.plan ? s.plan.name : '-') + '</td><td>v' + esc(s.planVersion ? s.planVersion.versionNumber : '-') + '</td><td><span class="badge">' + esc(s.status) + '</span></td><td>' + (s.expiresAt ? new Date(s.expiresAt).toLocaleDateString() : '-') + '</td></tr>';
            }).join('')
          : '<tr><td colspan="6" style="color:var(--muted);">No customer subscriptions yet.</td></tr>';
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
        msg.style.color = '#6ee7b7';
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
        document.getElementById('formMsg').style.color = '#6ee7b7';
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
        renderLivePreview();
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

      loadAll();
    })();
  </script>
</body>
</html>`;
}
