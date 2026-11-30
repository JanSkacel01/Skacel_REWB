/* Chalk & Crimp – small page scripts */
document.addEventListener('DOMContentLoaded', () => {

  // Crags: fill the detail modal from the clicked card's data-* attributes
  const cragModal = document.getElementById('cragModal');
  if (cragModal) {
    cragModal.addEventListener('show.bs.modal', (event) => {
      const d = event.relatedTarget.dataset;
      cragModal.querySelector('.modal-title').textContent = d.name;
      const img = cragModal.querySelector('img');
      img.src = d.img;
      img.alt = d.name;
      for (const key of ['location', 'rock', 'style', 'season', 'desc', 'rules']) {
        cragModal.querySelector(`[data-field="${key}"]`).textContent = d[key];
      }
      // Link to the crag's own guide page (only some crags have one)
      const guide = cragModal.querySelector('[data-field="guide"]');
      guide.classList.toggle('d-none', !d.guide);
      guide.href = d.guide || '#';
    });
  }

  // Logbook: DataTable with paging, sorting and searching
  if (document.getElementById('logbookTable')) {
    const dt = new DataTable('#logbookTable', {
      order: [[0, 'desc']],
      pageLength: 10,
      lengthMenu: [10, 25, 50, { label: 'All', value: -1 }],
      columnDefs: [
        { targets: 0, orderSequence: ['desc', 'asc'] },
        { targets: '_all', className: 'dt-left', orderSequence: ['asc', 'desc'] }
      ],
      language: {
        search: '',
        searchPlaceholder: 'Search ascents…',
        lengthMenu: '_MENU_ per page',
        info: 'Showing _START_–_END_ of _TOTAL_ ascents',
        infoFiltered: '(filtered from _MAX_)',
        infoEmpty: 'No ascents to show',
        zeroRecords: '<i class="bi bi-search d-block fs-2 mb-2"></i>No ascents found'
      }
    });
    // Let the table scroll horizontally on small screens
    const table = document.getElementById('logbookTable');
    const wrap = document.createElement('div');
    wrap.className = 'table-responsive';
    table.before(wrap);
    wrap.append(table);

    // Keep the table area as tall as a full page of rows, so searching
    // or filtering does not make the card (and the paging) jump around
    const headHeight = table.tHead.getBoundingClientRect().height;
    const rowHeight = table.tBodies[0].rows[0].getBoundingClientRect().height;
    const fixHeight = () => {
      const len = dt.page.len();
      const rows = len === -1 ? dt.rows().count() : Math.min(len, dt.rows().count());
      wrap.style.minHeight = Math.ceil(headHeight + rowHeight * rows + 2) + 'px';
    };
    // The "No ascents found" row fills the whole table area
    const fillEmpty = () => {
      const empty = table.querySelector('td.dt-empty');
      if (empty) empty.style.height = (parseFloat(wrap.style.minHeight) - headHeight - 2) + 'px';
    };
    fixHeight();
    dt.on('length', fixHeight);
    dt.on('draw', fillEmpty);
  }

  // Join form: Bootstrap validation + confirmation modal
  const form = document.getElementById('joinForm');
  if (form) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    form.querySelector('#date').min = today;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        form.querySelector(':invalid').focus();
        return;
      }
      const name = form.querySelector('#firstName').value.trim();
      document.getElementById('savedName').textContent = name;
      bootstrap.Modal.getOrCreateInstance(document.getElementById('savedModal')).show();
      form.reset();
      form.classList.remove('was-validated');
    });

    form.addEventListener('reset', () => form.classList.remove('was-validated'));
  }
});
