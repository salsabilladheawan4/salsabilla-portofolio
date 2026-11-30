/**
 * ============================================================================
 * ADMIN CMS PANEL — LOGIKA SUPABASE AUTH, POSTGRESQL & STORAGE
 * ============================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  const defaultData = window.DEFAULT_PORTFOLIO_DATA || {
    profile: {},
    projects: [],
    experiences: [],
    committeeGallery: [],
  };

  const sb =
    typeof window.createPortfolioSupabaseClient === 'function'
      ? window.createPortfolioSupabaseClient()
      : null;
  const isConfigured =
    typeof window.isSupabaseConfigured === 'function' && window.isSupabaseConfigured();
  const storageBucket =
    (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.storageBucket) || 'portfolio-media';

  // Views & Auth Elements
  const authView = document.getElementById('auth-view');
  const dashboardView = document.getElementById('dashboard-view');
  const setupAlert = document.getElementById('setup-alert');
  const enterDemoBtn = document.getElementById('enter-demo-btn');
  const exitDemoBtn = document.getElementById('exit-demo-btn');
  const demoBanner = document.getElementById('demo-banner');
  const loginForm = document.getElementById('login-form');
  const loginEmail = document.getElementById('login-email');
  const loginPassword = document.getElementById('login-password');
  const togglePwBtn = document.getElementById('toggle-pw-btn');
  const loginError = document.getElementById('login-error');
  const loginSubmitBtn = document.getElementById('login-submit-btn');

  // Header & Stats Elements
  const connectionBadge = document.getElementById('connection-badge');
  const adminUserEmail = document.getElementById('admin-user-email');
  const seedDataBtn = document.getElementById('seed-data-btn');
  const logoutBtn = document.getElementById('logout-btn');
  const statProjects = document.getElementById('stat-projects');
  const statExperiences = document.getElementById('stat-experiences');
  const statGallery = document.getElementById('stat-gallery');
  const toastStack = document.getElementById('toast-stack');

  // Tab Elements
  const tabButtons = document.querySelectorAll('.admin-tab');
  const tabPanels = document.querySelectorAll('.tab-panel');

  // Lists & Filters
  const projectSearch = document.getElementById('project-search');
  const projectCatFilter = document.getElementById('project-cat-filter');
  const adminProjectsList = document.getElementById('admin-projects-list');
  const adminExperiencesList = document.getElementById('admin-experiences-list');
  const adminGalleryList = document.getElementById('admin-gallery-list');

  // Project Editor Modal Elements
  const addProjectBtn = document.getElementById('add-project-btn');
  const projectForm = document.getElementById('project-form');
  const projectModalHeading = document.getElementById('project-modal-heading');
  const projId = document.getElementById('proj-id');
  const projTitle = document.getElementById('proj-title');
  const projCategory = document.getElementById('proj-category');
  const projCourse = document.getElementById('proj-course');
  const projYear = document.getElementById('proj-year');
  const projShortDesc = document.getElementById('proj-short-desc');
  const projFullDesc = document.getElementById('proj-full-desc');
  const projRole = document.getElementById('proj-role');
  const projTech = document.getElementById('proj-tech');
  const projGithub = document.getElementById('proj-github');
  const projDemo = document.getElementById('proj-demo');
  const projImage = document.getElementById('proj-image');
  const projCoverPreview = document.getElementById('proj-cover-preview');
  const projCoverFile = document.getElementById('proj-cover-file');
  const projPdfFile = document.getElementById('proj-pdf-file');
  const projDocUrl = document.getElementById('proj-doc-url');
  const projDocName = document.getElementById('proj-doc-name');
  const projGalleryFiles = document.getElementById('proj-gallery-files');
  const projSlidesList = document.getElementById('proj-slides-list');

  // Experience Editor Modal Elements
  const addExpBtn = document.getElementById('add-exp-btn');
  const expForm = document.getElementById('exp-form');
  const expModalHeading = document.getElementById('exp-modal-heading');
  const expId = document.getElementById('exp-id');
  const expShortLabel = document.getElementById('exp-short-label');
  const expType = document.getElementById('exp-type');
  const expRole = document.getElementById('exp-role');
  const expPeriod = document.getElementById('exp-period');
  const expOrg = document.getElementById('exp-org');
  const expDesc = document.getElementById('exp-desc');
  const expHighlights = document.getElementById('exp-highlights');
  const expImage = document.getElementById('exp-image');
  const expImagePreview = document.getElementById('exp-image-preview');
  const expImageFile = document.getElementById('exp-image-file');

  // Gallery Editor Modal Elements
  const addGalleryBtn = document.getElementById('add-gallery-btn');
  const galleryForm = document.getElementById('gallery-form');
  const galleryModalHeading = document.getElementById('gallery-modal-heading');
  const galId = document.getElementById('gal-id');
  const galSrc = document.getElementById('gal-src');
  const galImagePreview = document.getElementById('gal-image-preview');
  const galImageFile = document.getElementById('gal-image-file');
  const galTitle = document.getElementById('gal-title');
  const galYear = document.getElementById('gal-year');

  // Profile Form Elements
  const profileForm = document.getElementById('profile-form');
  const adminProfilePreview = document.getElementById('admin-profile-preview');
  const adminProfileFile = document.getElementById('admin-profile-file');
  const profImage = document.getElementById('prof-image');
  const profEyebrow = document.getElementById('prof-eyebrow');
  const profCampus = document.getElementById('prof-campus');
  const profSemester = document.getElementById('prof-semester');
  const profProjects = document.getElementById('prof-projects');
  const profHeroSub = document.getElementById('prof-hero-sub');
  const profAboutBio = document.getElementById('prof-about-bio');
  const profEmail = document.getElementById('prof-email');
  const profGithub = document.getElementById('prof-github');
  const profLinkedin = document.getElementById('prof-linkedin');

  // App State
  let isDemoMode = false;
  let state = {
    profile: { ...defaultData.profile },
    projects: [],
    experiences: [],
    gallery: [],
  };
  let editingSlides = [];

  /* ==========================================================================
   * UTILITIES
   * ========================================================================== */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type = 'success') {
    const el = document.createElement('div');
    el.className = `toast is-${type}`;
    el.textContent = message;
    toastStack.appendChild(el);
    window.setTimeout(() => {
      el.remove();
    }, 3400);
  }

  function parseCsvList(value) {
    return String(value || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.admin-modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  async function uploadToStorage(file, folder) {
    if (isDemoMode || !sb) {
      // Di mode demo lokal, gunakan preview DataURL sementara
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Gagal membaca file.'));
        reader.readAsDataURL(file);
      });
    }

    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
    const filePath = `${folder}/${Date.now()}-${cleanName}`;

    const { error } = await sb.storage.from(storageBucket).upload(filePath, file, {
      cacheControl: '3600',
      upsert: true,
    });

    if (error) throw error;

    const { data } = sb.storage.from(storageBucket).getPublicUrl(filePath);
    return data.publicUrl;
  }

  /* ==========================================================================
   * AUTH FLOW
   * ========================================================================== */
  if (!isConfigured) {
    setupAlert.hidden = false;
  }

  togglePwBtn.addEventListener('click', () => {
    const isHidden = loginPassword.type === 'password';
    loginPassword.type = isHidden ? 'text' : 'password';
    togglePwBtn.textContent = isHidden ? 'Tutup' : 'Lihat';
  });

  if (enterDemoBtn) {
    enterDemoBtn.addEventListener('click', () => {
      isDemoMode = true;
      state = {
        profile: { ...defaultData.profile },
        projects: defaultData.projects.map((p, idx) => ({ ...p, sort_order: idx + 1 })),
        experiences: defaultData.experiences.map((e, idx) => ({ ...e, sort_order: idx + 1 })),
        gallery: defaultData.committeeGallery.map((g, idx) => ({ ...g, sort_order: idx + 1 })),
      };
      showDashboard('Preview Demo');
    });
  }

  if (exitDemoBtn) {
    exitDemoBtn.addEventListener('click', () => {
      isDemoMode = false;
      dashboardView.hidden = true;
      authView.hidden = false;
    });
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.hidden = true;

    if (!sb) {
      loginError.textContent =
        'Supabase belum dikonfigurasi di js/supabase-config.js. Ikuti panduan di SUPABASE_SETUP.md atau gunakan mode Preview Demo.';
      loginError.hidden = false;
      return;
    }

    loginSubmitBtn.disabled = true;
    loginSubmitBtn.textContent = 'Memeriksa...';

    try {
      const { data, error } = await sb.auth.signInWithPassword({
        email: loginEmail.value.trim(),
        password: loginPassword.value,
      });

      if (error) throw error;
      isDemoMode = false;
      await loadAllData();
      showDashboard(data.user.email);
      showToast('Berhasil masuk ke Admin Panel.');
    } catch (err) {
      loginError.textContent = err.message || 'Email atau password salah.';
      loginError.hidden = false;
    } finally {
      loginSubmitBtn.disabled = false;
      loginSubmitBtn.textContent = 'Masuk ke Dashboard';
    }
  });

  logoutBtn.addEventListener('click', async () => {
    if (sb && !isDemoMode) {
      await sb.auth.signOut();
    }
    isDemoMode = false;
    dashboardView.hidden = true;
    authView.hidden = false;
    showToast('Anda telah keluar.');
  });

  function showDashboard(userLabel) {
    authView.hidden = true;
    dashboardView.hidden = false;
    adminUserEmail.textContent = userLabel || 'Admin';
    demoBanner.hidden = !isDemoMode;
    seedDataBtn.hidden = isDemoMode;
    connectionBadge.textContent = isDemoMode ? 'Mode Demo' : 'Supabase Live';
    connectionBadge.classList.toggle('is-demo', isDemoMode);
    renderAll();
  }

  /* ==========================================================================
   * LOAD & SEED DATA SUPABASE
   * ========================================================================== */
  async function loadAllData() {
    if (!sb || isDemoMode) return;

    const [profRes, projRes, expRes, galRes] = await Promise.all([
      sb.from('portfolio_profile').select('*').eq('id', 1).maybeSingle(),
      sb.from('portfolio_projects').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
      sb.from('portfolio_experiences').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
      sb.from('portfolio_gallery').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
    ]);

    if (profRes.error) throw profRes.error;
    if (projRes.error) throw projRes.error;
    if (expRes.error) throw expRes.error;
    if (galRes.error) throw galRes.error;

    state.profile = profRes.data || { ...defaultData.profile };
    state.projects = (projRes.data || []).map((row) => ({
      id: row.id,
      sort_order: row.sort_order ?? 0,
      title: row.title,
      category: row.category,
      course: row.course || '',
      year: row.year || '',
      image: row.image || '',
      gallery: Array.isArray(row.gallery) ? row.gallery : [],
      shortDesc: row.short_desc || '',
      fullDesc: row.full_desc || '',
      role: row.role || '',
      tech: Array.isArray(row.tech) ? row.tech : [],
      docUrl: row.doc_url || '',
      docDownloadName: row.doc_download_name || '',
      githubUrl: row.github_url || '',
      demoUrl: row.demo_url || '',
    }));

    state.experiences = (expRes.data || []).map((row) => ({
      id: row.id,
      sort_order: row.sort_order ?? 0,
      shortLabel: row.short_label || '',
      role: row.role || '',
      organization: row.organization || '',
      type: row.type || 'Kepanitiaan',
      period: row.period || '',
      image: row.image || '',
      desc: row.desc_text || '',
      highlights: Array.isArray(row.highlights) ? row.highlights : [],
    }));

    state.gallery = (galRes.data || []).map((row) => ({
      id: row.id,
      sort_order: row.sort_order ?? 0,
      src: row.src || '',
      title: row.title || '',
      year: row.year || '',
    }));
  }

  seedDataBtn.addEventListener('click', async () => {
    if (!sb || isDemoMode) return;
    if (!window.confirm('Sinkronkan data awal portofolio (6 proyek, 6 pengalaman, 6 foto galeri, & profil) ke tabel Supabase yang masih kosong?')) {
      return;
    }

    seedDataBtn.disabled = true;
    seedDataBtn.textContent = 'Menyinkronkan...';

    try {
      await loadAllData();

      // Upsert Profile
      await sb.from('portfolio_profile').upsert({
        id: 1,
        hero_eyebrow: defaultData.profile.hero_eyebrow,
        hero_subtitle: defaultData.profile.hero_subtitle,
        profile_image: defaultData.profile.profile_image,
        about_bio: defaultData.profile.about_bio,
        metric_semester: defaultData.profile.metric_semester,
        metric_projects: defaultData.profile.metric_projects,
        metric_campus: defaultData.profile.metric_campus,
        email: defaultData.profile.email,
        github_url: defaultData.profile.github_url,
        linkedin_url: defaultData.profile.linkedin_url,
      });

      if (state.projects.length === 0) {
        const rows = defaultData.projects.map((p, idx) => ({
          sort_order: idx + 1,
          title: p.title,
          category: p.category,
          course: p.course,
          year: p.year,
          image: p.image,
          gallery: p.gallery || [],
          short_desc: p.shortDesc,
          full_desc: p.fullDesc,
          role: p.role,
          tech: p.tech || [],
          doc_url: p.docUrl || '',
          doc_download_name: p.docDownloadName || '',
          github_url: p.githubUrl || '',
          demo_url: p.demoUrl || '',
        }));
        const { error } = await sb.from('portfolio_projects').insert(rows);
        if (error) throw error;
      }

      if (state.experiences.length === 0) {
        const rows = defaultData.experiences.map((e, idx) => ({
          sort_order: idx + 1,
          short_label: e.shortLabel,
          role: e.role,
          organization: e.organization,
          type: e.type,
          period: e.period,
          image: e.image,
          desc_text: e.desc,
          highlights: e.highlights || [],
        }));
        const { error } = await sb.from('portfolio_experiences').insert(rows);
        if (error) throw error;
      }

      if (state.gallery.length === 0) {
        const rows = defaultData.committeeGallery.map((g, idx) => ({
          sort_order: idx + 1,
          src: g.src,
          title: g.title,
          year: g.year,
        }));
        const { error } = await sb.from('portfolio_gallery').insert(rows);
        if (error) throw error;
      }

      await loadAllData();
      renderAll();
      showToast('Data awal berhasil disinkronkan ke Supabase!');
    } catch (err) {
      showToast(`Gagal sinkronisasi: ${err.message}`, 'error');
    } finally {
      seedDataBtn.disabled = false;
      seedDataBtn.textContent = 'Sinkron Data Awal';
    }
  });

  /* ==========================================================================
   * TABS NAVIGATION
   * ========================================================================== */
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        const match = panel.id === `tab-${target}`;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
    });
  });

  /* ==========================================================================
   * RENDER ALL SECTIONS
   * ========================================================================== */
  function renderStats() {
    statProjects.textContent = String(state.projects.length);
    statExperiences.textContent = String(state.experiences.length);
    statGallery.textContent = String(state.gallery.length);
  }

  function renderProjectsList() {
    const query = (projectSearch.value || '').trim().toLowerCase();
    const cat = projectCatFilter.value;

    const list = state.projects.filter((p) => {
      const matchCat = cat === 'Semua' || p.category === cat;
      const haystack = `${p.title} ${p.course} ${(p.tech || []).join(' ')}`.toLowerCase();
      const matchQuery = !query || haystack.includes(query);
      return matchCat && matchQuery;
    });

    if (list.length === 0) {
      adminProjectsList.innerHTML =
        '<div class="empty-state">Belum ada proyek yang cocok. Klik <strong>+ Tambah Proyek</strong> atau <strong>Sinkron Data Awal</strong>.</div>';
      return;
    }

    adminProjectsList.innerHTML = '';
    list.forEach((project) => {
      const realIndex = state.projects.findIndex((item) => item.id === project.id);
      const slideCount = Array.isArray(project.gallery) ? project.gallery.length : 0;

      const card = document.createElement('article');
      card.className = 'admin-item-card';
      card.innerHTML = `
        <div class="admin-item-thumb">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" />
        </div>
        <div>
          <div class="admin-item-meta">
            <span class="pill-badge">${escapeHtml(project.category)}</span>
            <span class="pill-badge pill-badge-neutral">${escapeHtml(project.year)}</span>
            ${slideCount > 0 ? `<span class="pill-badge pill-badge-neutral">${slideCount} Slide</span>` : ''}
            ${project.docUrl ? '<span class="pill-badge pill-badge-neutral">PDF Proposal</span>' : ''}
          </div>
          <h3 class="admin-item-title">${escapeHtml(project.title)}</h3>
          <p class="admin-item-desc">${escapeHtml(project.shortDesc)}</p>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="icon-order-btn" data-move="up" title="Naikkan urutan" ${realIndex === 0 ? 'disabled' : ''}>&uarr;</button>
          <button type="button" class="icon-order-btn" data-move="down" title="Turunkan urutan" ${realIndex === state.projects.length - 1 ? 'disabled' : ''}>&darr;</button>
          <button type="button" class="btn btn-soft btn-sm" data-action="edit">Edit</button>
          <button type="button" class="btn btn-outline-danger btn-sm" data-action="delete">Hapus</button>
        </div>
      `;

      card.querySelector('[data-move="up"]').addEventListener('click', () => reorderItem('projects', realIndex, -1));
      card.querySelector('[data-move="down"]').addEventListener('click', () => reorderItem('projects', realIndex, 1));
      card.querySelector('[data-action="edit"]').addEventListener('click', () => openProjectEditor(project));
      card.querySelector('[data-action="delete"]').addEventListener('click', () => deleteProject(project));

      adminProjectsList.appendChild(card);
    });
  }

  function renderExperiencesList() {
    if (state.experiences.length === 0) {
      adminExperiencesList.innerHTML =
        '<div class="empty-state">Belum ada data pengalaman. Klik <strong>+ Tambah Pengalaman</strong> atau <strong>Sinkron Data Awal</strong>.</div>';
      return;
    }

    adminExperiencesList.innerHTML = '';
    state.experiences.forEach((exp, idx) => {
      const card = document.createElement('article');
      card.className = 'admin-item-card';
      card.innerHTML = `
        <div class="admin-item-thumb">
          <img src="${escapeHtml(exp.image)}" alt="${escapeHtml(exp.organization)}" />
        </div>
        <div>
          <div class="admin-item-meta">
            <span class="pill-badge">${escapeHtml(exp.type)}</span>
            <span class="pill-badge pill-badge-neutral">${escapeHtml(exp.period)}</span>
            <span class="pill-badge pill-badge-neutral">Tab: ${escapeHtml(exp.shortLabel)}</span>
          </div>
          <h3 class="admin-item-title">${escapeHtml(exp.role)} — ${escapeHtml(exp.organization)}</h3>
          <p class="admin-item-desc">${escapeHtml(exp.desc)}</p>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="icon-order-btn" data-move="up" ${idx === 0 ? 'disabled' : ''}>&uarr;</button>
          <button type="button" class="icon-order-btn" data-move="down" ${idx === state.experiences.length - 1 ? 'disabled' : ''}>&darr;</button>
          <button type="button" class="btn btn-soft btn-sm" data-action="edit">Edit</button>
          <button type="button" class="btn btn-outline-danger btn-sm" data-action="delete">Hapus</button>
        </div>
      `;

      card.querySelector('[data-move="up"]').addEventListener('click', () => reorderItem('experiences', idx, -1));
      card.querySelector('[data-move="down"]').addEventListener('click', () => reorderItem('experiences', idx, 1));
      card.querySelector('[data-action="edit"]').addEventListener('click', () => openExpEditor(exp));
      card.querySelector('[data-action="delete"]').addEventListener('click', () => deleteExperience(exp));

      adminExperiencesList.appendChild(card);
    });
  }

  function renderGalleryList() {
    if (state.gallery.length === 0) {
      adminGalleryList.innerHTML =
        '<div class="empty-state">Belum ada foto galeri. Klik <strong>+ Tambah Foto Galeri</strong> atau <strong>Sinkron Data Awal</strong>.</div>';
      return;
    }

    adminGalleryList.innerHTML = '';
    state.gallery.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'admin-gal-card';
      card.innerHTML = `
        <div class="admin-gal-img">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" />
        </div>
        <div class="admin-gal-body">
          <div>
            <p class="admin-gal-title">${escapeHtml(item.title)}</p>
            <span class="admin-gal-year">${escapeHtml(item.year)}</span>
          </div>
          <div class="admin-gal-actions">
            <div>
              <button type="button" class="icon-order-btn" data-move="up" ${idx === 0 ? 'disabled' : ''}>&larr;</button>
              <button type="button" class="icon-order-btn" data-move="down" ${idx === state.gallery.length - 1 ? 'disabled' : ''}>&rarr;</button>
            </div>
            <div>
              <button type="button" class="btn btn-soft btn-sm" data-action="edit">Edit</button>
              <button type="button" class="btn btn-outline-danger btn-sm" data-action="delete">Hapus</button>
            </div>
          </div>
        </div>
      `;

      card.querySelector('[data-move="up"]').addEventListener('click', () => reorderItem('gallery', idx, -1));
      card.querySelector('[data-move="down"]').addEventListener('click', () => reorderItem('gallery', idx, 1));
      card.querySelector('[data-action="edit"]').addEventListener('click', () => openGalleryEditor(item));
      card.querySelector('[data-action="delete"]').addEventListener('click', () => deleteGalleryItem(item));

      adminGalleryList.appendChild(card);
    });
  }

  function renderProfileForm() {
    const p = state.profile || {};
    profImage.value = p.profile_image || '';
    adminProfilePreview.src = p.profile_image || 'assets/images/profile-placeholder.svg';
    profEyebrow.value = p.hero_eyebrow || '';
    profCampus.value = p.metric_campus || '';
    profSemester.value = p.metric_semester || '';
    profProjects.value = p.metric_projects || '';
    profHeroSub.value = p.hero_subtitle || '';
    profAboutBio.value = p.about_bio || '';
    profEmail.value = p.email || '';
    profGithub.value = p.github_url || '';
    profLinkedin.value = p.linkedin_url || '';
  }

  function renderAll() {
    renderStats();
    renderProjectsList();
    renderExperiencesList();
    renderGalleryList();
    renderProfileForm();
  }

  projectSearch.addEventListener('input', renderProjectsList);
  projectCatFilter.addEventListener('change', renderProjectsList);

  /* ==========================================================================
   * REORDER HELPER
   * ========================================================================== */
  async function reorderItem(kind, index, delta) {
    const targetIdx = index + delta;
    const arr = state[kind];
    if (targetIdx < 0 || targetIdx >= arr.length) return;

    const a = arr[index];
    const b = arr[targetIdx];
    arr[index] = b;
    arr[targetIdx] = a;
    arr.forEach((item, idx) => {
      item.sort_order = idx + 1;
    });

    renderAll();

    if (sb && !isDemoMode) {
      const tableMap = {
        projects: 'portfolio_projects',
        experiences: 'portfolio_experiences',
        gallery: 'portfolio_gallery',
      };
      try {
        await Promise.all([
          sb.from(tableMap[kind]).update({ sort_order: a.sort_order }).eq('id', a.id),
          sb.from(tableMap[kind]).update({ sort_order: b.sort_order }).eq('id', b.id),
        ]);
        showToast('Urutan diperbarui.');
      } catch (err) {
        showToast(`Gagal mengubah urutan: ${err.message}`, 'error');
      }
    }
  }

  /* ==========================================================================
   * PROJECT CRUD + MULTI-SLIDE GALLERY BUILDER
   * ========================================================================== */
  function renderSlidesBuilder() {
    if (!editingSlides.length) {
      projSlidesList.innerHTML =
        '<p class="editor-box-sub">Belum ada slide tambahan. Jika kosong, modal hanya menampilkan gambar cover utama.</p>';
      return;
    }

    projSlidesList.innerHTML = '';
    editingSlides.forEach((slide, idx) => {
      const row = document.createElement('div');
      row.className = 'slide-builder-row';
      row.innerHTML = `
        <img src="${escapeHtml(slide.src)}" alt="Slide ${idx + 1}" class="slide-builder-thumb" />
        <div class="slide-builder-inputs">
          <input type="text" value="${escapeHtml(slide.caption || '')}" placeholder="Caption slide ${idx + 1}" data-field="caption" />
          <input type="text" value="${escapeHtml(slide.src)}" placeholder="URL gambar slide" data-field="src" />
        </div>
        <div class="slide-builder-actions">
          <button type="button" class="btn btn-soft btn-sm" data-slide-action="cover" title="Jadikan cover utama">Cover</button>
          <button type="button" class="icon-order-btn" data-slide-action="up" ${idx === 0 ? 'disabled' : ''}>&uarr;</button>
          <button type="button" class="icon-order-btn" data-slide-action="down" ${idx === editingSlides.length - 1 ? 'disabled' : ''}>&darr;</button>
          <button type="button" class="btn btn-outline-danger btn-sm" data-slide-action="remove">&times;</button>
        </div>
      `;

      row.querySelector('[data-field="caption"]').addEventListener('input', (e) => {
        editingSlides[idx].caption = e.target.value;
      });
      row.querySelector('[data-field="src"]').addEventListener('input', (e) => {
        editingSlides[idx].src = e.target.value;
      });
      row.querySelector('[data-slide-action="cover"]').addEventListener('click', () => {
        projImage.value = editingSlides[idx].src;
        projCoverPreview.src = editingSlides[idx].src;
        showToast('Cover utama diperbarui dari slide.');
      });
      row.querySelector('[data-slide-action="up"]').addEventListener('click', () => {
        if (idx === 0) return;
        [editingSlides[idx - 1], editingSlides[idx]] = [editingSlides[idx], editingSlides[idx - 1]];
        renderSlidesBuilder();
      });
      row.querySelector('[data-slide-action="down"]').addEventListener('click', () => {
        if (idx >= editingSlides.length - 1) return;
        [editingSlides[idx + 1], editingSlides[idx]] = [editingSlides[idx], editingSlides[idx + 1]];
        renderSlidesBuilder();
      });
      row.querySelector('[data-slide-action="remove"]').addEventListener('click', () => {
        editingSlides.splice(idx, 1);
        renderSlidesBuilder();
      });

      projSlidesList.appendChild(row);
    });
  }

  function openProjectEditor(project = null) {
    const isEdit = Boolean(project);
    projectModalHeading.textContent = isEdit ? 'Edit Proyek' : 'Tambah Proyek Baru';
    projId.value = isEdit ? project.id : '';
    projTitle.value = isEdit ? project.title : '';
    projCategory.value = isEdit ? project.category : 'Web Dev';
    projCourse.value = isEdit ? project.course : '';
    projYear.value = isEdit ? project.year : '2026';
    projShortDesc.value = isEdit ? project.shortDesc : '';
    projFullDesc.value = isEdit ? project.fullDesc : '';
    projRole.value = isEdit ? project.role : '';
    projTech.value = isEdit ? (project.tech || []).join(', ') : '';
    projGithub.value = isEdit ? project.githubUrl : '';
    projDemo.value = isEdit ? project.demoUrl : '';
    projImage.value = isEdit ? project.image : 'assets/images/project-framework-1.svg';
    projCoverPreview.src = projImage.value;
    projDocUrl.value = isEdit ? project.docUrl : '';
    projDocName.value = isEdit ? project.docDownloadName : '';

    editingSlides = isEdit && Array.isArray(project.gallery)
      ? project.gallery.map((s) => ({ src: s.src, caption: s.caption || '' }))
      : [];
    renderSlidesBuilder();
    openModal('project-editor-modal');
  }

  addProjectBtn.addEventListener('click', () => openProjectEditor(null));

  projImage.addEventListener('input', () => {
    projCoverPreview.src = projImage.value || 'assets/images/project-framework-1.svg';
  });

  projCoverFile.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      showToast('Mengunggah cover proyek...');
      const url = await uploadToStorage(file, 'projects');
      projImage.value = url;
      projCoverPreview.src = url;
      showToast('Cover proyek berhasil diunggah.');
    } catch (err) {
      showToast(`Gagal upload cover: ${err.message}`, 'error');
    } finally {
      projCoverFile.value = '';
    }
  });

  projPdfFile.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      showToast('Mengunggah Proposal PDF...');
      const url = await uploadToStorage(file, 'docs');
      projDocUrl.value = url;
      if (!projDocName.value) projDocName.value = file.name;
      showToast('Proposal PDF berhasil diunggah.');
    } catch (err) {
      showToast(`Gagal upload PDF: ${err.message}`, 'error');
    } finally {
      projPdfFile.value = '';
    }
  });

  projGalleryFiles.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    try {
      showToast(`Mengunggah ${files.length} slide gambar...`);
      for (const file of files) {
        const url = await uploadToStorage(file, 'projects');
        const cleanCaption = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
        editingSlides.push({ src: url, caption: cleanCaption });
      }
      renderSlidesBuilder();
      showToast('Slide galeri berhasil ditambahkan.');
    } catch (err) {
      showToast(`Gagal upload slide: ${err.message}`, 'error');
    } finally {
      projGalleryFiles.value = '';
    }
  });

  projectForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idVal = projId.value ? Number(projId.value) : null;
    const payload = {
      title: projTitle.value.trim(),
      category: projCategory.value,
      course: projCourse.value.trim(),
      year: projYear.value.trim(),
      image: projImage.value.trim(),
      gallery: editingSlides.filter((s) => s.src.trim()),
      short_desc: projShortDesc.value.trim(),
      full_desc: projFullDesc.value.trim(),
      role: projRole.value.trim(),
      tech: parseCsvList(projTech.value),
      doc_url: projDocUrl.value.trim(),
      doc_download_name: projDocName.value.trim(),
      github_url: projGithub.value.trim(),
      demo_url: projDemo.value.trim(),
    };

    try {
      if (isDemoMode || !sb) {
        const localObj = {
          id: idVal || Date.now(),
          sort_order: idVal
            ? state.projects.find((p) => p.id === idVal)?.sort_order || 1
            : state.projects.length + 1,
          title: payload.title,
          category: payload.category,
          course: payload.course,
          year: payload.year,
          image: payload.image,
          gallery: payload.gallery,
          shortDesc: payload.short_desc,
          fullDesc: payload.full_desc,
          role: payload.role,
          tech: payload.tech,
          docUrl: payload.doc_url,
          docDownloadName: payload.doc_download_name,
          githubUrl: payload.github_url,
          demoUrl: payload.demo_url,
        };
        if (idVal) {
          const idx = state.projects.findIndex((p) => p.id === idVal);
          if (idx >= 0) state.projects[idx] = localObj;
        } else {
          state.projects.push(localObj);
        }
      } else if (idVal) {
        const { error } = await sb.from('portfolio_projects').update(payload).eq('id', idVal);
        if (error) throw error;
        await loadAllData();
      } else {
        payload.sort_order = state.projects.length + 1;
        const { error } = await sb.from('portfolio_projects').insert(payload);
        if (error) throw error;
        await loadAllData();
      }

      closeModal('project-editor-modal');
      renderAll();
      showToast('Proyek berhasil disimpan.');
    } catch (err) {
      showToast(`Gagal menyimpan proyek: ${err.message}`, 'error');
    }
  });

  async function deleteProject(project) {
    if (!window.confirm(`Hapus proyek "${project.title}"?`)) return;
    try {
      if (isDemoMode || !sb) {
        state.projects = state.projects.filter((p) => p.id !== project.id);
      } else {
        const { error } = await sb.from('portfolio_projects').delete().eq('id', project.id);
        if (error) throw error;
        await loadAllData();
      }
      renderAll();
      showToast('Proyek dihapus.');
    } catch (err) {
      showToast(`Gagal menghapus: ${err.message}`, 'error');
    }
  }

  /* ==========================================================================
   * EXPERIENCE CRUD
   * ========================================================================== */
  function openExpEditor(exp = null) {
    const isEdit = Boolean(exp);
    expModalHeading.textContent = isEdit ? 'Edit Pengalaman' : 'Tambah Pengalaman';
    expId.value = isEdit ? exp.id : '';
    expShortLabel.value = isEdit ? exp.shortLabel : '';
    expType.value = isEdit ? exp.type : 'Kepanitiaan';
    expRole.value = isEdit ? exp.role : '';
    expPeriod.value = isEdit ? exp.period : '2026';
    expOrg.value = isEdit ? exp.organization : '';
    expDesc.value = isEdit ? exp.desc : '';
    expHighlights.value = isEdit ? (exp.highlights || []).join(', ') : '';
    expImage.value = isEdit ? exp.image : 'assets/images/experience-placeholder.svg';
    expImagePreview.src = expImage.value;
    openModal('exp-editor-modal');
  }

  addExpBtn.addEventListener('click', () => openExpEditor(null));
  expImage.addEventListener('input', () => {
    expImagePreview.src = expImage.value || 'assets/images/experience-placeholder.svg';
  });

  expImageFile.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      showToast('Mengunggah foto kegiatan...');
      const url = await uploadToStorage(file, 'experiences');
      expImage.value = url;
      expImagePreview.src = url;
      showToast('Foto kegiatan berhasil diunggah.');
    } catch (err) {
      showToast(`Gagal upload foto: ${err.message}`, 'error');
    } finally {
      expImageFile.value = '';
    }
  });

  expForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idVal = expId.value ? Number(expId.value) : null;
    const payload = {
      short_label: expShortLabel.value.trim(),
      type: expType.value,
      role: expRole.value.trim(),
      period: expPeriod.value.trim(),
      organization: expOrg.value.trim(),
      desc_text: expDesc.value.trim(),
      highlights: parseCsvList(expHighlights.value),
      image: expImage.value.trim(),
    };

    try {
      if (isDemoMode || !sb) {
        const localObj = {
          id: idVal || Date.now(),
          sort_order: idVal
            ? state.experiences.find((x) => x.id === idVal)?.sort_order || 1
            : state.experiences.length + 1,
          shortLabel: payload.short_label,
          type: payload.type,
          role: payload.role,
          period: payload.period,
          organization: payload.organization,
          desc: payload.desc_text,
          highlights: payload.highlights,
          image: payload.image,
        };
        if (idVal) {
          const idx = state.experiences.findIndex((x) => x.id === idVal);
          if (idx >= 0) state.experiences[idx] = localObj;
        } else {
          state.experiences.push(localObj);
        }
      } else if (idVal) {
        const { error } = await sb.from('portfolio_experiences').update(payload).eq('id', idVal);
        if (error) throw error;
        await loadAllData();
      } else {
        payload.sort_order = state.experiences.length + 1;
        const { error } = await sb.from('portfolio_experiences').insert(payload);
        if (error) throw error;
        await loadAllData();
      }

      closeModal('exp-editor-modal');
      renderAll();
      showToast('Pengalaman berhasil disimpan.');
    } catch (err) {
      showToast(`Gagal menyimpan: ${err.message}`, 'error');
    }
  });

  async function deleteExperience(exp) {
    if (!window.confirm(`Hapus pengalaman "${exp.organization}"?`)) return;
    try {
      if (isDemoMode || !sb) {
        state.experiences = state.experiences.filter((x) => x.id !== exp.id);
      } else {
        const { error } = await sb.from('portfolio_experiences').delete().eq('id', exp.id);
        if (error) throw error;
        await loadAllData();
      }
      renderAll();
      showToast('Pengalaman dihapus.');
    } catch (err) {
      showToast(`Gagal menghapus: ${err.message}`, 'error');
    }
  }

  /* ==========================================================================
   * GALLERY CRUD
   * ========================================================================== */
  function openGalleryEditor(item = null) {
    const isEdit = Boolean(item);
    galleryModalHeading.textContent = isEdit ? 'Edit Foto Galeri' : 'Tambah Foto Galeri';
    galId.value = isEdit ? item.id : '';
    galSrc.value = isEdit ? item.src : '';
    galImagePreview.src = isEdit ? item.src : 'assets/images/experience-placeholder.svg';
    galTitle.value = isEdit ? item.title : '';
    galYear.value = isEdit ? item.year : '2026';
    openModal('gallery-editor-modal');
  }

  addGalleryBtn.addEventListener('click', () => openGalleryEditor(null));
  galSrc.addEventListener('input', () => {
    galImagePreview.src = galSrc.value || 'assets/images/experience-placeholder.svg';
  });

  galImageFile.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      showToast('Mengunggah foto galeri...');
      const url = await uploadToStorage(file, 'gallery');
      galSrc.value = url;
      galImagePreview.src = url;
      showToast('Foto berhasil diunggah.');
    } catch (err) {
      showToast(`Gagal upload foto: ${err.message}`, 'error');
    } finally {
      galImageFile.value = '';
    }
  });

  galleryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idVal = galId.value ? Number(galId.value) : null;
    const payload = {
      src: galSrc.value.trim(),
      title: galTitle.value.trim(),
      year: galYear.value.trim(),
    };

    try {
      if (isDemoMode || !sb) {
        const localObj = {
          id: idVal || Date.now(),
          sort_order: idVal
            ? state.gallery.find((g) => g.id === idVal)?.sort_order || 1
            : state.gallery.length + 1,
          ...payload,
        };
        if (idVal) {
          const idx = state.gallery.findIndex((g) => g.id === idVal);
          if (idx >= 0) state.gallery[idx] = localObj;
        } else {
          state.gallery.push(localObj);
        }
      } else if (idVal) {
        const { error } = await sb.from('portfolio_gallery').update(payload).eq('id', idVal);
        if (error) throw error;
        await loadAllData();
      } else {
        payload.sort_order = state.gallery.length + 1;
        const { error } = await sb.from('portfolio_gallery').insert(payload);
        if (error) throw error;
        await loadAllData();
      }

      closeModal('gallery-editor-modal');
      renderAll();
      showToast('Foto galeri disimpan.');
    } catch (err) {
      showToast(`Gagal menyimpan: ${err.message}`, 'error');
    }
  });

  async function deleteGalleryItem(item) {
    if (!window.confirm(`Hapus foto "${item.title}" dari galeri?`)) return;
    try {
      if (isDemoMode || !sb) {
        state.gallery = state.gallery.filter((g) => g.id !== item.id);
      } else {
        const { error } = await sb.from('portfolio_gallery').delete().eq('id', item.id);
        if (error) throw error;
        await loadAllData();
      }
      renderAll();
      showToast('Foto galeri dihapus.');
    } catch (err) {
      showToast(`Gagal menghapus: ${err.message}`, 'error');
    }
  }

  /* ==========================================================================
   * PROFILE SAVE
   * ========================================================================== */
  profImage.addEventListener('input', () => {
    adminProfilePreview.src = profImage.value || 'assets/images/profile-placeholder.svg';
  });

  adminProfileFile.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      showToast('Mengunggah foto profil...');
      const url = await uploadToStorage(file, 'profile');
      profImage.value = url;
      adminProfilePreview.src = url;
      showToast('Foto profil berhasil diunggah.');
    } catch (err) {
      showToast(`Gagal upload foto profil: ${err.message}`, 'error');
    } finally {
      adminProfileFile.value = '';
    }
  });

  profileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      id: 1,
      profile_image: profImage.value.trim(),
      hero_eyebrow: profEyebrow.value.trim(),
      metric_campus: profCampus.value.trim(),
      metric_semester: profSemester.value.trim(),
      metric_projects: profProjects.value.trim(),
      hero_subtitle: profHeroSub.value.trim(),
      about_bio: profAboutBio.value.trim(),
      email: profEmail.value.trim(),
      github_url: profGithub.value.trim(),
      linkedin_url: profLinkedin.value.trim(),
      updated_at: new Date().toISOString(),
    };

    try {
      if (isDemoMode || !sb) {
        state.profile = payload;
      } else {
        const { error } = await sb.from('portfolio_profile').upsert(payload);
        if (error) throw error;
        await loadAllData();
      }
      renderProfileForm();
      showToast('Profil & kontak berhasil diperbarui.');
    } catch (err) {
      showToast(`Gagal menyimpan profil: ${err.message}`, 'error');
    }
  });

  /* ==========================================================================
   * AUTO-RESTORE SESSION JIKA SUDAH LOGIN SEBELUMNYA
   * ========================================================================== */
  async function initSession() {
    if (!sb) return;
    try {
      const { data } = await sb.auth.getSession();
      if (data && data.session && data.session.user) {
        await loadAllData();
        showDashboard(data.session.user.email);
      }
    } catch (err) {
      console.warn('Sesi login belum aktif:', err.message);
    }
  }

  initSession();
});
