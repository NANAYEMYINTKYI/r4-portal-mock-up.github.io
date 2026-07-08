/* ============== DOCUMENT DISTRIBUTION PAGE ============== */
function pageDistribution(){
  return `
    <div class="page-head">
      <div><p class="eyebrow">Planner</p><h1>Document Distribution</h1></div>
      <p class="subtle">Track and send completed R4 documents to the Solution Team.</p>
    </div>
    ${taskTable(distributions, 'resolveDistribution')}
  `;
}

export function resolveDistribution(i){ 
  distributions[i].status = 'resolved'; 
  distributions[i].cause = 'Sent to Solution Team'; 
  render(); 
}
