/* ============== RPA PROCESS PAGE ============== */
function pageRPA(){
  if(activeExceptionId==='rpa-detail'){
    return pageRPADetail();
  }
  return `
    <div class="page-head">
      <div><p class="eyebrow">Automation</p><h1>Robot Process Automation</h1></div>
    </div>

    <div class="section-title">On Process</div>
    <div class="card">
      ${rpa_bu_process.filter(b=>b.status==='running').map(b=>`
        <div class="bu-row" style="padding-left:18px; padding-right:18px;">
          <div class="bu-name">${b.name}<span class="tag">Business Unit</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${b.progress}%;"></div></div>
          <button class="btn btn-sm" onclick="viewRPADetail('${b.name}')">View All</button>
        </div>
      `).join('')}
    </div>

    <div class="section-title">In Queue</div>
    <div class="card">
      ${rpa_bu_process.filter(b=>b.status==='queued').map(b=>`
        <div class="bu-row" style="padding-left:18px; padding-right:18px;">
          <div class="bu-name">${b.name}<span class="tag">Business Unit</span></div>
          <span class="status-tag queued">Queued</span>
        </div>
      `).join('') || `<div style="padding:20px 18px;" class="subtle">Nothing queued.</div>`}
    </div>

    <div class="section-title">Finished</div>
    <div class="card">
      ${rpa_bu_process.filter(b=>b.status==='finished').map(b=>`
        <div class="bu-row" style="padding-left:18px; padding-right:18px;">
          <div class="bu-name">${b.name}<span class="tag">Business Unit</span></div>
          <span class="status-tag finished">Finished</span>
          <button class="btn btn-sm" onclick="viewRPADetail('${b.name}')">View All</button>
        </div>
      `).join('') || `<div style="padding:20px 18px;" class="subtle">Nothing finished yet.</div>`}
    </div>
  `;
}

function pageRPADetail(){
  const bu = rpa_bu_process.find(b=>b.name===rpaDetailBU) || rpa_bu_process[0];
  const running = bu.status==='running';
  return `
    <button class="back-link" onclick="activeExceptionId=null; render();">← Back to RPA Process</button>
    <div class="run-header">
      <h1 style="font-size:20px; margin:0;">RPA Running Details</h1>
      <span class="run-status-badge">${running?'In Process':(bu.status==='finished'?'Finished':'Queued')}</span>
      <div style="flex:1;"></div>
      ${running ? `<button class="btn btn-danger" onclick="stopProcess()">Stop Process</button>` : ''}
    </div>
    <div class="run-meta">
      <div>Business Unit <b>${bu.name}</b></div>
      <div>Started At <b>03/07/2026 10:30</b></div>
    </div>

    <div class="grid-3" style="margin-bottom:24px;">
      <div class="card stat-card"><div class="label">Total Order</div><div class="value">240</div></div>
      <div class="card stat-card"><div class="label">In Progress</div><div class="value" style="color:var(--navy);">${Math.round(bu.progress/100*240)}</div></div>
      <div class="card stat-card"><div class="label">Fail Case</div><div class="value" style="color:var(--red);">1</div></div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-h">Current Activity</div>
        <div class="card-b">
          <div class="activity-item"><span class="k">Current Process</span><span class="v">${running?'Filling submission form':'Idle'}</span></div>
          <div class="activity-item"><span class="k">Route ID</span><span class="v mono">123456</span></div>
          <div class="activity-item"><span class="k">Business Unit</span><span class="v">${bu.name}</span></div>
          <div class="activity-item"><span class="k">Progress</span><span class="v">${bu.progress}%</span></div>
        </div>
      </div>
      <div class="card">
        <div class="card-h">Recent Fails</div>
        <div class="card-b">
          ${running ? `
            <div class="fail-item">
              <div class="t">Route 118820 — Portal timeout</div>
              <div>Step: Select Animal · 03/07/2026 11:42 · Session expired mid-submission.</div>
            </div>
          ` : `<div class="none-msg">None</div>`}
        </div>
      </div>
    </div>
  `;
}

function viewRPADetail(name){
  rpaDetailBU = name;
  activeExceptionId = 'rpa-detail';
  render();
  window.scrollTo({top:0, behavior:'smooth'});
}

function stopProcess(){
  const bu = rpa_bu_process.find(b=>b.name===rpaDetailBU);
  if(bu){ bu.status='queued'; }
  activeExceptionId = null;
  currentTab='rpa';
  render();
}
