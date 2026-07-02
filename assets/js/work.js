/* ================================================
   ASMITRIX — Our Work Page Logic
   ================================================ */

// === Render fake screen mockup based on layout type ===
function renderScreen(theme, layout) {
  const layouts = {
    dashboard: `
      <div class="fake-sidebar"></div>
      <div class="fake-header"></div>
      <div class="fake-card fc-h1"></div>
      <div class="fake-card fc-h2"></div>
      <div class="fake-card fc-h3"></div>
      <div class="fake-card fc-chart"></div>
      <div class="fake-bar fb-h1"></div>
      <div class="fake-bar fb-h2"></div>
      <div class="fake-bar fb-h3"></div>`,
    shop: `
      <div class="fake-sidebar"></div>
      <div class="fake-header"></div>
      <div class="fake-card fc-s1"></div>
      <div class="fake-card fc-s2"></div>
      <div class="fake-card fc-s3"></div>
      <div class="fake-card fc-stripe"></div>`,
    crm: `
      <div class="fake-sidebar"></div>
      <div class="fake-header"></div>
      <div class="fake-card fc-c1"></div>
      <div class="fake-card fc-c2"></div>
      <div class="fake-card fc-c3"></div>
      <div class="fake-card fc-c4"></div>`,
    hero: `
      <div class="fake-header"></div>
      <div class="fake-card fc-full1"></div>
      <div class="fake-card fc-full2"></div>
      <div class="fake-card fc-full3"></div>`,
    grid: `
      <div class="fake-header"></div>
      <div class="fake-card fc-grid1"></div>
      <div class="fake-card fc-grid2"></div>
      <div class="fake-card fc-grid3"></div>`
  };
  return `
    <div class="proj-screen ${theme}">
      <div class="ps-chrome">
        <div class="psc-dots"><span class="psc-r"></span><span class="psc-y"></span><span class="psc-g"></span></div>
        <div class="psc-url"></div>
      </div>
      <div class="ps-body">${layouts[layout] || layouts.dashboard}</div>
    </div>`;
}

// === Render a single project card ===
function renderCard(p) {
  return `
    <div class="work-card" data-category="${p.category}" data-id="${p.id}">
      <div class="wc-mockup-wrap">
        <div class="wc-status ${p.status === 'Completed' ? 'completed' : ''}"><span class="dot-live"></span>${p.status}</div>
        ${renderScreen(p.theme, p.layout)}
      </div>
      <div class="wc-info">
        <div class="wc-top-row">
          <div class="wc-title">${p.name}</div>
          <div class="wc-industry-badge">${p.industry}</div>
        </div>
        <div class="wc-client"><i class="fa-solid fa-building" style="font-size:11px;color:var(--text-sec);"></i> ${p.client}</div>
        <div class="wc-desc">${p.description}</div>
        <div class="wc-meta-row">
          <div class="wc-meta-item">
            <div class="wc-meta-label">Duration</div>
            <div class="wc-meta-value">${p.duration}</div>
          </div>
          <div class="wc-meta-item">
            <div class="wc-meta-label">Category</div>
            <div class="wc-meta-value">${p.category}</div>
          </div>
        </div>
        <div class="wc-stack">
          ${p.tech.map(t => `<span class="wc-tech">${t}</span>`).join('')}
        </div>
        <div class="wc-actions">
          <button class="btn btn-outline-dark btn-sm view-case-btn" data-id="${p.id}"><i class="fa-solid fa-eye"></i> Case Study</button>
          <a href="${p.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm"><span>Live Site</span> <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
      </div>
    </div>`;
}

// === Render the project detail modal ===
function renderModal(p) {
  return `
    <div class="modal-hero ${p.theme}">
      ${renderScreen(p.theme, p.layout)}
      <div class="modal-hero-overlay">
        <div>
          <div class="modal-hero-title">${p.name}</div>
          <div class="modal-hero-sub">${p.client} &middot; ${p.industry}</div>
        </div>
      </div>
    </div>
    <div class="modal-body">
      <div class="modal-tags">
        <span class="modal-tag">${p.industry}</span>
        <span class="modal-tag">${p.duration}</span>
        <span class="modal-tag">${p.status}</span>
        ${p.tech.map(t => `<span class="modal-tag">${t}</span>`).join('')}
      </div>

      <div class="modal-section">
        <div class="modal-section-title"><i class="fa-solid fa-circle-info"></i> Project Overview</div>
        <div class="modal-section-text">${p.overview}</div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title"><i class="fa-solid fa-clipboard-list"></i> Client Requirements</div>
        <div class="modal-section-text">${p.requirements}</div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title"><i class="fa-solid fa-triangle-exclamation"></i> Challenges</div>
        <div class="modal-section-text">${p.challenges}</div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title"><i class="fa-solid fa-lightbulb"></i> Our Solution</div>
        <div class="modal-section-text">${p.solution}</div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title"><i class="fa-solid fa-star"></i> Key Features</div>
        <div class="modal-features">
          ${p.features.map(f => `<div class="modal-feature"><i class="fa-solid fa-circle-check"></i> ${f}</div>`).join('')}
        </div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title"><i class="fa-solid fa-display"></i> Responsive Across All Devices</div>
        <div class="modal-screens">
          <div class="modal-screen-card">${renderScreen(p.theme, p.layout)}</div>
          <div class="modal-screen-card">${renderScreen(p.theme, p.layout)}</div>
          <div class="modal-screen-card">${renderScreen(p.theme, p.layout)}</div>
        </div>
      </div>

      <div class="modal-section">
        <div class="modal-section-title"><i class="fa-solid fa-chart-line"></i> Results & Impact</div>
        <div class="modal-results">
          ${p.results.map(r => `<div class="modal-result-stat"><div class="mr-val">${r.val}</div><div class="mr-label">${r.label}</div></div>`).join('')}
        </div>
      </div>

      <div class="modal-actions">
        <a href="${p.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary"><span>Visit Live Website</span><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        <a href="index.html#contact" class="btn btn-outline-dark"><span>Contact Us</span><i class="fa-solid fa-paper-plane"></i></a>
      </div>
    </div>`;
}

// === Init Work Page ===
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('workGrid');
  if (!grid) return;

  // Render all cards
  grid.innerHTML = PROJECTS.map(renderCard).join('');
  updateCount(PROJECTS.length);

  // Rebind custom cursor to newly created cards
  if (window._rebindCursor) window._rebindCursor();

  // Re-init AOS for new content
  if (window.AOS) AOS.refreshHard();

  // === Filtering ===
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      const cards = grid.querySelectorAll('.work-card');
      let visible = 0;
      cards.forEach(card => {
        const match = cat === 'All' || card.dataset.category === cat;
        card.classList.toggle('hide', !match);
        if (match) visible++;
      });
      updateCount(visible);
    });
  });

  function updateCount(n) {
    const el = document.getElementById('filterCount');
    if (el) el.innerHTML = `Showing <span>${n}</span> of <span>${PROJECTS.length}</span> projects`;
  }

  // === Modal ===
  const modalOverlay = document.getElementById('modalOverlay');
  const modalContent = document.getElementById('modalContent');

  function openModal(id) {
    const project = PROJECTS.find(p => p.id === id);
    if (!project) return;
    modalContent.innerHTML = renderModal(project);
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  grid.addEventListener('click', e => {
    const btn = e.target.closest('.view-case-btn');
    const card = e.target.closest('.work-card');
    if (btn) {
      openModal(btn.dataset.id);
    } else if (card && !e.target.closest('a')) {
      openModal(card.dataset.id);
    }
  });

  document.getElementById('modalClose').addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
});
