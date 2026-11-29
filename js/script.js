/**
 * ============================================================================
 * PORTOFOLIO SALSABILLA DHEAWAN SHENZA — SCRIPT INTERAKTIF (Vanilla ES6+)
 * ============================================================================
 * Fitur:
 * 1. Data 6 proyek tersimpan rapi di array `projects` (mudah diedit/diperbarui)
 * 2. Render kartu proyek dinamis ke DOM
 * 3. Filter kategori proyek real-time dengan transisi halus
 * 4. Modal detail proyek (tutup via tombol X, backdrop, dan tombol Escape)
 * 5. Scroll reveal animation menggunakan IntersectionObserver
 * 6. Active link highlight pada navbar sesuai posisi scroll
 * 7. Mobile navigation drawer toggle
 */

/* ============================================================================
 * 1. DATA PROYEK (EDIT DESKRIPSI, FOTO, DAN LINK GITHUB/DEMO DI SINI)
 * ============================================================================
 * Kategori valid untuk filter:
 * - "Web Dev"
 * - "Data"
 * - "UI/UX"
 * - "Game & Animasi"
 */
const projects = [
  {
    id: 1,
    title: 'Bengkel Pemrograman Framework 1',
    category: 'Web Dev',
    course: 'Mata Kuliah Inti · Web Architecture',
    year: '2025',
    image: 'assets/images/project-framework-1.svg', // Ganti dengan screenshot proyek Anda di assets/images/
    shortDesc:
      'Aplikasi web manajemen layanan dan data operasional berbasis arsitektur MVC dengan autentikasi multi-peran yang rapi.',
    fullDesc:
      'Pengembangan aplikasi web terstruktur menggunakan arsitektur Model-View-Controller (MVC) untuk mengelola data pengguna, transaksi, dan pelaporan operasional secara terpusat. Dilengkapi validasi formulir server-side, autentikasi berbasis peran (Admin & Pengguna), serta antarmuka yang bersih dan responsif.',
    role:
      'Fullstack Developer — merancang skema basis data relasional, mengimplementasikan modul CRUD, autentikasi pengguna, serta menyusun tampilan Blade/template responsif.',
    tech: ['Laravel', 'PHP', 'MySQL', 'HTML5 & CSS3', 'MVC Pattern'],
    githubUrl: 'https://github.com/salsabilladheawan4/bengkel-framework-1', // Ganti link repo GitHub
    demoUrl: 'https://demo.example.com/bengkel-framework-1', // Ganti link Live Demo
  },
  {
    id: 2,
    title: 'Bengkel Pemrograman Framework 2 — Jambang Space',
    category: 'Web Dev',
    course: 'Mata Kuliah Lanjutan · Web Operasional Kafe',
    year: '2026',
    image: 'assets/images/jambang-space/jambang-hero.jpg',
    // Galeri multi-screenshot (tampil otomatis sebagai carousel di dalam modal detail)
    gallery: [
      {
        src: 'assets/images/jambang-space/jambang-hero.jpg',
        caption: 'Landing Page — Jambang Space Pekanbaru',
      },
      {
        src: 'assets/images/jambang-space/jambang-login.jpg',
        caption: 'Halaman Login — Mulai Shift Kerja',
      },
      {
        src: 'assets/images/jambang-space/jambang-dashboard.png',
        caption: 'Dashboard Admin — Statistik Penjualan & Skor Layanan',
      },
      {
        src: 'assets/images/jambang-space/jambang-menu.png',
        caption: 'Manajemen Daftar Menu (CRUD & Pencarian)',
      },
      {
        src: 'assets/images/jambang-space/jambang-laporan.png',
        caption: 'Laporan & Aktivitas — Penjualan & Belanja Staf',
      },
    ],
    shortDesc:
      'Aplikasi web manajemen operasional kafe berbasis RBAC yang mengotomatisasi POS kasir, stok bahan baku berbasis resep, serta laporan pendapatan & laba-rugi real-time.',
    fullDesc:
      'Aplikasi web manajemen operasional kafe berbasis Role-Based Access Control (RBAC) yang mengotomatisasi alur kasir (POS), penghitungan transaksi, pemotongan stok bahan baku berbasis resep, serta pemantauan laporan pendapatan dan laba-rugi secara real-time bagi Owner dan Staff. Dilengkapi halaman publik Jambang Space Pekanbaru, login shift kerja, dashboard analitik performa, manajemen daftar menu, serta pencatatan laporan penjualan masuk dan belanja staf keluar.',
    role:
      'Fullstack Web Developer — merancang dan membangun sistem operasional kafe berbasis RBAC untuk Owner & Staff, mencakup alur POS kasir, pemotongan stok berbasis resep, manajemen menu, dashboard analitik, dan laporan pendapatan/laba-rugi real-time.',
    tech: ['RBAC', 'POS System', 'Inventory & Recipe', 'Dashboard Analytics', 'Vercel'],
    githubUrl: 'https://github.com/salsabilladheawan4/jambang-space', // Ganti dengan link repo GitHub Anda jika berbeda
    demoUrl: 'https://jambangspace.vercel.app/',
  },
  {
    id: 3,
    title: 'Data Warehouse',
    category: 'Data',
    course: 'Mata Kuliah · Data Engineering & BI',
    year: '2025',
    image: 'assets/images/project-data-warehouse.svg', // Ganti dengan screenshot proyek Anda di assets/images/
    shortDesc:
      'Perancangan arsitektur Star Schema, alur ETL otomatis, serta dashboard Business Intelligence untuk analisis tren historis.',
    fullDesc:
      'Membangun solusi Data Warehouse end-to-end mulai dari analisis kebutuhan bisnis, pemodelan dimensional (Fact & Dimension Tables dalam Star Schema), proses Extract-Transform-Load (ETL) untuk membersihkan data dari berbagai sumber OLTP, hingga penyajian dashboard analitik interaktif guna mendukung pengambilan keputusan strategis.',
    role:
      'Data Engineer & Analyst — merancang skema dimensional, membuat pipeline ETL terjadwal, melakukan validasi kualitas data, dan menyusun visualisasi KPI.',
    tech: ['SQL', 'Star Schema', 'ETL Pipeline', 'Pentaho Data Integration', 'Power BI'],
    githubUrl: 'https://github.com/salsabilladheawan4/data-warehouse-project', // Ganti link repo GitHub
    demoUrl: 'https://demo.example.com/data-warehouse', // Ganti link Live Demo / Dashboard
  },
  {
    id: 4,
    title: 'Interaksi Manusia dan Komputer',
    category: 'UI/UX',
    course: 'Mata Kuliah · Human-Computer Interaction',
    year: '2025',
    image: 'assets/images/project-imk.svg', // Ganti dengan screenshot proyek Anda di assets/images/
    shortDesc:
      'Riset pengguna, perancangan design system, dan prototipe aplikasi mobile interaktif yang diuji melalui usability testing.',
    fullDesc:
      'Studi kasus perancangan ulang pengalaman pengguna (UX) dengan pendekatan Design Thinking. Proses dimulai dari wawancara pengguna, penyusunan persona dan user journey map, pembuatan wireframe low-fidelity hingga prototipe high-fidelity di Figma, lalu dievaluasi menggunakan metode System Usability Scale (SUS) untuk memastikan alur yang intuitif.',
    role:
      'UI/UX Designer & Researcher — memimpin riset pengguna, membangun komponen design system, merancang prototipe interaktif, serta menganalisis hasil usability testing.',
    tech: ['Figma', 'Design Thinking', 'Wireframing', 'Prototyping', 'Usability Testing'],
    githubUrl: 'https://github.com/salsabilladheawan4/imk-uiux-case-study', // Ganti link repo / dokumentasi
    demoUrl: 'https://www.figma.com/', // Ganti link prototipe Figma
  },
  {
    id: 5,
    title: 'Animasi Komputer 1',
    category: 'Game & Animasi',
    course: 'Mata Kuliah · Multimedia & Motion',
    year: '2025',
    image: 'assets/images/project-animasi.svg', // Ganti dengan screenshot proyek Anda di assets/images/
    shortDesc:
      'Karya animasi pendek yang menerapkan 12 prinsip dasar animasi, rigging karakter, tata cahaya, dan komposisi sinematik.',
    fullDesc:
      'Produksi animasi komputer pendek mulai dari tahap pra-produksi (konsep cerita, storyboard, dan desain karakter), pemodelan serta rigging sederhana, pengaturan keyframe dengan prinsip squash-and-stretch serta anticipation, hingga rendering akhir dengan pencahayaan lembut dan harmonisasi warna.',
    role:
      '3D/2D Animator — menyusun storyboard, membuat aset visual dan rigging dasar, mengatur keyframe animasi, serta melakukan tahap lighting dan rendering.',
    tech: ['Blender', 'Keyframe Animation', 'Storyboarding', 'Lighting & Render', 'Motion Design'],
    githubUrl: 'https://github.com/salsabilladheawan4/animasi-komputer-1', // Ganti link repo / dokumentasi aset
    demoUrl: 'https://demo.example.com/animasi-komputer-1', // Ganti link video preview
  },
  {
    id: 6,
    title: 'Pengembangan Permainan — Cahaya di Balik Jendela',
    category: 'Game & Animasi',
    course: 'Pengembangan Permainan · Kelompok 6 (2 TI E)',
    year: '2026',
    image: 'assets/images/cahaya-jendela/scene-pendopo-tamansiswa.jpg',
    gallery: [
      {
        src: 'assets/images/cahaya-jendela/scene-pendopo-tamansiswa.jpg',
        caption: 'Halaman Taman Siswa — Pertemuan Pemuda & Misi Pendidikan (SDG 4)',
      },
      {
        src: 'assets/images/cahaya-jendela/scene-dalem-jayadipuran.jpg',
        caption: 'Dalem Jayadipuran — Pusat Pemikiran & Awal Perjuangan Ki Hadjar',
      },
      {
        src: 'assets/images/cahaya-jendela/scene-inspektur-belanda.jpg',
        caption: 'Kantor Inspektur Belanda — Konfrontasi Ordonansi Sekolah Liar',
      },
    ],
    shortDesc:
      'Game edukasi sejarah 2D RPG petualangan naratif tentang perjuangan Ki Hadjar Dewantara mendirikan Taman Siswa melawan diskriminasi pendidikan kolonial.',
    fullDesc:
      'Cahaya di Balik Jendela adalah game edukasi sejarah bergenre RPG, Adventure, dan Educational (Story-Driven) berbasis RPG Maker MV yang mengangkat perjuangan Ki Hadjar Dewantara dalam mendirikan Taman Siswa di Yogyakarta di tengah tekanan pemerintah kolonial Belanda. Pemain menjelajahi 4 peta utama — Dalem Jayadipuran, Jalanan Yogyakarta, Halaman Taman Siswa, hingga Kantor Inspektur Belanda — sambil berinteraksi dengan NPC warga dan pemuda, mengumpulkan poin Wisdom, menyaksikan cuplikan video dokumenter pidato bersejarah dengan sistem switch otomatis, serta menghadapi konfrontasi Ordonansi Sekolah Liar yang mencerminkan nilai SDG 4 (Pendidikan Berkualitas) dan SDG 10 (Mengurangi Kesenjangan).',
    role:
      'Game Developer & Narrative Designer (Kelompok 6) — merancang alur cerita naratif, membangun 4 peta eksplorasi beserta karakter dan NPC di RPG Maker MV, mengatur logika event/switch serta cutscene video sejarah, dan menyusun dokumen proposal game.',
    tech: ['RPG Maker MV', '2D Story-Driven RPG', 'Event & Switch System', 'Level & Map Design', 'SDG 4 & 10'],
    docUrl: 'assets/docs/Proposal-Game-Cahaya-di-Balik-Jendela.pdf',
    docDownloadName: 'Proposal-Game-Cahaya-di-Balik-Jendela.pdf',
    githubUrl: 'https://github.com/salsabilladheawan4/cahaya-di-balik-jendela', // Ganti link repo GitHub jika ada
    demoUrl: '',
  },
];

