/* The visible Hugo-rendered chart and D3 enhancement both use the source CSV. */
(function () {
  const root = document.getElementById('sippra-chart');
  const detail = document.getElementById('chart-detail');
  if (!root || !detail) return;

  const instruction = detail.textContent;
  const format = amount => `$${Number(amount).toLocaleString('en-US')}`;
  const show = (name, amount, count, projects) => {
    const title = document.createElement('strong');
    title.textContent = `${name} · ${format(amount)}`;
    detail.replaceChildren(title, document.createTextNode(` · ${count} ${count === 1 ? 'project' : 'projects'}: ${projects}`));
  };
  const clear = () => { detail.textContent = instruction; };

  // The server-rendered chart remains legible and inspectable without D3.
  root.querySelectorAll('.fallback-row').forEach(row => {
    const reveal = () => show(row.dataset.evaluator, Number(row.dataset.amount.replaceAll(',', '')),
      Number(row.dataset.count), row.dataset.projects);
    row.addEventListener('mouseenter', reveal);
    row.addEventListener('focus', reveal);
    row.addEventListener('mouseleave', clear);
    row.addEventListener('blur', clear);
  });
  if (!window.d3) return;

  (async () => {
    try {
      const records = await d3.csv(root.dataset.url, row => ({
        evaluator: row.evaluator,
        project_name: row.project_name,
        funding_round: row.funding_round,
        evaluation_budget: Number(row.evaluation_budget)
      }));
      const grouped = Array.from(d3.group(records, row => row.evaluator), ([evaluator, projects]) => ({
        evaluator,
        projects,
        total: d3.sum(projects, row => row.evaluation_budget)
      })).sort((a, b) => d3.descending(a.total, b.total));
      if (!grouped.length || grouped.some(row => !Number.isFinite(row.total))) return;

      const width = 700, height = 372;
      const margin = { top: 12, right: 100, bottom: 37, left: 225 };
      const labels = new Map([
        ['NORC and John Jay College (joint team)', 'NORC + John Jay (joint)'],
        ['Idaho Policy Institute — Boise State University', 'Idaho Policy Institute'],
        ['Tech Impact — Data Innovation Lab', 'Tech Impact']
      ]);
      const x = d3.scaleLinear().domain([0, d3.max(grouped, row => row.total) * 1.1])
        .range([margin.left, width - margin.right]);
      const y = d3.scaleBand().domain(grouped.map(row => row.evaluator))
        .range([margin.top, height - margin.bottom]).padding(.38);

      // Construct the full SVG offscreen; replace the fallback only after it is ready.
      const svg = d3.create('svg').attr('viewBox', `0 0 ${width} ${height}`)
        .attr('role', 'img')
        .attr('aria-label', grouped.map(row => `${row.evaluator}: ${format(row.total)}`).join('; '));
      svg.append('g').attr('class', 'grid').attr('transform', `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(x).tickValues([0, 1e6, 2e6, 3e6])
          .tickSize(-(height - margin.top - margin.bottom)).tickFormat(''));
      svg.append('g').attr('class', 'axis').attr('transform', `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(x).tickValues([0, 1e6, 2e6, 3e6])
          .tickFormat(value => `$${value / 1e6}m`).tickSize(4));
      svg.selectAll('.bar-label').data(grouped).join('text').attr('class', 'bar-label')
        .attr('x', margin.left - 10).attr('y', row => y(row.evaluator) + y.bandwidth() / 2 + 4)
        .attr('text-anchor', 'end').text(row => labels.get(row.evaluator) || row.evaluator);
      svg.selectAll('.budget-bar').data(grouped).join('rect').attr('class', 'budget-bar')
        .attr('x', x(0)).attr('y', row => y(row.evaluator))
        .attr('width', row => x(row.total) - x(0)).attr('height', y.bandwidth())
        .attr('fill', row => row.evaluator === 'WestEd' ? '#184f52' : '#acaba3')
        .attr('tabindex', 0)
        .attr('aria-label', row => `${row.evaluator}: ${format(row.total)} across ${row.projects.length} ${row.projects.length === 1 ? 'project' : 'projects'}`)
        .on('mouseenter focus', (event, row) => show(row.evaluator, row.total, row.projects.length,
          row.projects.map(project => `${project.project_name} (${project.funding_round})`).join('; ')))
        .on('mouseleave blur', clear);
      svg.selectAll('.bar-value').data(grouped).join('text').attr('class', 'bar-value')
        .attr('x', row => x(row.total) + 6).attr('y', row => y(row.evaluator) + y.bandwidth() / 2 + 4)
        .text(row => format(row.total));
      root.replaceChildren(svg.node());
    } catch (error) {
      // Preserve the complete server-rendered chart when the enhancement fails.
    }
  })();
}());
