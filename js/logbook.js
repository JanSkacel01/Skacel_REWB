/* Logbook page: DataTables (Bootstrap 5 styling) + ascent detail modal */
document.addEventListener('DOMContentLoaded', () => {
  const table = new DataTable('#logbookTable', {
    order: [[0, 'desc']],
    pageLength: 10,
    lengthMenu: [5, 10, 25, 50, { label: 'All', value: -1 }],
    responsive: false,
    columnDefs: [
      { targets: 'no-sort', orderable: false, searchable: false }
    ],
    language: {
      search: 'Search:',
      searchPlaceholder: 'problem, area, grade…',
      lengthMenu: 'Show _MENU_ ascents',
      info: 'Showing _START_ to _END_ of _TOTAL_ ascents',
      infoFiltered: '(filtered from _MAX_)',
      zeroRecords: 'No ascents match your search 🧗'
    }
  });

  // Make the table horizontally scrollable on small screens
  const tableEl = document.getElementById('logbookTable');
  const wrap = document.createElement('div');
  wrap.className = 'table-responsive';
  tableEl.parentNode.insertBefore(wrap, tableEl);
  wrap.appendChild(tableEl);

  // Quick filter buttons -> DataTables global search
  document.querySelectorAll('.quick-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.quick-filter').forEach((b) => {
        b.classList.remove('active', 'btn-dark');
        b.classList.add('btn-outline-dark');
      });
      btn.classList.add('active', 'btn-dark');
      btn.classList.remove('btn-outline-dark');
      table.search(btn.dataset.filter).draw();
    });
  });

  // Row click -> modal with details
  const modalEl = document.getElementById('ascentModal');
  const modal = new bootstrap.Modal(modalEl);
  tableEl.querySelector('tbody').addEventListener('click', (e) => {
    const tr = e.target.closest('tr');
    if (!tr || !tr.dataset.note) return;
    const c = tr.cells;
    modalEl.querySelector('#ascentModalLabel span').textContent = c[1].textContent;
    const set = (field, value, isHtml) => {
      const el = modalEl.querySelector(`[data-field="${field}"]`);
      if (isHtml) el.innerHTML = value; else el.textContent = value;
    };
    set('date', c[0].textContent);
    set('area', c[2].textContent);
    set('type', c[3].innerHTML, true);
    set('grade', c[4].innerHTML, true);
    set('style', c[5].innerHTML, true);
    set('attempts', c[6].textContent);
    set('rating', c[7].innerHTML, true);
    set('note', tr.dataset.note);
    modal.show();
  });
});