/* ============================================================================
 * 1B. DATA PENGALAMAN & KEPANITIAAN (EDIT JABATAN, TAHUN, & FOTO DI SINI)
 * ============================================================================
 * Kategori valid untuk filter:
 * - "Kepanitiaan"
 * - "Konferensi"
 */
const experiences = [
  {
    id: 1,
    shortLabel: 'ISO PCR',
    role: 'Divisi Tugas (Task Division)',
    organization: 'Informative Study Orientation (ISO) PCR 2026',
    type: 'Kepanitiaan',
    period: '2026',
    image: 'assets/images/experiences/iso-pcr-2026.jpg',
    desc:
      'Merancang dan mengimplementasikan berbagai bentuk tugas bagi mahasiswa baru selama rangkaian Informative Study Orientation (ISO) PCR 2026. Memastikan setiap tugas bersifat edukatif, membangun karakter, serta mendukung pemahaman mahasiswa baru terhadap kehidupan perkuliahan.',
    highlights: ['Divisi Tugas', 'Orientasi Mahasiswa', 'Pengembangan Karakter'],
  },
  {
    id: 2,
    shortLabel: 'Sidang Terbuka Senat',
    role: 'Divisi Acara',
    organization: 'Sidang Terbuka Senat — Pelantikan Mahasiswa Baru PCR',
    type: 'Kepanitiaan',
    period: '2025',
    image: 'assets/images/experiences/sidang-terbuka-senat.jpg',
    desc:
      'Bertugas pada Divisi Acara dalam rangkaian Sidang Terbuka Senat pelantikan mahasiswa baru Politeknik Caltex Riau. Mengatur rundown kegiatan, berkoordinasi dengan panitia lintas divisi, serta memastikan jalannya prosesi pelantikan berlangsung tertib dan khidmat.',
    highlights: ['Divisi Acara', 'Manajemen Rundown', 'Pelantikan Maba'],
  },
  {
    id: 3,
    shortLabel: 'Goes To School',
    role: 'Anggota Tim Wilayah Kota Solok, Sumatera Barat',
    organization: 'Goes To School (GTS) — Politeknik Caltex Riau',
    type: 'Kepanitiaan',
    period: '2025',
    image: 'assets/images/experiences/goes-to-school.jpg',
    desc:
      'Terlibat aktif dalam perencanaan dan pelaksanaan roadshow promosi kampus ke berbagai SMA/SMK di wilayah Kota Solok, Sumatera Barat. Berperan sebagai perwakilan wilayah dan duta kampus untuk memperkenalkan profil Politeknik Caltex Riau serta program-program studinya kepada calon mahasiswa baru.',
    highlights: ['Roadshow SMA/SMK', 'Duta Kampus', 'Kota Solok, Sumbar'],
  },
  {
    id: 4,
    shortLabel: 'Ideathon X Impact',
    role: 'Panitia Pelaksana',
    organization: 'Ideathon X Impact — Kolaborasi KEMENKRAF & KEMENLU',
    type: 'Kepanitiaan',
    period: '2025',
    image: 'assets/images/experiences/ideathon-x-impact.jpg',
    desc:
      'Kolaborasi program kerja antara KEMENKRAF (Kementerian Ekonomi Kreatif) dan KEMENLU (Kementerian Luar Kampus) berupa lomba proposal ide kewirausahaan yang diharapkan mampu memberikan dampak nyata bagi mahasiswa untuk memulai maupun mengembangkan usahanya.',
    highlights: ['KEMENKRAF × KEMENLU', 'Lomba Proposal', 'Kewirausahaan'],
  },
  {
    id: 5,
    shortLabel: 'ITO 13 × FEST',
    role: 'Panitia Pelaksana',
    organization: 'ITO 13 × FEST (Information Technology Olympiad) — ITSA',
    type: 'Kepanitiaan',
    period: '2025',
    image: 'assets/images/experiences/ito-itsa.jpg',
    desc:
      'Kegiatan tahunan yang diselenggarakan oleh ITSA (Information Technology Student Association) Politeknik Caltex Riau yang menghadirkan beragam cabang perlombaan teknologi informasi guna mewadahi inovasi dan kompetensi mahasiswa maupun pelajar.',
    highlights: ['ITO 13 × FEST', 'Acara Tahunan', 'Kompetisi TI'],
  },
  {
    id: 6,
    shortLabel: 'Cisco Conference',
    role: 'Panitia — Cisco Networking Academy',
    organization: 'Cisco Conference (NetAcad) — Politeknik Caltex Riau',
    type: 'Konferensi',
    period: '2025',
    image: 'assets/images/experiences/cisco-conference.jpg',
    desc:
      'Acara tahunan yang diselenggarakan oleh Cisco Networking Academy (NetAcad) yang dihadiri para instruktur, akademisi, dan praktisi teknologi dari seluruh Indonesia untuk berbagi informasi, pembaruan kurikulum jaringan, serta strategi pengembangan talenta digital guna memperluas wawasan dan jejaring profesional.',
    highlights: ['Cisco NetAcad', 'Kurikulum Jaringan', 'Talenta Digital'],
  },
];

