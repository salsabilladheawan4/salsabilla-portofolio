/**
 * ============================================================================
 * DATA BAWAAN PORTOFOLIO (FALLBACK OFFLINE & SEED AWAL KE SUPABASE)
 * ============================================================================
 */
window.DEFAULT_PORTFOLIO_DATA = {
  profile: {
    id: 1,
    hero_eyebrow: 'TEKNIK INFORMATIKA · POLITEKNIK CALTEX RIAU',
    hero_subtitle:
      'Mahasiswa Semester 5, Program Studi Sarjana Terapan Teknik Informatika. Saya merancang solusi digital yang terstruktur, ramah pengguna, dan estetik — mulai dari pengembangan web, pengelolaan data, UI/UX, hingga media interaktif.',
    profile_image: 'assets/images/profile-placeholder.svg',
    about_bio:
      'Saya adalah mahasiswa Semester 5 Program Studi Sarjana Terapan Teknik Informatika di Politeknik Caltex Riau, Pekanbaru. Terbiasa belajar melalui proyek bengkel berbasis studi kasus nyata, saya memadukan ketelitian struktur kode dengan tampilan antarmuka yang bersih, hangat, dan mudah dipahami pengguna.',
    metric_semester: '5',
    metric_projects: '7+',
    metric_campus: 'Politeknik Caltex Riau',
    email: 'salsabilladheawanshenz@gmail.com',
    github_url: 'https://github.com/salsabilladheawan4',
    linkedin_url: 'https://www.linkedin.com/in/salsabilla-dheawan/',
  },

  projects: [
    {
      id: 1,
      sort_order: 1,
      title: 'Bengkel Pemrograman Framework 1',
      category: 'Web Dev',
      course: 'Mata Kuliah Inti · Web Architecture',
      year: '2025',
      image: 'assets/images/project-framework-1.svg',
      gallery: [],
      shortDesc:
        'Aplikasi web manajemen layanan dan data operasional berbasis arsitektur MVC dengan autentikasi multi-peran yang rapi.',
      fullDesc:
        'Pengembangan aplikasi web terstruktur menggunakan arsitektur Model-View-Controller (MVC) untuk mengelola data pengguna, transaksi, dan pelaporan operasional secara terpusat. Dilengkapi validasi formulir server-side, autentikasi berbasis peran (Admin & Pengguna), serta antarmuka yang bersih dan responsif.',
      role:
        'Fullstack Developer — merancang skema basis data relasional, mengimplementasikan modul CRUD, autentikasi pengguna, serta menyusun tampilan Blade/template responsif.',
      tech: ['Laravel', 'PHP', 'MySQL', 'HTML5 & CSS3', 'MVC Pattern'],
      docUrl: '',
      docDownloadName: '',
      githubUrl: 'https://github.com/salsabilladheawan4/bengkel-framework-1',
      demoUrl: 'https://demo.example.com/bengkel-framework-1',
    },
    {
      id: 2,
      sort_order: 2,
      title: 'Bengkel Pemrograman Framework 2 — Jambang Space',
      category: 'Web Dev',
      course: 'Mata Kuliah Lanjutan · Web Operasional Kafe',
      year: '2026',
      image: 'assets/images/jambang-space/jambang-hero.jpg',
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
      docUrl: '',
      docDownloadName: '',
      githubUrl: 'https://github.com/salsabilladheawan4/jambang-space',
      demoUrl: 'https://jambangspace.vercel.app/',
    },
    {
      id: 7,
      sort_order: 3,
      title: 'Sistem Informasi Geografis — WebGIS Pendidikan Pekanbaru',
      category: 'Web Dev',
      course: 'Sistem Informasi Geografis · Kelompok 3',
      year: '2026',
      image: 'assets/images/webgis-pekanbaru/webgis-peta.png',
      gallery: [
        {
          src: 'assets/images/webgis-pekanbaru/webgis-peta.png',
          caption: 'Peta Interaktif OpenLayers — Popup Detail & Foto Survei Sekolah',
        },
        {
          src: 'assets/images/webgis-pekanbaru/webgis-beranda.png',
          caption: 'Halaman Beranda — Pratinjau Interaktif & Ringkasan Data SIG',
        },
      ],
      shortDesc:
        'Aplikasi WebGIS interaktif untuk memetakan dan menganalisis aksesibilitas 30 fasilitas pendidikan di Kota Pekanbaru berbasis OpenLayers & Supabase GeoJSON.',
      fullDesc:
        'SIG Pendidikan Pekanbaru adalah aplikasi WebGIS interaktif yang memetakan dan menganalisis aksesibilitas 30 titik fasilitas pendidikan & halte (SD, SMP, SMA, SMK, TK, MI, MA, dan Halte), 5 rute akses estimasi, serta 5 zona pendidikan & permukiman di Kota Pekanbaru berdasarkan data survei lapangan Avenza Maps (WGS 84 / EPSG:4326). Dilengkapi pencarian sekolah real-time, 4 layer tematik, filter multi-kriteria (kondisi jalan, pedestrian, kelas aksesibilitas, jenis fasilitas, dan moda transportasi), perhitungan skor aksesibilitas berbobot per zona, serta popup detail fitur berisi galeri foto lapangan.',
      role:
        'WebGIS Developer (Kelompok 3) — merancang antarmuka beranda & peta interaktif berbasis OpenLayers dan Vite, mengintegrasikan layer GeoJSON dari Supabase, membangun filter multi-kriteria, analisis skor zona, serta popup foto survei lapangan.',
      tech: ['OpenLayers', 'WebGIS / GeoJSON', 'Vite', 'Supabase', 'Vercel'],
      docUrl: '',
      docDownloadName: '',
      githubUrl: 'https://github.com/salsabilladheawan4/webgis-pendidikan-pekanbaru',
      demoUrl: 'https://webgis-pendidikan-pekanbaru.vercel.app/',
    },
    {
      id: 3,
      sort_order: 4,
      title: 'Data Warehouse',
      category: 'Data',
      course: 'Mata Kuliah · Data Engineering & BI',
      year: '2025',
      image: 'assets/images/project-data-warehouse.svg',
      gallery: [],
      shortDesc:
        'Perancangan arsitektur Star Schema, alur ETL otomatis, serta dashboard Business Intelligence untuk analisis tren historis.',
      fullDesc:
        'Membangun solusi Data Warehouse end-to-end mulai dari analisis kebutuhan bisnis, pemodelan dimensional (Fact & Dimension Tables dalam Star Schema), proses Extract-Transform-Load (ETL) untuk membersihkan data dari berbagai sumber OLTP, hingga penyajian dashboard analitik interaktif guna mendukung pengambilan keputusan strategis.',
      role:
        'Data Engineer & Analyst — merancang skema dimensional, membuat pipeline ETL terjadwal, melakukan validasi kualitas data, dan menyusun visualisasi KPI.',
      tech: ['SQL', 'Star Schema', 'ETL Pipeline', 'Pentaho Data Integration', 'Power BI'],
      docUrl: '',
      docDownloadName: '',
      githubUrl: 'https://github.com/salsabilladheawan4/data-warehouse-project',
      demoUrl: 'https://demo.example.com/data-warehouse',
    },
    {
      id: 4,
      sort_order: 5,
      title: 'Interaksi Manusia dan Komputer',
      category: 'UI/UX',
      course: 'Mata Kuliah · Human-Computer Interaction',
      year: '2025',
      image: 'assets/images/project-imk.svg',
      gallery: [],
      shortDesc:
        'Riset pengguna, perancangan design system, dan prototipe aplikasi mobile interaktif yang diuji melalui usability testing.',
      fullDesc:
        'Studi kasus perancangan ulang pengalaman pengguna (UX) dengan pendekatan Design Thinking. Proses dimulai dari wawancara pengguna, penyusunan persona dan user journey map, pembuatan wireframe low-fidelity hingga prototipe high-fidelity di Figma, lalu dievaluasi menggunakan metode System Usability Scale (SUS) untuk memastikan alur yang intuitif.',
      role:
        'UI/UX Designer & Researcher — memimpin riset pengguna, membangun komponen design system, merancang prototipe interaktif, serta menganalisis hasil usability testing.',
      tech: ['Figma', 'Design Thinking', 'Wireframing', 'Prototyping', 'Usability Testing'],
      docUrl: '',
      docDownloadName: '',
      githubUrl: 'https://github.com/salsabilladheawan4/imk-uiux-case-study',
      demoUrl: 'https://www.figma.com/',
    },
    {
      id: 5,
      sort_order: 6,
      title: 'Animasi Komputer 1',
      category: 'Game & Animasi',
      course: 'Mata Kuliah · Multimedia & Motion',
      year: '2025',
      image: 'assets/images/project-animasi.svg',
      gallery: [],
      shortDesc:
        'Karya animasi pendek yang menerapkan 12 prinsip dasar animasi, rigging karakter, tata cahaya, dan komposisi sinematik.',
      fullDesc:
        'Produksi animasi komputer pendek mulai dari tahap pra-produksi (konsep cerita, storyboard, dan desain karakter), pemodelan serta rigging sederhana, pengaturan keyframe dengan prinsip squash-and-stretch serta anticipation, hingga rendering akhir dengan pencahayaan lembut dan harmonisasi warna.',
      role:
        '3D/2D Animator — menyusun storyboard, membuat aset visual dan rigging dasar, mengatur keyframe animasi, serta melakukan tahap lighting dan rendering.',
      tech: ['Blender', 'Keyframe Animation', 'Storyboarding', 'Lighting & Render', 'Motion Design'],
      docUrl: '',
      docDownloadName: '',
      githubUrl: 'https://github.com/salsabilladheawan4/animasi-komputer-1',
      demoUrl: 'https://demo.example.com/animasi-komputer-1',
    },
    {
      id: 6,
      sort_order: 7,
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
      githubUrl: 'https://github.com/salsabilladheawan4/cahaya-di-balik-jendela',
      demoUrl: '',
    },
  ],

  experiences: [
    {
      id: 1,
      sort_order: 1,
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
      sort_order: 2,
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
      sort_order: 3,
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
      sort_order: 4,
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
      sort_order: 5,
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
      sort_order: 6,
      shortLabel: 'Cisco Conference',
      role: 'Panitia — Cisco Networking Academy',
      organization: 'Cisco Conference (NetAcad) — Politeknik Caltex Riau',
      type: 'Konferensi',
      period: '2026',
      image: 'assets/images/experiences/cisco-conference.jpg',
      desc:
        'Acara tahunan yang diselenggarakan oleh Cisco Networking Academy (NetAcad) yang dihadiri para instruktur, akademisi, dan praktisi teknologi dari seluruh Indonesia untuk berbagi informasi, pembaruan kurikulum jaringan, serta strategi pengembangan talenta digital guna memperluas wawasan dan jejaring profesional.',
      highlights: ['Cisco NetAcad', 'Kurikulum Jaringan', 'Talenta Digital'],
    },
  ],

  committeeGallery: [
    {
      id: 1,
      sort_order: 1,
      src: 'assets/images/experiences/iso-pcr-2026.jpg',
      title: 'ISO PCR 2026 — Divisi Tugas',
      year: '2026',
    },
    {
      id: 2,
      sort_order: 2,
      src: 'assets/images/experiences/sidang-terbuka-senat.jpg',
      title: 'Sidang Terbuka Senat — Pelantikan Maba PCR',
      year: '2025',
    },
    {
      id: 3,
      sort_order: 3,
      src: 'assets/images/experiences/goes-to-school.jpg',
      title: 'Goes To School — Politeknik Caltex Riau',
      year: '2025',
    },
    {
      id: 4,
      sort_order: 4,
      src: 'assets/images/experiences/ideathon-x-impact.jpg',
      title: 'Ideathon X Impact — KEMENKRAF × KEMENLU',
      year: '2025',
    },
    {
      id: 5,
      sort_order: 5,
      src: 'assets/images/experiences/ito-itsa.jpg',
      title: 'ITO 13 × FEST',
      year: '2025',
    },
    {
      id: 6,
      sort_order: 6,
      src: 'assets/images/experiences/cisco-conference.jpg',
      title: 'Cisco Conference (NetAcad) — PCR',
      year: '2026',
    },
  ],
};
