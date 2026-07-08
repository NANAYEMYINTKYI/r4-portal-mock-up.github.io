/* ============== EXCEPTIONS PAGE ============== */
function pageExceptions(){
  if(activeExceptionId){
    return pageExceptionDetail();
  }
  const isAdmin = role === 'Admin';
  const open = exceptions.filter(e=>e.status==='open');
  return `
    <div class="page-head">
      <div><p class="eyebrow">${isAdmin ? 'Admin' : 'Planner'}</p><h1>Exception Queue <span class="badge-count">${open.length}</span></h1></div>
      <p class="subtle">${isAdmin
        ? 'Fix and release each open exception — these records were skipped during the last run.'
        : 'Records skipped during processing. Only Admin can correct and release them.'}</p>
    </div>

    <div class="filters">
      <select><option>All issue types</option><option>Missing Route</option><option>Missing Driver</option><option>Invalid Checkpoint</option></select>
      <input type="text" placeholder="Search by Route ID">
      <select><option>Status</option><option>Open</option><option>Resolved</option></select>
    </div>

    <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Route ID</th><th>Business Unit</th><th>Arrival</th><th>Priority</th><th>Cause</th><th></th></tr></thead>
        <tbody>
          ${exceptions.length===0 ? `<tr class="empty-row"><td colspan="7">No exceptions to show.</td></tr>` :
            exceptions.map(e=>`
            <tr>
              <td class="mono">${e.date}</td>
              <td class="mono">${e.routeId}</td>
              <td>${e.bu}</td>
              <td class="mono">${e.arrival}</td>
              <td>${priorityPill(e.priority)}</td>
              <td>${e.cause} ${e.status==='resolved'?'<span class="pill pill-resolved" style="margin-left:8px;">Resolved</span>':''}</td>
              <td><button class="btn btn-sm" onclick="openException(${e.id})">${isAdmin ? (e.status==='resolved'?'View':'Open') : 'View'}</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>

    ${isAdmin ? `
      <div class="banner ${open.length>0?'blocked':'ok'}">
        <span>${open.length>0 ? `${open.length} exception${open.length>1?'s':''} still open — resolve them to release these records back into automation.` : 'All exceptions have been resolved — these records are ready to be released.'}</span>
        <button class="btn btn-primary" ${open.length>0?'disabled':''} onclick="releaseExceptions()">Release for Processing</button>
      </div>
    ` : `
      <div class="banner blocked">
        <span>These records aren't holding up the rest of the batch — everything else already went through. An Admin needs to fix and release these.</span>
      </div>
    `}
  `;
}

function pageExceptionDetail(){
  const ex = exceptions.find(e=>e.id===activeExceptionId);
  if(!ex) return pageExceptions();
  const isRoute = ex.type==='route';
  const isAdmin = role === 'Admin';
  const readOnly = !isAdmin;
  const dis = readOnly ? 'disabled' : '';
  return `
    <button class="back-link" onclick="activeExceptionId=null; render();">← Back to Exception Queue</button>
    <h1 style="font-size:20px; margin: 0 0 4px;">Exception Details</h1>
    <p class="subtle">${readOnly
      ? 'View only — Admin needs to correct and release this record.'
      : (ex.status==='resolved' ? 'This exception has already been resolved.' : 'Correct the record below, then save to clear this exception.')}</p>

    <div class="detail-meta">
      <div><div class="k">Route ID</div><div class="v mono">${ex.routeId}</div></div>
      <div><div class="k">Issue Type</div><div class="v">${ex.cause}</div></div>
      <div><div class="k">Business Unit</div><div class="v">${ex.bu}</div></div>
    </div>

    <div class="section-title">${isRoute ? 'Route Information' : 'Driver Information'}</div>
    <div class="field-group">
      ${isRoute ? `
        <div class="field"><label>Route</label><input type="text" ${dis} placeholder="e.g. R-104" value="${ex.status==='resolved'?'R-104':''}"></div>
        <div class="field"><label>Animal Control Checkpoint</label><input type="text" ${dis} placeholder="e.g. ThaiFood-22" value="${ex.status==='resolved'?'ThaiFood-22':''}"></div>
        <div class="field"><label>Final Drop</label><input type="text" ${dis} placeholder="e.g. Bangna DC" value="${ex.status==='resolved'?'Bangna DC':''}"></div>
      ` : `
        <div class="field"><label>Driver ID</label><input type="text" ${dis} placeholder="e.g. DRV-0234" value="${ex.status==='resolved'?'DRV-0234':''}"></div>
        <div class="field"><label>Driver Prefix</label><input type="text" ${dis} placeholder="e.g. Mr." value="${ex.status==='resolved'?'Mr.':''}"></div>
        <div class="field"><label>Driver First Name</label><input type="text" ${dis} placeholder="e.g. Somchai" value="${ex.status==='resolved'?'Somchai':''}"></div>
        <div class="field"><label>Driver Last Name</label><input type="text" ${dis} placeholder="e.g. Srisuk" value="${ex.status==='resolved'?'Srisuk':''}"></div>
        <div class="field"><label>Telephone</label><input type="text" ${dis} placeholder="e.g. 081-234-5678" value="${ex.status==='resolved'?'081-234-5678':''}"></div>
      `}
    </div>

    <div class="form-actions">
      <button class="btn" onclick="activeExceptionId=null; render();">${readOnly ? 'Back' : 'Cancel'}</button>
      ${readOnly ? '' : `<button class="btn btn-primary" onclick="resolveException(${ex.id})">${ex.status==='resolved' ? 'Save' : 'Save / Next'}</button>`}
    </div>
  `;
}

function openException(id){
  activeExceptionId = id;
  render();
  window.scrollTo({top:0, behavior:'smooth'});
}

function releaseExceptions(){
  openModal(true);
}

function resolveException(id){
  const ex = exceptions.find(e=>e.id===id);
  if(ex) ex.status = 'resolved';
  const nextOpen = exceptions.find(e=>e.status==='open');
  activeExceptionId = nextOpen ? nextOpen.id : null;
  render();
}
