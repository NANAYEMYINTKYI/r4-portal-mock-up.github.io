function pageDashboard(){
  const total = 862, success = 94, exRate = 6;
  return `
    <div class="page-head">
      <div><p class="eyebrow">Overview</p><h1>Dashboard</h1></div>
      <p class="subtle">Today · 01/07/2026</p>
    </div>

    <div class="section-title" style="display:flex;align-items:center;justify-content:space-between;">
      <span>Files Processed Today <span class="badge-count" style="background:var(--amber-deep);">${recentUploads.length}</span></span>
      <button class="btn btn-sm" onclick="goTo('uploads')">View All</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>File name</th><th>Status</th></tr></thead>
        <tbody>
          ${recentUploads.map(r=>`
            <tr>
              <td class="mono">24/06/26</td>
              <td>${r.file}</td>
              <td><span class="pill ${r.status==='Completed'?'pill-completed':'pill-validation'}">${r.status}</span></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>

    <div class="section-title" style="display:flex;align-items:center;justify-content:space-between;">
      <span>Exception Queue <span class="badge-count">${openExceptionsCount()}</span></span>
      <button class="btn btn-sm" onclick="goTo('exceptions')">View All</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Route ID</th><th>Business Unit</th><th>Arrival</th><th>Priority</th><th>Cause</th><th></th></tr></thead>
        <tbody>
          ${exceptions.slice(0,3).map(e=>`
            <tr>
              <td class="mono">${e.date}</td>
              <td class="mono">${e.routeId}</td>
              <td>${e.bu}</td>
              <td class="mono">${e.arrival}</td>
              <td>${priorityPill(e.priority)}</td>
              <td>${e.cause}</td>
              <td><button class="btn btn-sm" onclick="goTo('exceptions')">Open</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="section-title">Robot Process Automation</div>

    <div class="section-title">On Process</div>
    <div class="card">
      ${rpa_bu_process.filter(b=>b.status==='running').map(b=>`
        <div class="bu-row" style="padding-left:18px; padding-right:18px;">
          <div class="bu-name">${b.name}<span class="tag">Business Unit</span></div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${b.progress}%;"></div>
          </div>
          <button class="btn btn-sm" onclick="viewRPADetail('${b.name}')">View All</button>
        </div>
      `).join('')}
    </div>

    <div class="section-title">Key Metrics</div>
    <div class="grid-3">
      <div class="card stat-card"><div class="label">Total Records Processed</div><div class="value">${total}</div><div class="sub">Last 24 hours</div></div>
      <div class="card stat-card"><div class="label">Success Rate</div><div class="value" style="color:#547063;">${success}%</div><div class="sub">Across all business units</div></div>
      <div class="card stat-card"><div class="label">Exception Rate</div><div class="value" style="color:var(--amber-deep);">${exRate}%</div><div class="sub">${openExceptionsCount()} open exceptions</div></div>
    </div>
    <div class="section-title">Business Unit Overview</div>
    <div class="grid-2">
      ${rpa_bu_process.map(b=>`
        <div class="card" style="padding:18px 20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <div style="font-weight:700;font-size:15px;">${b.name}</div>
            <span class="status-tag ${b.status}">${b.status==='running'?'Running':b.status==='finished'?'Finished':'Queued'}</span>
          </div>
          <div class="meta-row" style="padding:0; border-bottom:none; margin-top:6px;">
            <span class="k">Cost</span>
            <span class="v">${b.progress * 10}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}