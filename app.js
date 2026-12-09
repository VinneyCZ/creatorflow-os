(function () {
  var TAB_VIEWS = {
    dashboard: {
      html:
        '<div class="mini-kpis">' +
          '<div class="mini-kpi"><div class="mini-kpi-h" style="background:#059669">YTD REVENUE</div><div class="mini-kpi-v">$8,225</div></div>' +
          '<div class="mini-kpi"><div class="mini-kpi-h" style="background:#0D9488">PAID SPONSORS</div><div class="mini-kpi-v">$3,700</div></div>' +
          '<div class="mini-kpi"><div class="mini-kpi-h" style="background:#E11D48">OVERDUE SPONSOR $</div><div class="mini-kpi-v">$2,400</div></div>' +
          '<div class="mini-kpi"><div class="mini-kpi-h" style="background:#7C3AED">EST. TAX RESERVE</div><div class="mini-kpi-v">$1,617</div></div>' +
        '</div>' +
        '<table class="preview-table">' +
          '<thead><tr><th>Operational Alert</th><th>Live Status</th><th>Action</th></tr></thead>' +
          '<tbody>' +
            '<tr><td>Overdue Sponsor Invoices</td><td class="auto"><span class="pill pill-red">2 Overdue ($2,400)</span></td><td>1-Click Draft Polite Gmail Reminders</td></tr>' +
            '<tr><td>Usage Rights / Exclusivity Expiring &le;30d</td><td class="auto"><span class="pill pill-amber">1 Deal Expiring</span></td><td>Pitch 60-day paid usage renewal</td></tr>' +
            '<tr><td>Videos With Action Due / Late</td><td class="auto"><span class="pill pill-blue">1 Video Due</span></td><td>Check Video Pipeline Next Action</td></tr>' +
            '<tr><td>Revenue Streams Tracked</td><td class="auto">AdSense + Paid Sponsors + Affiliates + Products</td><td>Zero sponsor double-counting</td></tr>' +
          '</tbody>' +
        '</table>'
    },
    pipeline: {
      html:
        '<table class="preview-table">' +
          '<thead><tr><th>ID</th><th>Working Title</th><th>Stage</th><th>Next Action</th><th>Sponsor (Auto)</th><th>Drive + Script Kit</th></tr></thead>' +
          '<tbody>' +
            '<tr><td><strong>VID-004</strong></td><td>I Tested 5 Standing Desks for 60 Days</td><td><span class="pill pill-green">Published</span></td><td>Verify sponsor UTM clicks</td><td class="auto">NordicDesk Co.</td><td><span class="pill pill-blue">Folder + Doc Linked</span></td></tr>' +
            '<tr><td><strong>VID-006</strong></td><td>Color Grading Shortcuts That Saved Me 6 Hrs/Wk</td><td><span class="pill pill-amber">Sponsor Review</span></td><td>Send rough cut for sign-off</td><td class="auto">FrameFlow Color</td><td><span class="pill pill-blue">Folder + Doc Linked</span></td></tr>' +
            '<tr><td><strong>VID-007</strong></td><td>2026 Solo Creator Income &amp; Gear Breakdown</td><td><span class="pill pill-blue">Editing</span></td><td>Finish B-roll pacing &amp; mix</td><td class="auto">—</td><td>1-Click Kit Ready</td></tr>' +
          '</tbody>' +
        '</table>' +
        '<p style="margin-top:12px;font-size:12.5px;color:#64748B;">Clicking <strong>Create Video Production Kit</strong> automatically builds <code>01_Raw_Footage</code>, <code>02_Thumbnails</code>, <code>03_Audio_and_Exports</code> in Google Drive + a pre-structured Google Doc script with your Sponsor Brief cues.</p>'
    },
    sponsors: {
      html:
        '<table class="preview-table">' +
          '<thead><tr><th>Deal</th><th>Brand</th><th>Deliverable</th><th>Baseline Rate (Auto)</th><th>Total Value</th><th>Rights Alert</th><th>Payment</th></tr></thead>' +
          '<tbody>' +
            '<tr><td><strong>SP-002</strong></td><td>KeyForge Mechanical</td><td>Dedicated Video</td><td class="auto">$1,388</td><td class="auto">$2,000</td><td class="auto"><span class="pill pill-blue">Expired</span></td><td><span class="pill pill-green">Paid</span></td></tr>' +
            '<tr><td><strong>SP-004</strong></td><td>NordicDesk Co.</td><td>Multi-Video Bundle</td><td class="auto">$1,110</td><td class="auto">$1,650</td><td class="auto"><span class="pill pill-amber">Expiring &le;30d</span></td><td><span class="pill pill-red">Overdue</span></td></tr>' +
            '<tr><td><strong>SP-006</strong></td><td>FrameFlow Color</td><td>60s Integration</td><td class="auto">$555</td><td class="auto">$750</td><td class="auto"><span class="pill pill-blue">Active</span></td><td><span class="pill pill-blue">Invoiced</span></td></tr>' +
            '<tr><td><strong>SP-007</strong></td><td>SwiftSync VPN</td><td>90s Integration</td><td class="auto">$694</td><td class="auto">$1,025</td><td class="auto">None</td><td>Not Invoiced</td></tr>' +
          '</tbody>' +
        '</table>' +
        '<p style="margin-top:12px;font-size:12.5px;color:#64748B;">Gray columns are protected with friendly edit warnings so you never break formulas accidentally.</p>'
    },
    money: {
      html:
        '<table class="preview-table">' +
          '<thead><tr><th>Entry</th><th>Date</th><th>Type</th><th>Stream / Category</th><th>Description</th><th>Amount</th><th>Deductible (Auto)</th></tr></thead>' +
          '<tbody>' +
            '<tr><td><strong>FIN-004</strong></td><td>2026-04-21</td><td><span class="pill pill-green">Income</span></td><td>YouTube AdSense</td><td>April channel AdSense payout</td><td>$618.40</td><td class="auto">$0.00</td></tr>' +
            '<tr><td><strong>FIN-005</strong></td><td>2026-06-10</td><td><span class="pill pill-green">Income</span></td><td>Digital Product</td><td>LUTs &amp; Editing Presets Pack sales</td><td>$780.00</td><td class="auto">$0.00</td></tr>' +
            '<tr><td><strong>FIN-011</strong></td><td>2026-02-19</td><td><span class="pill pill-red">Expense</span></td><td>Gear &amp; Equipment</td><td>Key light softbox &amp; C-stand</td><td>$365.00</td><td class="auto">$365.00</td></tr>' +
            '<tr><td><strong>FIN-012</strong></td><td>2026-04-28</td><td><span class="pill pill-red">Expense</span></td><td>Freelance Editor / Design</td><td>6 custom thumbnail designs</td><td>$300.00</td><td class="auto">$300.00</td></tr>' +
          '</tbody>' +
        '</table>' +
        '<p style="margin-top:12px;font-size:12.5px;color:#64748B;">Paid Sponsorships sync automatically onto your Dashboard from <strong>Sponsor Deals</strong> — no double-entry required.</p>'
    },
    invoice: {
      html:
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">' +
          '<div style="border:1px solid #E2E8F0;border-radius:8px;padding:14px;background:#F8FAFC;">' +
            '<div style="font-size:11px;font-weight:700;color:#0D9488;margin-bottom:8px;">CHANNEL DEFAULTS (EDIT ONCE)</div>' +
            '<div style="font-size:12.5px;line-height:1.8;color:#334155;">' +
              'Avg. Long-Form Views: <strong>18,500</strong><br>' +
              'Target Sponsor CPM: <strong>$30.00</strong><br>' +
              'Tax Reserve Rate: <strong>25.0%</strong><br>' +
              'Default Terms: <strong>Net 30</strong><br>' +
              'Gmail Mode: <span class="pill pill-green">Draft Only (Locked)</span>' +
            '</div>' +
          '</div>' +
          '<div style="border:1px solid #CBD5E1;border-radius:8px;overflow:hidden;">' +
            '<div style="background:#0F172A;color:#FFF;padding:10px 14px;display:flex;justify-content:space-between;font-weight:700;font-size:13px;"><span>PixelCraft Studio</span><span>INVOICE CF-2026-004</span></div>' +
            '<div style="padding:12px 14px;font-size:12px;color:#334155;line-height:1.7;">' +
              'Bill To: <strong>NordicDesk Co.</strong><br>' +
              '• Multi-Video Bundle — $1,200.00<br>' +
              '• Commercial Usage Rights (thru Dec 28) — $300.00<br>' +
              '• Category Exclusivity Window — $150.00<br>' +
              '<div style="margin-top:8px;padding-top:8px;border-top:1px solid #E2E8F0;font-size:14px;font-weight:800;color:#0D9488;">TOTAL DUE: $1,650.00</div>' +
            '</div>' +
          '</div>' +
        '</div>'
    }
  };

  function renderTab(tabKey) {
    var body = document.getElementById('previewBody');
    if (body && TAB_VIEWS[tabKey]) {
      body.innerHTML = TAB_VIEWS[tabKey].html;
    }
    var buttons = document.querySelectorAll('.tab-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle('active', buttons[i].getAttribute('data-tab') === tabKey);
    }
  }

  function updateCalculator() {
    var views = Math.max(0, Number(document.getElementById('calcViews').value || 0));
    var cpm = Math.max(0, Number(document.getElementById('calcCpm').value || 0));
    var mult = Number(document.getElementById('calcDeliverable').value || 1);
    var usagePct = Number(document.getElementById('calcUsage').value || 0);
    var exclPct = Number(document.getElementById('calcExcl').value || 0);

    var base = Math.round((views / 1000) * cpm * mult);
    var usage = Math.round(base * usagePct);
    var excl = Math.round(base * exclPct);
    var total = base + usage + excl;

    var fmt = function (n) { return '$' + n.toLocaleString('en-US'); };
    document.getElementById('outBase').textContent = fmt(base);
    document.getElementById('outUsage').textContent = fmt(usage);
    document.getElementById('outExcl').textContent = fmt(excl);
    document.getElementById('outTotal').textContent = fmt(total);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.tab-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        renderTab(this.getAttribute('data-tab'));
      });
    }
    renderTab('dashboard');

    var ids = ['calcViews', 'calcCpm', 'calcDeliverable', 'calcUsage', 'calcExcl'];
    for (var j = 0; j < ids.length; j++) {
      var el = document.getElementById(ids[j]);
      if (el) {
        el.addEventListener('input', updateCalculator);
        el.addEventListener('change', updateCalculator);
      }
    }
    updateCalculator();
  });
})();
