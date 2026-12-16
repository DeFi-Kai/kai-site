(() => {
  const controls = document.getElementById('tracker-controls');
  const table = document.getElementById('tracker-table');
  if (!controls || !table) return;

  const search = document.getElementById('tracker-search');
  const agency = document.getElementById('tracker-agency');
  const status = document.getElementById('tracker-status');
  const action = document.getElementById('tracker-action');
  const count = document.getElementById('tracker-count');
  const rows = [...table.tBodies[0].rows];
  const originalOrder = new Map(rows.map((row, index) => [row, index]));
  const sortButtons = [...table.querySelectorAll('.tracker-sort')];
  let activeSort = '';
  let direction = 'asc';

  function filterRows() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    for (const row of rows) {
      const matches = row.dataset.search.toLocaleLowerCase().includes(query)
        && (!agency.value || row.dataset.agency === agency.value)
        && (!status.value || row.dataset.status === status.value)
        && (!action.value || row.dataset.recommendation === action.value);
      row.hidden = !matches;
      if (matches) visible++;
    }
    count.value = `${visible.toLocaleString()} of ${rows.length.toLocaleString()} opportunities`;
  }

  function sortRows(column) {
    direction = activeSort === column && direction === 'asc' ? 'desc' : 'asc';
    activeSort = column;
    const field = column === 'deadline' ? 'deadlineSort' : 'ceilingSort';

    rows.sort((left, right) => {
      const a = left.dataset[field];
      const b = right.dataset[field];
      if (!a || !b) return a ? -1 : b ? 1 : originalOrder.get(left) - originalOrder.get(right);
      const comparison = column === 'deadline' ? a.localeCompare(b) : Number(a) - Number(b);
      return comparison ? (direction === 'asc' ? comparison : -comparison) : originalOrder.get(left) - originalOrder.get(right);
    });

    const fragment = document.createDocumentFragment();
    for (const row of rows) fragment.appendChild(row);
    table.tBodies[0].appendChild(fragment);

    for (const button of sortButtons) {
      const selected = button.dataset.sort === column;
      button.parentElement.setAttribute('aria-sort', selected ? (direction === 'asc' ? 'ascending' : 'descending') : 'none');
      button.querySelector('.tracker-sort-indicator').textContent = selected ? (direction === 'asc' ? '↑' : '↓') : '↕';
      button.setAttribute('aria-label', `Sort ${button.dataset.sort === 'deadline' ? 'deadline' : 'award ceiling'} ${selected && direction === 'asc' ? 'descending' : 'ascending'}`);
    }
  }

  controls.hidden = false;
  search.addEventListener('input', filterRows);
  agency.addEventListener('change', filterRows);
  status.addEventListener('change', filterRows);
  action.addEventListener('change', filterRows);
  for (const button of sortButtons) {
    button.hidden = false;
    button.previousElementSibling.hidden = true;
    button.setAttribute('aria-label', `Sort ${button.dataset.sort === 'deadline' ? 'deadline' : 'award ceiling'} ascending`);
    button.addEventListener('click', () => sortRows(button.dataset.sort));
  }
  filterRows();
})();
