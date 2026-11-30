/**
 * ============================================================================
 * PORTOFOLIO SALSABILLA DHEAWAN SHENZA — SCRIPT INTERAKTIF (Vanilla ES6+)
 * ============================================================================
 * Fitur:
 * 1. Membaca data awal dari DEFAULT_PORTFOLIO_DATA lalu sinkron live dari
 *    Supabase (jika sudah dikonfigurasi di js/supabase-config.js)
 * 2. Carousel proyek horizontal + filter kategori real-time
 * 3. Modal detail proyek dengan multi-slide gallery & tombol Proposal PDF
 * 4. Pengalaman & Kepanitiaan (tab horizontal) + Galeri Dokumentasi & Lightbox
 * 5. Scroll reveal, smooth anchor scroll (tanpa hash), & scrollspy navbar
 */

/* ============================================================================
 * 1. STATE DATA AWAL (FALLBACK AMAN DARI DEFAULT_PORTFOLIO_DATA)
 * ============================================================================ */
const fallbackData = window.DEFAULT_PORTFOLIO_DATA || {
  profile: {},
  projects: [],
  experiences: [],
  committeeGallery: [],
};

let projects = [...(fallbackData.projects || [])];
let experiences = [...(fallbackData.experiences || [])];
let committeeGallery = [...(fallbackData.committeeGallery || [])];

function mapProjectRow(row) {
  return {
    id: row.id,
    sort_order: row.sort_order ?? 0,
    title: row.title || '',
    category: row.category || 'Web Dev',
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
  };
}

function mapExperienceRow(row) {
  return {
    id: row.id,
    sort_order: row.sort_order ?? 0,
    shortLabel: row.short_label || row.organization || '',
    role: row.role || '',
    organization: row.organization || '',
    type: row.type || 'Kepanitiaan',
    period: row.period || '',
    image: row.image || 'assets/images/experience-placeholder.svg',
    desc: row.desc_text || '',
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
  };
}

function applyProfileToDOM(profile) {
  if (!profile) return;
  const heroEyebrow = document.getElementById('hero-eyebrow');
  const heroSubtitle = document.getElementById('hero-subtitle');
  const heroImg = document.getElementById('hero-profile-img');
  const aboutImg = document.getElementById('about-profile-img');
  const aboutBio = document.getElementById('about-bio-text');
  const mSem = document.getElementById('metric-semester');
  const mProj = document.getElementById('metric-projects');
  const mCamp = document.getElementById('metric-campus');
  const heroEmailBtn = document.getElementById('hero-email-btn');
  const emailLink = document.getElementById('contact-email-link');
  const emailText = document.getElementById('contact-email-text');
  const githubLink = document.getElementById('contact-github-link');
  const githubText = document.getElementById('contact-github-text');
  const linkedinLink = document.getElementById('contact-linkedin-link');
  const linkedinText = document.getElementById('contact-linkedin-text');

  if (heroEyebrow && profile.hero_eyebrow) heroEyebrow.textContent = profile.hero_eyebrow;
  if (heroSubtitle && profile.hero_subtitle) heroSubtitle.textContent = profile.hero_subtitle;
  if (profile.profile_image) {
    if (heroImg) heroImg.src = profile.profile_image;
    if (aboutImg) aboutImg.src = profile.profile_image;
  }
  if (aboutBio && profile.about_bio) aboutBio.textContent = profile.about_bio;
  if (mSem && profile.metric_semester) mSem.textContent = profile.metric_semester;
  if (mProj && profile.metric_projects) mProj.textContent = profile.metric_projects;
  if (mCamp && profile.metric_campus) mCamp.textContent = profile.metric_campus;

  if (profile.email) {
    const mailHref = `mailto:${profile.email}`;
    if (heroEmailBtn) heroEmailBtn.href = mailHref;
    if (emailLink) emailLink.href = mailHref;
    if (emailText) emailText.textContent = profile.email;
  }
  if (profile.github_url) {
    if (githubLink) githubLink.href = profile.github_url;
    if (githubText) githubText.textContent = profile.github_url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }
  if (profile.linkedin_url) {
    if (linkedinLink) linkedinLink.href = profile.linkedin_url;
    if (linkedinText) linkedinText.textContent = profile.linkedin_url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }
}

