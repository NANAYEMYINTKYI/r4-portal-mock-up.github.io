/* ============== MANUAL TASKS PAGE ============== */
export function pageManual(){
  return `
    <div class="page-head">
      <div><p class="eyebrow">Planner</p><h1>Manual Tasks</h1></div>
      <p class="subtle">Requests that submitted successfully but need a manual PDF download.</p>
    </div>
    ${taskTable(manualTasks, 'resolveManualTask')}
  `;
}

export function resolveManualTask(i){ 
  manualTasks[i].status = 'resolved'; 
  manualTasks[i].cause = 'PDF uploaded'; 
  render(); 
}
