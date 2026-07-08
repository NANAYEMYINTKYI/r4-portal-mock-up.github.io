/* ============== UPLOADS PAGE ============== */
function pageUploads(){
  if(uploadStep===4){
    return `
      <div class="upload-shell">
        <div class="stepper">
          ${stepperHTML(4)}
        </div>
        <div style="text-align:center; padding: 50px 20px;">
          <div class="modal .icon-circle" style="width:56px;height:56px;border-radius:50%;background:var(--sage-tint);color:#547063;display:flex;align-items:center;justify-content:center;font-size:26px;margin:0 auto 18px;">✓</div>
          <h2 style="margin:0 0 8px;">Ready to process</h2>
          <p class="subtle" style="max-width:380px; margin:0 auto 24px;">Both files are uploaded and validated with no open exceptions.</p>
          <button class="btn btn-primary" onclick="startProcessing()">Start Processing</button>
        </div>
      </div>
    `;
  }
  if(uploadStep===3){
    const totalRoute = 128, totalOrder = 128, match = 125, exCases = openExceptionsCount();
    const cleanCount = match - exCases;
    return `
      <div class="upload-shell" style="max-width:760px;">
        <div class="stepper">${stepperHTML(3)}</div>
        <div class="section-title" style="margin-top:0;">Uploaded Files</div>
        <div style="display:flex; gap:28px; margin-bottom:24px;">
          ${UPLOAD_STEPS.map(s => uploadFlowLabel(s.key)).join('')}
        </div>
        <div class="section-title">Validation Result</div>
        <div class="grid-3" style="grid-template-columns:repeat(4,1fr);">
          <div class="card stat-card"><div class="label">Total Route</div><div class="value">${totalRoute}</div></div>
          <div class="card stat-card"><div class="label">Total Order</div><div class="value">${totalOrder}</div></div>
          <div class="card stat-card"><div class="label">Matched</div><div class="value" style="color:#547063;">${match}</div></div>
          <div class="card stat-card"><div class="label">Exception Cases</div><div class="value" style="color:${exCases>0?'var(--amber-deep)':'#547063'};">${exCases}</div></div>
        </div>

        <div class="banner ${exCases>0?'blocked':'ok'}">
          <span>${exCases>0
            ? `${cleanCount} records are clean and ready. ${exCases} record${exCases>1?'s':''} will be held in the Exception Queue for Admin to fix — they won't stop the rest from processing.`
            : 'All records passed validation — you can start processing.'}</span>
          <div style="display:flex; gap:10px;">
            ${exCases>0 ? `<button class="btn" onclick="goTo('exceptions')">View Exceptions</button>` : ''}
            <button class="btn btn-primary" onclick="startProcessing()">Start Processing</button>
          </div>
        </div>
      </div>
    `;
  }

  const step = UPLOAD_STEPS.find(s => s.dot === uploadStep);
  const record = todaysFileUploads[step.key];
  const filled = Boolean(record);
  const precedingSteps = UPLOAD_STEPS.filter(s => s.dot < step.dot);
  return `
    <div class="upload-shell">
      <div class="stepper">${stepperHTML(uploadStep)}</div>
      <p class="eyebrow">R4 Processing Portal</p>
      ${precedingSteps.map(s => uploadFlowLabel(s.key)).join('')}
      <h1 style="font-size:22px; margin: 4px 0 20px;">${step.title}</h1>
      <div class="grid-2">
        <div class="drop-zone ${filled?'filled':''}" onclick="simulateUpload('${step.key}')">
          <div class="icon">${filled ? '✅' : '📄'}</div>
          <div style="font-weight:600;">${filled ? record.fileName : 'Click to select a file'}</div>
          <div class="hint">${filled ? 'Uploaded successfully' : 'XLSX or CSV up to 10MB'}</div>
        </div>
        <div>
          <div class="meta-row"><span class="k">File Uploaded</span><span class="v">${filled ? '01/07/2026' : '—'}</span></div>
          <div class="meta-row"><span class="k">Last Updated</span><span class="v">${filled ? '01/07/2026' : '—'}</span></div>
          <div class="meta-row"><span class="k">Business Unit Detected</span><span class="v">${filled ? (record.fileName == 'route_file.xlsx' ? 'McDonald, KFC, Co-load' : 'McDonald') : '—'}</span></div>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn" onclick="goTo('dashboard')">Cancel</button>
        <button class="btn btn-primary" ${filled?'':'disabled'} onclick="saveUploadStep()">Save & Continue</button>
      </div>
    </div>
  `;
}

function uploadFlowLabel(key){
  const record = todaysFileUploads[key];
  if(!record) return '';
  const tag = record.reused ? ' <span class="subtle">· already on file today</span>' : '';
  return `<div class="upload-flowlabel"><span class="status-dot"></span> ${record.fileName}${tag}</div>`;
}

function stepperHTML(step){
  const labels = ['Route File','Order File','Validation','Processing'];
  let html = '';
  for(let i=1;i<=4;i++){
    const state = i<step ? 'done' : (i===step ? 'active' : '');
    html += `<div class="step-dot ${state}" title="${labels[i-1]}"></div>`;
    if(i<4) html += `<div class="step-line ${i<step?'done':''}"></div>`;
  }
  return html;
}

function simulateUpload(key){
  todaysFileUploads[key] = { fileName: `${key}_file.xlsx`, uploadedAt: '01/07/2026', reused: false };
  render();
}

function saveUploadStep(){
  uploadStep = nextUploadDot(uploadStep);
  render();
}

function startProcessing(){
  openModal();
}