/* ============================================================================
 * 2. INISIALISASI DOM & STATE
 * ============================================================================ */
// Pastikan setiap kali halaman dimuat/di-refresh selalu mulai bersih dari paling atas
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  const siteHeader = document.getElementById('site-header');
  const projectsCarousel = document.getElementById('projects-carousel');
  const carouselStage = document.getElementById('carousel-stage');
  const carouselInfo = document.getElementById('carousel-info');
  const carouselDots = document.getElementById('carousel-dots');
  const carouselCounter = document.getElementById('carousel-counter');
  const carouselPrevBtn = document.getElementById('carousel-prev');
  const carouselNextBtn = document.getElementById('carousel-next');
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Elemen Modal & Galeri
  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalImage = document.getElementById('modal-image');
  const modalGalleryControls = document.getElementById('modal-gallery-controls');
  const galleryPrevBtn = document.getElementById('gallery-prev');
  const galleryNextBtn = document.getElementById('gallery-next');
  const galleryCaption = document.getElementById('gallery-caption');
  const galleryCounter = document.getElementById('gallery-counter');
  const modalThumbs = document.getElementById('modal-thumbs');
  const modalCategory = document.getElementById('modal-category');
  const modalCourse = document.getElementById('modal-course');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalRole = document.getElementById('modal-role');
  const modalTech = document.getElementById('modal-tech');
  const modalDocView = document.getElementById('modal-doc-view');
  const modalDocDownload = document.getElementById('modal-doc-download');
  const modalGithub = document.getElementById('modal-github');
  const modalDemo = document.getElementById('modal-demo');

  // Elemen Pengalaman & Kepanitiaan
  const experienceList = document.getElementById('experience-list');
  const experiencePreview = document.getElementById('experience-preview');
  const expFilterButtons = document.querySelectorAll('.exp-filter-btn');
  const expPrevBtn = document.getElementById('exp-prev');
  const expNextBtn = document.getElementById('exp-next');

  // Elemen Galeri Foto Kepanitiaan & Lightbox
  const docGalleryGrid = document.getElementById('doc-gallery-grid');
  const photoLightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxCloseBtn = document.getElementById('lightbox-close');
  const lightboxPrevBtn = document.getElementById('lightbox-prev');
  const lightboxNextBtn = document.getElementById('lightbox-next');

  // Elemen Navigasi Mobile, Scrollspy & Back-to-Top
  const navToggle = document.getElementById('nav-toggle');
  const mobileClose = document.getElementById('mobile-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const trackedSections = document.querySelectorAll('section[id="proyek"], section[id="keahlian"], section[id="pengalaman"], section[id="tentang"], section[id="kontak"]');
  const backToTopBtn = document.getElementById('back-to-top');

  let activeCategory = 'Semua';
  let filteredProjects = [...projects];
  let activeProjectIndex = 0;
  let lastFocusedElement = null;
  let currentGallery = [];
  let currentSlideIndex = 0;

  /* ==========================================================================
   * 3. CAROUSEL PROYEK HORIZONTAL (KE SAMPING ALA REFERENSI)
   * ========================================================================== */
  function getRelativeOffset(index, activeIndex, total) {
    let diff = index - activeIndex;
    if (total > 2) {
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
    }
    return diff;
  }

  function updateCarouselPositions() {
    const slides = carouselStage.querySelectorAll('.carousel-slide');
    const total = filteredProjects.length;

    slides.forEach((slide, idx) => {
      slide.classList.remove('is-active', 'is-next', 'is-prev', 'is-next-2', 'is-prev-2');
      const offset = getRelativeOffset(idx, activeProjectIndex, total);

      if (offset === 0) {
        slide.classList.add('is-active');
        slide.setAttribute('aria-current', 'true');
      } else {
        slide.removeAttribute('aria-current');
        if (offset === 1) slide.classList.add('is-next');
        else if (offset === -1) slide.classList.add('is-prev');
        else if (offset === 2) slide.classList.add('is-next-2');
        else if (offset === -2) slide.classList.add('is-prev-2');
      }
    });

    const activeProject = filteredProjects[activeProjectIndex];
    if (!activeProject) return;

    const techTagsMarkup = activeProject.tech
      .slice(0, 4)
      .map((item) => `<li class="tech-tag">${item}</li>`)
      .join('');

    carouselInfo.innerHTML = `
      <div class="carousel-info-meta">
        <span class="badge-category">${activeProject.category}</span>
        <span class="project-year">${activeProject.year}</span>
      </div>
      <h3 class="carousel-title">${activeProject.title}</h3>
      <p class="carousel-desc">${activeProject.shortDesc}</p>
      <ul class="carousel-tags" aria-label="Teknologi utama">
        ${techTagsMarkup}
      </ul>
      <button type="button" class="detail-btn" id="active-project-detail">
        <span>Lihat Detail</span>
        <span aria-hidden="true">&rarr;</span>
      </button>
    `;

    // Re-trigger animasi fade ringan pada info aktif
    carouselInfo.style.animation = 'none';
    void carouselInfo.offsetWidth;
    carouselInfo.style.animation = '';

    const detailBtn = document.getElementById('active-project-detail');
    if (detailBtn) {
      detailBtn.addEventListener('click', () => openProjectModal(activeProject.id));
    }

    // Perbarui dots & nomor counter
    const dots = carouselDots.querySelectorAll('.carousel-dot');
    dots.forEach((dot, idx) => {
      const isCurrent = idx === activeProjectIndex;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-selected', String(isCurrent));
    });

    const paddedCurrent = String(activeProjectIndex + 1).padStart(2, '0');
    const paddedTotal = String(total).padStart(2, '0');
    carouselCounter.textContent = `${paddedCurrent} / ${paddedTotal}`;
  }

  function goToProjectSlide(index) {
    const total = filteredProjects.length;
    if (total === 0) return;
    activeProjectIndex = (index + total) % total;
    updateCarouselPositions();
  }

  function renderProjects(category = 'Semua', animate = false) {
    filteredProjects =
      category === 'Semua'
        ? [...projects]
        : projects.filter((item) => item.category === category);

    // Default tampilkan Jambang Space atau item pertama yang rapi
    activeProjectIndex = 0;

    const updateDOM = () => {
      carouselStage.innerHTML = '';
      carouselDots.innerHTML = '';

      if (filteredProjects.length === 0) {
        carouselInfo.innerHTML =
          '<p class="section-lead">Belum ada proyek pada kategori ini.</p>';
        carouselPrevBtn.hidden = true;
        carouselNextBtn.hidden = true;
        carouselCounter.textContent = '';
        return;
      }

      const hasMultiple = filteredProjects.length > 1;
      carouselPrevBtn.hidden = !hasMultiple;
      carouselNextBtn.hidden = !hasMultiple;

      filteredProjects.forEach((project, idx) => {
        const slide = document.createElement('article');
        slide.className = 'carousel-slide';
        slide.dataset.projectId = project.id;
        slide.tabIndex = 0;
        slide.setAttribute('role', 'button');
        slide.setAttribute('aria-label', `Proyek ${project.title}`);
        slide.innerHTML = `
          <img
            src="${project.image}"
            alt="Pratinjau proyek ${project.title}"
            loading="lazy"
          />
        `;

        slide.addEventListener('click', () => {
          if (idx === activeProjectIndex) {
            openProjectModal(project.id);
          } else {
            goToProjectSlide(idx);
          }
        });

        slide.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (idx === activeProjectIndex) {
              openProjectModal(project.id);
            } else {
              goToProjectSlide(idx);
            }
          }
        });

        carouselStage.appendChild(slide);

        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Tampilkan ${project.title}`);
        dot.addEventListener('click', () => goToProjectSlide(idx));
        carouselDots.appendChild(dot);
      });

      updateCarouselPositions();
    };

    if (!animate) {
      updateDOM();
      return;
    }

    projectsCarousel.classList.add('is-filtering');
    window.setTimeout(() => {
      updateDOM();
      projectsCarousel.classList.remove('is-filtering');
    }, 170);
  }

  carouselPrevBtn.addEventListener('click', () => goToProjectSlide(activeProjectIndex - 1));
  carouselNextBtn.addEventListener('click', () => goToProjectSlide(activeProjectIndex + 1));

  // Dukungan swipe sentuh pada perangkat mobile
  let touchStartX = 0;
  carouselStage.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );

  carouselStage.addEventListener(
    'touchend',
    (e) => {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 45 && filteredProjects.length > 1) {
        if (deltaX < 0) goToProjectSlide(activeProjectIndex + 1);
        else goToProjectSlide(activeProjectIndex - 1);
      }
    },
    { passive: true }
  );

  // Event Listener Tombol Filter Kategori
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      if (selected === activeCategory) return;

      activeCategory = selected;
      filterButtons.forEach((button) => {
        const isCurrent = button === btn;
        button.classList.toggle('is-active', isCurrent);
        button.setAttribute('aria-pressed', String(isCurrent));
      });

      renderProjects(activeCategory, true);
    });
  });

  // Render awal seluruh 6 proyek ke carousel horizontal
  renderProjects('Semua', false);

  /* ==========================================================================
   * 3B. RENDER PENGALAMAN & KEPANITIAAN (RINGKAS · TAB HORIZONTAL)
   * ========================================================================== */
  let activeExpCategory = 'Semua';
  let filteredExperiences = [...experiences];
  let activeExpIndex = 0;

  function scrollExperienceTabIntoView(tabEl) {
    if (!experienceList || !tabEl) return;
    const listRect = experienceList.getBoundingClientRect();
    const tabRect = tabEl.getBoundingClientRect();
    const delta = tabRect.left - listRect.left - (listRect.width - tabRect.width) / 2;
    experienceList.scrollBy({ left: delta, behavior: 'smooth' });
  }

  function renderExperiencePreview(shouldScrollTab = false) {
    const exp = filteredExperiences[activeExpIndex];
    if (!exp || !experiencePreview) return;

    const tagsMarkup = exp.highlights
      .map((tag) => `<li class="skill-pill">${tag}</li>`)
      .join('');

    experiencePreview.innerHTML = `
      <div class="exp-preview-media">
        <img src="${exp.image}" alt="Dokumentasi ${exp.role} - ${exp.organization}" />
      </div>
      <div class="exp-preview-body">
        <div class="exp-preview-meta">
          <span class="badge-category">${exp.type}</span>
          <span class="project-year">${exp.period}</span>
        </div>
        <h3 class="exp-preview-title">${exp.role}</h3>
        <p class="exp-preview-org">${exp.organization}</p>
        <p class="exp-preview-desc">${exp.desc}</p>
        <ul class="exp-preview-tags" aria-label="Kontribusi utama">
          ${tagsMarkup}
        </ul>
      </div>
    `;

    experiencePreview.style.animation = 'none';
    void experiencePreview.offsetWidth;
    experiencePreview.style.animation = '';

    const items = experienceList.querySelectorAll('.exp-item');
    items.forEach((btn, idx) => {
      const isCurrent = idx === activeExpIndex;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
      if (isCurrent && shouldScrollTab) {
        // Hanya geser secara horizontal di dalam bar tab (tidak menggeser scroll halaman)
        scrollExperienceTabIntoView(btn);
      }
    });
  }

  function renderExperiences(category = 'Semua', shouldScrollTab = false) {
    if (!experienceList || !experiencePreview) return;

    filteredExperiences =
      category === 'Semua'
        ? [...experiences]
        : experiences.filter((item) => item.type === category);

    activeExpIndex = 0;
    experienceList.innerHTML = '';

    const hasMultiple = filteredExperiences.length > 1;
    if (expPrevBtn) expPrevBtn.hidden = !hasMultiple;
    if (expNextBtn) expNextBtn.hidden = !hasMultiple;

    if (filteredExperiences.length === 0) {
      experiencePreview.innerHTML =
        '<div class="exp-preview-body"><p class="section-lead">Belum ada pengalaman pada kategori ini.</p></div>';
      return;
    }

    filteredExperiences.forEach((exp, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'exp-item';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.innerHTML = `
        <span>${exp.shortLabel || exp.organization}</span>
        <span class="exp-item-year">${exp.period}</span>
      `;

      btn.addEventListener('click', () => {
        activeExpIndex = idx;
        renderExperiencePreview(true);
      });

      experienceList.appendChild(btn);
    });

    renderExperiencePreview(shouldScrollTab);
  }

  if (expPrevBtn) {
    expPrevBtn.addEventListener('click', () => {
      const total = filteredExperiences.length;
      if (total <= 1) return;
      activeExpIndex = (activeExpIndex - 1 + total) % total;
      renderExperiencePreview(true);
    });
  }

  if (expNextBtn) {
    expNextBtn.addEventListener('click', () => {
      const total = filteredExperiences.length;
      if (total <= 1) return;
      activeExpIndex = (activeExpIndex + 1) % total;
      renderExperiencePreview(true);
    });
  }

  expFilterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.expFilter;
      if (selected === activeExpCategory) return;

      activeExpCategory = selected;
      expFilterButtons.forEach((button) => {
        const isCurrent = button === btn;
        button.classList.toggle('is-active', isCurrent);
        button.setAttribute('aria-pressed', String(isCurrent));
      });

      renderExperiences(activeExpCategory, true);
    });
  });

  renderExperiences('Semua', false);

  /* ==========================================================================
   * 3C. GALERI KUMPULAN FOTO KEPANITIAAN & LIGHTBOX POP-UP (READ-ONLY PUBLIK)
   * ========================================================================== */
  let lightboxIndex = 0;

  function updateLightboxSlide(index) {
    if (!committeeGallery.length) return;
    lightboxIndex = (index + committeeGallery.length) % committeeGallery.length;
    const item = committeeGallery[lightboxIndex];

    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = item.year ? `${item.title} (${item.year})` : item.title;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${committeeGallery.length}`;
  }

  function openLightbox(index) {
    if (!photoLightbox) return;
    lastFocusedElement = document.activeElement;
    updateLightboxSlide(index);
    photoLightbox.classList.add('is-open');
    photoLightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    window.setTimeout(() => lightboxCloseBtn && lightboxCloseBtn.focus(), 40);
  }

  function closeLightbox() {
    if (!photoLightbox || !photoLightbox.classList.contains('is-open')) return;
    photoLightbox.classList.remove('is-open');
    photoLightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function renderCommitteeGallery() {
    if (!docGalleryGrid) return;
    docGalleryGrid.innerHTML = '';

    committeeGallery.forEach((photo, idx) => {
      const card = document.createElement('div');
      card.className = 'doc-photo-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Perbesar foto ${photo.title}`);

      card.innerHTML = `
        <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
        <div class="doc-photo-caption">
          <span>${photo.title}</span>
          ${photo.year ? `<span class="doc-photo-year">${photo.year}</span>` : ''}
        </div>
      `;

      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      docGalleryGrid.appendChild(card);
    });
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', () => updateLightboxSlide(lightboxIndex - 1));
  if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', () => updateLightboxSlide(lightboxIndex + 1));
  if (photoLightbox) {
    photoLightbox.addEventListener('click', (e) => {
      if (e.target === photoLightbox) closeLightbox();
    });
  }

  renderCommitteeGallery();

  /* ==========================================================================
   * 3D. SINKRONISASI DATA LIVE DARI SUPABASE (JIKA SUDAH DIKONFIGURASI)
   * ========================================================================== */
  async function syncFromSupabase() {
    if (typeof window.createPortfolioSupabaseClient !== 'function') return;
    const sb = window.createPortfolioSupabaseClient();
    if (!sb) return;

    try {
      const [profileRes, projectsRes, expRes, galleryRes] = await Promise.all([
        sb.from('portfolio_profile').select('*').eq('id', 1).maybeSingle(),
        sb.from('portfolio_projects').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
        sb.from('portfolio_experiences').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
        sb.from('portfolio_gallery').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
      ]);

      if (!profileRes.error && profileRes.data) {
        applyProfileToDOM(profileRes.data);
      }

      if (!projectsRes.error && Array.isArray(projectsRes.data) && projectsRes.data.length > 0) {
        projects = projectsRes.data.map(mapProjectRow);
        renderProjects(activeCategory, false);
      }

      if (!expRes.error && Array.isArray(expRes.data) && expRes.data.length > 0) {
        experiences = expRes.data.map(mapExperienceRow);
        renderExperiences(activeExpCategory, false);
      }

      if (!galleryRes.error && Array.isArray(galleryRes.data) && galleryRes.data.length > 0) {
        committeeGallery = galleryRes.data.map((row) => ({
          id: row.id,
          src: row.src,
          title: row.title,
          year: row.year || '',
        }));
        renderCommitteeGallery();
      }
    } catch (err) {
      // Fallback aman tetap memakai data bawaan jika koneksi offline/terputus
      console.warn('Menggunakan data bawaan portofolio:', err.message);
    }
  }

  syncFromSupabase();

  /* ==========================================================================
   * 4. MODAL DETAIL PROYEK & GALERI SCREENSHOT
   * ========================================================================== */
  function updateModalSlide(index) {
    if (!currentGallery.length) return;
    currentSlideIndex = (index + currentGallery.length) % currentGallery.length;
    const activeSlide = currentGallery[currentSlideIndex];

    modalImage.src = activeSlide.src;
    modalImage.alt = activeSlide.caption;

    if (currentGallery.length > 1) {
      galleryCaption.textContent = activeSlide.caption;
      galleryCounter.textContent = `${currentSlideIndex + 1} / ${currentGallery.length}`;

      const thumbButtons = modalThumbs.querySelectorAll('.modal-thumb-btn');
      thumbButtons.forEach((btn, idx) => {
        const isCurrent = idx === currentSlideIndex;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });
    }
  }

  function renderModalGallery(project) {
    currentGallery =
      Array.isArray(project.gallery) && project.gallery.length > 0
        ? project.gallery
        : [{ src: project.image, caption: `Pratinjau proyek ${project.title}` }];

    currentSlideIndex = 0;
    const hasMultiple = currentGallery.length > 1;

    modalGalleryControls.hidden = !hasMultiple;
    modalThumbs.hidden = !hasMultiple;
    modalThumbs.innerHTML = '';

    if (hasMultiple) {
      currentGallery.forEach((item, idx) => {
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = 'modal-thumb-btn';
        thumbBtn.setAttribute('role', 'tab');
        thumbBtn.setAttribute('aria-label', `Tampilkan ${item.caption}`);
        thumbBtn.innerHTML = `<img src="${item.src}" alt="${item.caption}" loading="lazy" />`;
        thumbBtn.addEventListener('click', () => updateModalSlide(idx));
        modalThumbs.appendChild(thumbBtn);
      });
    }

    updateModalSlide(0);
  }

  galleryPrevBtn.addEventListener('click', () => updateModalSlide(currentSlideIndex - 1));
  galleryNextBtn.addEventListener('click', () => updateModalSlide(currentSlideIndex + 1));

  function openProjectModal(projectId) {
    const project = projects.find((item) => item.id === Number(projectId));
    if (!project) return;

    lastFocusedElement = document.activeElement;

    renderModalGallery(project);
    modalCategory.textContent = project.category;
    modalCourse.textContent = `${project.course} · ${project.year}`;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.fullDesc;
    modalRole.textContent = project.role;

    modalTech.innerHTML = project.tech
      .map((tech) => `<li class="skill-pill">${tech}</li>`)
      .join('');

    // Atur tombol Proposal PDF (jika proyek memiliki file dokumen)
    const hasDoc = Boolean(project.docUrl);
    modalDocView.hidden = !hasDoc;
    modalDocDownload.hidden = !hasDoc;
    if (hasDoc) {
      modalDocView.href = project.docUrl;
      modalDocDownload.href = project.docUrl;
      modalDocDownload.setAttribute(
        'download',
        project.docDownloadName || 'Proposal-Proyek.pdf'
      );
    }

    // Atur tombol GitHub & Live Demo secara dinamis
    const hasGithub = Boolean(project.githubUrl);
    modalGithub.hidden = !hasGithub;
    if (hasGithub) {
      modalGithub.href = project.githubUrl;
      // Jika sudah ada tombol utama Proposal PDF, jadikan GitHub tombol sekunder agar hierarki visual rapi
      modalGithub.classList.toggle('btn-primary', !hasDoc);
      modalGithub.classList.toggle('btn-secondary', hasDoc);
    }

    const hasDemo = Boolean(project.demoUrl);
    modalDemo.hidden = !hasDemo;
    if (hasDemo) {
      modalDemo.href = project.demoUrl;
    }

    modalOverlay.classList.add('is-open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    // Pindahkan fokus ke tombol tutup demi aksesibilitas keyboard
    window.setTimeout(() => modalCloseBtn.focus(), 50);
  }

  function closeProjectModal() {
    if (!modalOverlay.classList.contains('is-open')) return;

    modalOverlay.classList.remove('is-open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  modalCloseBtn.addEventListener('click', closeProjectModal);

  // Tutup modal ketika klik area luar (backdrop)
  modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
      closeProjectModal();
    }
  });

  /* ==========================================================================
   * 5. MOBILE NAVIGATION DRAWER
   * ========================================================================== */
  function openMobileMenu() {
    mobileDrawer.classList.add('is-open');
    mobileBackdrop.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileBackdrop.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeMobileMenu() {
    if (!mobileDrawer.classList.contains('is-open')) return;
    mobileDrawer.classList.remove('is-open');
    mobileBackdrop.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileBackdrop.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  navToggle.addEventListener('click', openMobileMenu);
  mobileClose.addEventListener('click', closeMobileMenu);
  mobileBackdrop.addEventListener('click', closeMobileMenu);
  mobileNavLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));

  // Navigasi keyboard untuk lightbox, modal (Escape, Panah Kiri/Kanan) & mobile menu
  document.addEventListener('keydown', (event) => {
    if (photoLightbox && photoLightbox.classList.contains('is-open')) {
      if (event.key === 'Escape') closeLightbox();
      else if (event.key === 'ArrowRight') updateLightboxSlide(lightboxIndex + 1);
      else if (event.key === 'ArrowLeft') updateLightboxSlide(lightboxIndex - 1);
      return;
    }

    if (event.key === 'Escape') {
      if (modalOverlay.classList.contains('is-open')) {
        closeProjectModal();
      } else if (mobileDrawer.classList.contains('is-open')) {
        closeMobileMenu();
      }
    } else if (modalOverlay.classList.contains('is-open') && currentGallery.length > 1) {
      if (event.key === 'ArrowRight') {
        updateModalSlide(currentSlideIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        updateModalSlide(currentSlideIndex - 1);
      }
    }
  });

  /* ==========================================================================
   * 6. SMOOTH ANCHOR SCROLL (TANPA HASH), STICKY HEADER & ACTIVE LINK SCROLLSPY
   * ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href').slice(1);
      if (!targetId) return;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      event.preventDefault();
      if (targetId === 'beranda') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });
  });

  function updateActiveNav() {
    const scrollY = window.scrollY;
    siteHeader.classList.toggle('is-scrolled', scrollY > 24);
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollY > 420);
    }

    let currentSectionId = '';
    const scrollMarker = scrollY + 180;

    trackedSections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollMarker >= sectionTop && scrollMarker < sectionTop + sectionHeight) {
        currentSectionId = section.id;
      }
    });

    // Jika sudah mendekati bagian paling bawah halaman, aktifkan "kontak"
    const nearBottom =
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom) {
      currentSectionId = 'kontak';
    }

    allNavLinks.forEach((link) => {
      const isMatch = link.dataset.section === currentSectionId;
      link.classList.toggle('is-active', isMatch);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ==========================================================================
   * 7. SCROLL REVEAL ANIMATION (IntersectionObserver)
   * ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback untuk browser lama
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
