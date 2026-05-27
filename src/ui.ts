export function getHtmlUi(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Webhook Inspector</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0a0a14;
      --bg-card: #12121f;
      --bg-hover: #1a1a2e;
      --bg-selected: #1e1e35;
      --border: #2a2a40;
      --text: #e0e0f0;
      --text-muted: #8888aa;
      --accent: #22d3ee;
      --accent-hover: #06b6d4;
      --green: #34d399;
      --yellow: #fbbf24;
      --red: #f87171;
      --purple: #a78bfa;
      --orange: #fb923c;
      --font-mono: 'SF Mono', 'Cascadia Code', 'Fira Code', 'JetBrains Mono', Consolas, monospace;
      --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --radius: 8px;
    }

    body {
      font-family: var(--font-sans);
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      overflow: hidden;
    }

    /* --- Header --- */
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 24px;
      border-bottom: 1px solid var(--border);
      background: var(--bg-card);
      flex-wrap: wrap;
      gap: 12px;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .logo {
      font-size: 20px;
      font-weight: 700;
      color: var(--accent);
      letter-spacing: -0.5px;
    }

    .logo span {
      color: var(--text);
      font-weight: 400;
    }

    .badge {
      background: var(--accent);
      color: var(--bg);
      font-size: 12px;
      font-weight: 700;
      padding: 2px 10px;
      border-radius: 100px;
      min-width: 28px;
      text-align: center;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--bg);
      color: var(--text);
      font-size: 13px;
      cursor: pointer;
      transition: all 0.15s ease;
      font-family: var(--font-sans);
    }

    .btn:hover { background: var(--bg-hover); border-color: var(--accent); }
    .btn-danger:hover { border-color: var(--red); color: var(--red); }
    .btn-accent { background: var(--accent); color: var(--bg); border-color: var(--accent); font-weight: 600; }
    .btn-accent:hover { background: var(--accent-hover); }

    /* --- Layout --- */
    .container {
      display: flex;
      height: calc(100vh - 65px);
    }

    /* --- Sidebar (request list) --- */
    .sidebar {
      width: 360px;
      min-width: 280px;
      border-right: 1px solid var(--border);
      overflow-y: auto;
      flex-shrink: 0;
    }

    .sidebar-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: var(--text-muted);
      gap: 12px;
      padding: 24px;
      text-align: center;
    }

    .sidebar-empty .icon { font-size: 48px; opacity: 0.3; }
    .sidebar-empty p { font-size: 14px; line-height: 1.6; }
    .sidebar-empty code {
      background: var(--bg-hover);
      padding: 4px 10px;
      border-radius: 4px;
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--accent);
    }

    .req-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 20px;
      border-bottom: 1px solid var(--border);
      cursor: pointer;
      transition: background 0.1s ease;
    }

    .req-item:hover { background: var(--bg-hover); }
    .req-item.active { background: var(--bg-selected); border-left: 3px solid var(--accent); }

    .method-badge {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 4px;
      min-width: 52px;
      text-align: center;
      flex-shrink: 0;
    }

    .method-POST { background: rgba(34, 211, 238, 0.15); color: var(--accent); }
    .method-PUT { background: rgba(251, 191, 36, 0.15); color: var(--yellow); }
    .method-PATCH { background: rgba(167, 139, 250, 0.15); color: var(--purple); }

    .req-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow: hidden;
    }

    .req-path {
      font-size: 13px;
      font-family: var(--font-mono);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .req-time {
      font-size: 11px;
      color: var(--text-muted);
    }

    .req-id {
      margin-left: auto;
      font-size: 11px;
      color: var(--text-muted);
      font-family: var(--font-mono);
      flex-shrink: 0;
    }

    /* --- Detail panel --- */
    .detail {
      flex: 1;
      overflow-y: auto;
      padding: 0;
    }

    .detail-empty {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: var(--text-muted);
      font-size: 14px;
    }

    .detail-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 24px;
      border-bottom: 1px solid var(--border);
      background: var(--bg-card);
      flex-wrap: wrap;
      gap: 12px;
    }

    .detail-header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .detail-header-left .method-badge { font-size: 13px; padding: 4px 12px; }

    .detail-timestamp {
      font-size: 13px;
      color: var(--text-muted);
    }

    .detail-actions {
      display: flex;
      gap: 8px;
    }

    .section {
      padding: 20px 24px;
      border-bottom: 1px solid var(--border);
    }

    .section-title {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-muted);
      margin-bottom: 12px;
    }

    /* --- Headers table --- */
    .headers-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
      font-family: var(--font-mono);
    }

    .headers-table tr { border-bottom: 1px solid var(--border); }
    .headers-table tr:last-child { border-bottom: none; }

    .headers-table td {
      padding: 6px 0;
      vertical-align: top;
    }

    .headers-table td:first-child {
      color: var(--accent);
      white-space: nowrap;
      padding-right: 20px;
      width: 1%;
    }

    .headers-table td:last-child {
      color: var(--text);
      word-break: break-all;
    }

    /* --- Body --- */
    .body-block {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px;
      overflow-x: auto;
      font-family: var(--font-mono);
      font-size: 13px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-word;
      max-height: 600px;
      overflow-y: auto;
    }

    /* JSON syntax highlighting */
    .json-key { color: var(--accent); }
    .json-string { color: var(--green); }
    .json-number { color: var(--orange); }
    .json-boolean { color: var(--purple); }
    .json-null { color: var(--red); }
    .json-brace { color: var(--text-muted); }

    /* --- Replay modal --- */
    .modal-overlay {
      display: none;
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      background: rgba(0, 0, 0, 0.7);
      z-index: 1000;
      align-items: center;
      justify-content: center;
    }

    .modal-overlay.show { display: flex; }

    .modal {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
      width: 480px;
      max-width: 90vw;
    }

    .modal h3 {
      font-size: 16px;
      margin-bottom: 16px;
      color: var(--accent);
    }

    .modal input {
      width: 100%;
      padding: 10px 14px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      color: var(--text);
      font-size: 14px;
      font-family: var(--font-mono);
      outline: none;
      margin-bottom: 16px;
    }

    .modal input:focus { border-color: var(--accent); }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }

    .replay-result {
      margin-top: 12px;
      padding: 12px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      font-family: var(--font-mono);
      font-size: 12px;
      max-height: 200px;
      overflow-y: auto;
      display: none;
    }

    .replay-result.show { display: block; }

    /* --- Toast --- */
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: var(--bg-card);
      border: 1px solid var(--accent);
      color: var(--text);
      padding: 12px 20px;
      border-radius: var(--radius);
      font-size: 13px;
      z-index: 2000;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.2s ease;
      pointer-events: none;
    }

    .toast.show {
      opacity: 1;
      transform: translateY(0);
    }

    /* --- Scrollbar --- */
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }

    /* --- Mobile --- */
    @media (max-width: 768px) {
      .container { flex-direction: column; height: auto; min-height: calc(100vh - 65px); }
      .sidebar {
        width: 100%;
        min-width: unset;
        max-height: 40vh;
        border-right: none;
        border-bottom: 1px solid var(--border);
      }
      .detail { min-height: 60vh; }
      .header { padding: 12px 16px; }
      .section { padding: 16px; }
      .detail-header { padding: 16px; }
    }
  </style>