/* ============================================================================
 * 1C. GALERI KUMPULAN FOTO KEPANITIAAN (TAMBAH FOTO BARU DI SINI)
 * ============================================================================ */
const committeeGallery = [
  {
    src: 'assets/images/experiences/iso-pcr-2026.jpg',
    title: 'ISO PCR 2026 — Divisi Tugas',
    year: '2026',
  },
  {
    src: 'assets/images/experiences/sidang-terbuka-senat.jpg',
    title: 'Sidang Terbuka Senat — Pelantikan Maba PCR',
    year: '2025',
  },
  {
    src: 'assets/images/experiences/goes-to-school.jpg',
    title: 'Goes To School — Politeknik Caltex Riau',
    year: '2025',
  },
  {
    src: 'assets/images/experiences/ideathon-x-impact.jpg',
    title: 'Ideathon X Impact — KEMENKRAF × KEMENLU',
    year: '2025',
  },
  {
    src: 'assets/images/experiences/ito-itsa.jpg',
    title: 'ITO 13 × FEST',
    year: '2025',
  },
  {
    src: 'assets/images/experiences/cisco-conference.jpg',
    title: 'Cisco Conference (NetAcad) — PCR',
    year: '2025',
  },
];

/* ============================================================================
 * 2. INISIALISASI DOM & STATE
 * ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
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

  // Elemen Upload Foto Profil & Pengalaman
  const heroProfileImg = document.getElementById('hero-profile-img');
  const aboutProfileImg = document.getElementById('about-profile-img');
  const profilePhotoInput = document.getElementById('profile-photo-input');
  const experienceList = document.getElementById('experience-list');
  const experiencePreview = document.getElementById('experience-preview');
  const expFilterButtons = document.querySelectorAll('.exp-filter-btn');
  const expPrevBtn = document.getElementById('exp-prev');
  const expNextBtn = document.getElementById('exp-next');

  // Elemen Galeri Foto Kepanitiaan & Lightbox
  const docGalleryGrid = document.getElementById('doc-gallery-grid');
  const docGalleryPrevBtn = document.getElementById('doc-gallery-prev');
  const docGalleryNextBtn = document.getElementById('doc-gallery-next');
  const docGalleryInput = document.getElementById('doc-gallery-input');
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
   * 3B. UTILITAS UPLOAD FOTO DARI PERANGKAT (KOMPRESI + LOCALSTORAGE)
   * ========================================================================== */
  const STORAGE_PROFILE_KEY = 'salsabilla_custom_profile_photo';
  const STORAGE_EXP_PREFIX = 'salsabilla_custom_exp_photo_';

  function compressImageFile(file, maxWidth = 1100, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Format gambar tidak valid.'));
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Abaikan jika penyimpanan browser penuh
    }
  }

  function safeStorageRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Abaikan
    }
  }

  // Terapkan foto profil tersimpan jika ada
  const savedProfilePhoto = safeStorageGet(STORAGE_PROFILE_KEY);
  if (savedProfilePhoto) {
    if (heroProfileImg) heroProfileImg.src = savedProfilePhoto;
    if (aboutProfileImg) aboutProfileImg.src = savedProfilePhoto;
  }

  if (profilePhotoInput) {
    profilePhotoInput.addEventListener('change', async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file, 900, 0.86);
        if (heroProfileImg) heroProfileImg.src = dataUrl;
        if (aboutProfileImg) aboutProfileImg.src = dataUrl;
        safeStorageSet(STORAGE_PROFILE_KEY, dataUrl);
      } catch (err) {
        console.error(err);
      } finally {
        profilePhotoInput.value = '';
      }
    });
  }

  /* ==========================================================================
   * 3C. RENDER PENGALAMAN & KEPANITIAAN (RINGKAS · TAB HORIZONTAL + UPLOAD)
   * ========================================================================== */
  let activeExpCategory = 'Semua';
  let filteredExperiences = [...experiences];
  let activeExpIndex = 0;

  function renderExperiencePreview() {
    const exp = filteredExperiences[activeExpIndex];
    if (!exp || !experiencePreview) return;

    const customPhoto = safeStorageGet(`${STORAGE_EXP_PREFIX}${exp.id}`);
    const displayImage = customPhoto || exp.image;

    const tagsMarkup = exp.highlights
      .map((tag) => `<li class="skill-pill">${tag}</li>`)
      .join('');

    experiencePreview.innerHTML = `
      <div class="exp-preview-media">
        <img src="${displayImage}" alt="Dokumentasi ${exp.role} - ${exp.organization}" />
        ${
          customPhoto
            ? '<button type="button" class="photo-reset-btn" id="exp-photo-reset" aria-label="Kembalikan gambar bawaan">Reset</button>'
            : ''
        }
        <label class="photo-upload-pill" title="Upload foto atau sertifikat dari perangkat Anda">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
          <span>Upload Foto</span>
          <input type="file" id="exp-photo-input" accept="image/*" hidden />
        </label>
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

    // Listener Upload Foto Kegiatan
    const expPhotoInput = document.getElementById('exp-photo-input');
    if (expPhotoInput) {
      expPhotoInput.addEventListener('change', async (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, 1100, 0.84);
          safeStorageSet(`${STORAGE_EXP_PREFIX}${exp.id}`, dataUrl);
          renderExperiencePreview();
        } catch (err) {
          console.error(err);
        }
      });
    }

    // Listener Reset Foto Kegiatan
    const expPhotoReset = document.getElementById('exp-photo-reset');
    if (expPhotoReset) {
      expPhotoReset.addEventListener('click', () => {
        safeStorageRemove(`${STORAGE_EXP_PREFIX}${exp.id}`);
        renderExperiencePreview();
      });
    }

    const items = experienceList.querySelectorAll('.exp-item');
    items.forEach((btn, idx) => {
      const isCurrent = idx === activeExpIndex;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
      if (isCurrent) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }
    });
  }

  function renderExperiences(category = 'Semua') {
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
        renderExperiencePreview();
      });

      experienceList.appendChild(btn);
    });

    renderExperiencePreview();
  }

  if (expPrevBtn) {
    expPrevBtn.addEventListener('click', () => {
      const total = filteredExperiences.length;
      if (total <= 1) return;
      activeExpIndex = (activeExpIndex - 1 + total) % total;
      renderExperiencePreview();
    });
  }

  if (expNextBtn) {
    expNextBtn.addEventListener('click', () => {
      const total = filteredExperiences.length;
      if (total <= 1) return;
      activeExpIndex = (activeExpIndex + 1) % total;
      renderExperiencePreview();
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

      renderExperiences(activeExpCategory);
    });
  });

  renderExperiences('Semua');

  /* ==========================================================================
   * 3D. GALERI KUMPULAN FOTO KEPANITIAAN & LIGHTBOX POP-UP
   * ========================================================================== */
  const STORAGE_GALLERY_KEY = 'salsabilla_custom_committee_gallery';
  let customGalleryPhotos = [];
  let lightboxIndex = 0;

  try {
    const raw = safeStorageGet(STORAGE_GALLERY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) customGalleryPhotos = parsed;
    }
  } catch {
    customGalleryPhotos = [];
  }

  function getAllGalleryPhotos() {
    return [
      ...committeeGallery.map((item) => ({ ...item, isCustom: false })),
      ...customGalleryPhotos.map((item, idx) => ({ ...item, isCustom: true, customIdx: idx })),
    ];
  }

  function updateLightboxSlide(index) {
    const allPhotos = getAllGalleryPhotos();
    if (!allPhotos.length) return;
    lightboxIndex = (index + allPhotos.length) % allPhotos.length;
    const item = allPhotos[lightboxIndex];

    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = item.year ? `${item.title} (${item.year})` : item.title;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${allPhotos.length}`;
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
    const allPhotos = getAllGalleryPhotos();
    docGalleryGrid.innerHTML = '';

    allPhotos.forEach((photo, idx) => {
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
        ${
          photo.isCustom
            ? '<button type="button" class="doc-photo-remove" aria-label="Hapus foto tambahan">&times;</button>'
            : ''
        }
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('.doc-photo-remove')) return;
        openLightbox(idx);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      if (photo.isCustom) {
        const removeBtn = card.querySelector('.doc-photo-remove');
        removeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          customGalleryPhotos.splice(photo.customIdx, 1);
          safeStorageSet(STORAGE_GALLERY_KEY, JSON.stringify(customGalleryPhotos));
          renderCommitteeGallery();
        });
      }

      docGalleryGrid.appendChild(card);
    });
  }

  if (docGalleryInput) {
    docGalleryInput.addEventListener('change', async (event) => {
      const files = Array.from(event.target.files || []);
      if (!files.length) return;
      for (const file of files) {
        try {
          const dataUrl = await compressImageFile(file, 1100, 0.82);
          const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
          customGalleryPhotos.push({
            src: dataUrl,
            title: cleanName || 'Dokumentasi Kegiatan',
            year: '2026',
          });
        } catch (err) {
          console.error(err);
        }
      }
      safeStorageSet(STORAGE_GALLERY_KEY, JSON.stringify(customGalleryPhotos));
      renderCommitteeGallery();
      docGalleryInput.value = '';
    });
  }

  if (docGalleryPrevBtn && docGalleryGrid) {
    docGalleryPrevBtn.addEventListener('click', () => {
      const step = Math.max(260, docGalleryGrid.clientWidth * 0.68);
      docGalleryGrid.scrollBy({ left: -step, behavior: 'smooth' });
    });
  }

  if (docGalleryNextBtn && docGalleryGrid) {
    docGalleryNextBtn.addEventListener('click', () => {
      const step = Math.max(260, docGalleryGrid.clientWidth * 0.68);
      docGalleryGrid.scrollBy({ left: step, behavior: 'smooth' });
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
   * 6. STICKY HEADER STYLE & ACTIVE LINK SCROLLSPY
   * ========================================================================== */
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