</head>
<body>

  <div class="header">
    <div class="header-left">
      <div class="logo">Webhook <span>Inspector</span></div>
      <div class="badge" id="count">0</div>
    </div>
    <div class="header-right">
      <button class="btn" onclick="refreshRequests()" title="Refresh now">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
        Refresh
      </button>
      <button class="btn btn-danger" onclick="clearAll()" title="Clear all requests">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        Clear
      </button>
    </div>
  </div>

  <div class="container">
    <div class="sidebar" id="sidebar">
      <div class="sidebar-empty" id="empty-state">
        <div class="icon">&#128225;</div>
        <p>No requests yet.<br/>Send a webhook to:</p>
        <code>POST http://localhost:${PORT}/hook</code>
      </div>
    </div>
    <div class="detail" id="detail">
      <div class="detail-empty">Select a request to inspect</div>
    </div>
  </div>

  <!-- Replay modal -->
  <div class="modal-overlay" id="replay-modal">
    <div class="modal">
      <h3>Replay Request</h3>
      <label style="font-size: 13px; color: var(--text-muted); display: block; margin-bottom: 8px;">Target URL</label>
      <input type="url" id="replay-url" placeholder="https://example.com/webhook" />
      <div class="replay-result" id="replay-result"></div>
      <div class="modal-actions">
        <button class="btn" onclick="closeReplayModal()">Cancel</button>
        <button class="btn btn-accent" onclick="doReplay()">Send</button>
      </div>
    </div>
  </div>

  <!-- Toast -->
  <div class="toast" id="toast"></div>

  <script>
    let requests = [];
    let selectedId = null;
    let replayId = null;
    const PORT = window.location.port || location.port;

    // --- Fetch ---
    async function refreshRequests() {
      try {
        const res = await fetch('/api/requests');
        requests = await res.json();
        renderList();
        document.getElementById('count').textContent = requests.length;
        if (selectedId && !requests.find(r => r.id === selectedId)) {
          selectedId = null;
          renderDetail();
        }
        if (selectedId) renderDetail();
      } catch (e) {
        console.error('Failed to fetch:', e);
      }
    }

    async function clearAll() {
      if (!requests.length) return;
      await fetch('/api/requests', { method: 'DELETE' });
      requests = [];
      selectedId = null;
      document.getElementById('count').textContent = '0';
      renderList();
      renderDetail();
      showToast('All requests cleared');
    }

    // --- Render list ---
    function renderList() {
      const sidebar = document.getElementById('sidebar');
      const empty = document.getElementById('empty-state');

      if (!requests.length) {
        sidebar.innerHTML = '';
        sidebar.appendChild(empty);
        empty.style.display = 'flex';
        return;
      }

      empty.style.display = 'none';
      const items = requests.map(r => {
        const time = new Date(r.timestamp);
        const timeStr = time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const active = r.id === selectedId ? 'active' : '';
        return \`
          <div class="req-item \${active}" onclick="selectRequest('\${r.id}')">
            <div class="method-badge method-\${r.method}">\${r.method}</div>
            <div class="req-info">
              <div class="req-path">\${escapeHtml(r.path)}</div>
              <div class="req-time">\${timeStr}</div>
            </div>
            <div class="req-id">#\${r.id}</div>
          </div>
        \`;
      }).join('');

      sidebar.innerHTML = items;
    }

    function selectRequest(id) {
      selectedId = id;
      renderList();
      renderDetail();
    }

    // --- Render detail ---
    function renderDetail() {
      const detail = document.getElementById('detail');

      if (!selectedId) {
        detail.innerHTML = '<div class="detail-empty">Select a request to inspect</div>';
        return;
      }

      const r = requests.find(x => x.id === selectedId);
      if (!r) {
        detail.innerHTML = '<div class="detail-empty">Request not found</div>';
        return;
      }

      const time = new Date(r.timestamp);
      const timeStr = time.toLocaleString('en-GB', {
        year: 'numeric', month: 'short', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });

      const headersHtml = Object.entries(r.headers)
        .filter(([k]) => k !== 'host')
        .map(([k, v]) => \`<tr><td>\${escapeHtml(k)}</td><td>\${escapeHtml(String(v))}</td></tr>\`)
        .join('');

      let bodyHtml = '';
      if (r.body && typeof r.body === 'object' && Object.keys(r.body).length > 0) {
        bodyHtml = syntaxHighlight(JSON.stringify(r.body, null, 2));
      } else if (r.body && typeof r.body === 'string' && r.body.length > 0) {
        try {
          bodyHtml = syntaxHighlight(JSON.stringify(JSON.parse(r.body), null, 2));
        } catch {
          bodyHtml = escapeHtml(String(r.body));
        }
      } else {
        bodyHtml = '<span style="color: var(--text-muted)">(empty body)</span>';
      }

      detail.innerHTML = \`
        <div class="detail-header">
          <div class="detail-header-left">
            <div class="method-badge method-\${r.method}">\${r.method}</div>
            <span class="detail-timestamp">\${timeStr}</span>
            <span style="color: var(--text-muted); font-size: 13px;">\${escapeHtml(r.contentType || 'no content-type')}</span>
          </div>
          <div class="detail-actions">
            <button class="btn" onclick="copyBody('\${r.id}')" title="Copy body">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              Copy
            </button>
            <button class="btn" onclick="openReplayModal('\${r.id}')" title="Replay this request">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Replay
            </button>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Headers</div>
          <table class="headers-table">
            \${headersHtml}
          </table>
        </div>

        <div class="section">
          <div class="section-title">Body</div>
          <div class="body-block">\${bodyHtml}</div>
        </div>
      \`;
    }

    // --- Copy ---
    function copyBody(id) {
      const r = requests.find(x => x.id === id);
      if (!r) return;
      let text = '';
      if (r.body && typeof r.body === 'object') {
        text = JSON.stringify(r.body, null, 2);
      } else {
        text = String(r.body || '');
      }
      navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard'));
    }

    // --- Replay ---
    function openReplayModal(id) {
      replayId = id;
      document.getElementById('replay-url').value = '';
      document.getElementById('replay-result').classList.remove('show');
      document.getElementById('replay-result').textContent = '';
      document.getElementById('replay-modal').classList.add('show');
      document.getElementById('replay-url').focus();
    }

    function closeReplayModal() {
      document.getElementById('replay-modal').classList.remove('show');
      replayId = null;
    }

    async function doReplay() {
      const url = document.getElementById('replay-url').value.trim();
      if (!url) return;
      const resultEl = document.getElementById('replay-result');
      resultEl.textContent = 'Sending...';
      resultEl.classList.add('show');

      try {
        const res = await fetch(\`/api/replay/\${replayId}\`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetUrl: url })
        });
        const data = await res.json();
        if (data.ok) {
          resultEl.innerHTML = \`<span style="color: var(--green)">\\u2713 \${data.status} \${data.statusText}</span>\\n\\n\${escapeHtml(data.body || '(empty response)')}\`;
        } else {
          resultEl.innerHTML = \`<span style="color: var(--red)">\\u2717 \${escapeHtml(data.error)}</span>\`;
        }
      } catch (e) {
        resultEl.innerHTML = \`<span style="color: var(--red)">\\u2717 \${escapeHtml(e.message)}</span>\`;
      }
    }

    // Close modal on overlay click
    document.getElementById('replay-modal').addEventListener('click', function(e) {
      if (e.target === this) closeReplayModal();
    });

    // --- Helpers ---
    function escapeHtml(str) {
      const div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }

    function syntaxHighlight(json) {
      return json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"(\\\\[^]|[^\\\\"])*"\\s*:/g, '<span class="json-key">$&</span>')
        .replace(/"(\\\\[^]|[^\\\\"])*"/g, '<span class="json-string">$&</span>')
        .replace(/\\b(-?\\d+\\.?\\d*([eE][+-]?\\d+)?)\\b/g, '<span class="json-number">$1</span>')
        .replace(/\\b(true|false)\\b/g, '<span class="json-boolean">$1</span>')
        .replace(/\\bnull\\b/g, '<span class="json-null">null</span>');
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2000);
    }

    // --- Auto-refresh ---
    refreshRequests();
    setInterval(refreshRequests, 2000);
  </script>
</body>
</html>`;
}
