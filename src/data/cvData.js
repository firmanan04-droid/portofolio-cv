export const cvData = {
  profile: {
    name: 'Moh Maulana Firmansyah',
    shortName: 'Maulana',
    initials: 'MMF',
    role: 'Mahasiswa Teknik Telekomunikasi',
    campus: 'Politeknik Negeri Semarang',
    semester: 'Semester 7 · Angkatan 2023',
    location: 'Tembalang, Semarang, Jawa Tengah',
    photoUrl: '/profile.png', // Letakkan foto PNG transparan Anda di folder public/profile.png
    cvImageUrl: '/CV_Moh_Maulana_Firmansyah.png',
    cvPdfUrl: '/CV_Moh_Maulana_Firmansyah.pdf',
    summary:
      'Mahasiswa aktif semester 7 Teknik Telekomunikasi Politeknik Negeri Semarang (estimasi lulus 2027) dengan fokus pada manajemen jaringan, fiber optik, dan troubleshooting jaringan lapangan. Berpengalaman dalam survei lokasi, instalasi infrastruktur, serta diagnostik gangguan link di ISP, dan telah tersertifikasi Cisco CCNA.',
    telemetryStats: [
      { label: 'Sertifikasi Cisco', value: '4', unit: 'Kredensial' },
      { label: 'Pengalaman ISP', value: '6', unit: 'Bulan Magang' },
      { label: 'Fokus Utama', value: 'FTTH & NOC', unit: 'Jaringan' },
    ],
  },

  about: {
    title: 'Menjembatani Infrastruktur Lapangan dengan Manajemen Jaringan Modern',
    paragraphs: [
      'Saya memiliki ketertarikan kuat pada arsitektur jaringan telekomunikasi, operasional lapangan ISP, dan teknologi serat optik. Bagi saya, keandalan sebuah koneksi internet bukan hanya soal konfigurasi di balik layar, melainkan juga ketelitian saat survei jalur, instalasi perangkat di titik BTS maupun pelanggan, hingga proses diagnostik gangguan secara menyeluruh.',
      'Selama menempuh pendidikan Sarjana Terapan Teknik Telekomunikasi di Politeknik Negeri Semarang dan menjalani magang sebagai Field Technician di PT Internet Mulia Untuk Negeri (NEXA), saya terbiasa bekerja dengan pendekatan analitis, komunikatif dalam koordinasi tim teknis, serta adaptif menghadapi tantangan lapangan.',
      'Selain keahlian teknis jaringan, kepemimpinan saya sebagai Kepala Divisi Public Relation di PolinesTV mengasah kemampuan manajemen tim, komunikasi publik, dan produksi media visual. Ke depan, saya menargetkan diri untuk berkarier sebagai Network Engineer atau Field Network Specialist yang mampu menjaga performa dan keamanan jaringan secara end-to-end.',
    ],
    highlights: [
      {
        title: 'Analitis & Solutif',
        desc: 'Terbiasa melacak akar masalah koneksi dari lapisan fisik (fiber optik) hingga konfigurasi logika (VLAN, DHCP, routing).',
      },
      {
        title: 'Siap Kerja Lapangan',
        desc: 'Berpengalaman mengikuti survei lokasi, instalasi perangkat, serta pendampingan diagnostik di area BTS.',
      },
      {
        title: 'Komunikatif & Kolaboratif',
        desc: 'Terlatih memimpin divisi organisasi dan melaporkan progres teknis secara terstruktur hingga masalah tuntas.',
      },
    ],
  },

  education: [
    {
      institution: 'Politeknik Negeri Semarang (Semarang State Polytechnic)',
      degree: 'Sarjana Terapan (D4) Teknik Telekomunikasi',
      period: '2023 – Sekarang (Estimasi Lulus 2027)',
      location: 'Semarang, Jawa Tengah',
      status: 'Mahasiswa Aktif Semester 7',
      levelBadge: 'Program Vokasi D4',
      courseworkLabel: 'MATA KULIAH RELEVAN:',
      description:
        'Menempuh pendidikan vokasi terapan yang memadukan teori sistem telekomunikasi dengan praktik langsung laboratorium jaringan, komunikasi serat optik, pemrograman, dan sistem digital.',
      coursework: [
        'Jaringan Komputer',
        'Komunikasi Data',
        'Sistem Telekomunikasi',
        'Pengolahan Sinyal Digital',
        'Algoritma & Pemrograman',
        'Pemrograman Web',
        'Basis Data',
        'Manajemen Jaringan Telekomunikasi',
      ],
    },
    {
      institution: 'SMA Negeri 1 Bojong',
      degree: 'Jurusan Matematika dan Ilmu Pengetahuan Alam (MIPA)',
      period: 'Sekolah Menengah Atas',
      location: 'Bojong',
      status: 'Alumni Jurusan MIPA',
      levelBadge: 'SMA · Jurusan MIPA',
      courseworkLabel: 'BIDANG PEMINATAN:',
      description:
        'Menempuh pendidikan menengah atas pada peminatan Matematika dan Ilmu Pengetahuan Alam (MIPA) sebagai fondasi logika analitis, fisika, dan sains sebelum melanjutkan studi di bidang Teknik Telekomunikasi.',
      coursework: ['Matematika', 'Fisika', 'Kimia', 'Biologi'],
    },
  ],

  skillCategories: [
    { id: 'semua', label: 'Semua Keahlian' },
    { id: 'jaringan', label: 'Jaringan & Fiber' },
    { id: 'sistem', label: 'Sistem, Cloud & Wireless' },
    { id: 'iot_web', label: 'IoT, Web & Pemrograman' },
    { id: 'media_soft', label: 'Media & Soft Skills' },
  ],

  skills: [
    {
      category: 'jaringan',
      title: 'Rekayasa Jaringan Lapangan',
      subtitle: 'Field Network Engineering',
      level: 90,
      items: [
        'Network Troubleshooting',
        'Site Survey (Survei Lokasi)',
        'Instalasi Jaringan On-Site',
        'Pengkabelan (Cabling)',
        'Diagnostik Link & Konektivitas',
      ],
    },
    {
      category: 'jaringan',
      title: 'Networking & Routing',
      subtitle: 'Infrastruktur TCP/IP',
      level: 88,
      items: [
        'TCP/IP & Subnetting',
        'VLAN & DHCP',
        'Konfigurasi Router & Switch',
        'MikroTik (Dasar)',
        'Cisco Packet Tracer',
      ],
    },
    {
      category: 'jaringan',
      title: 'Sistem Fiber Optik',
      subtitle: 'Pengujian & Pengukuran Optik',
      level: 85,
      items: [
        'OTDR (Optical Time Domain Reflectometer)',
        'OLS (Optical Light Source)',
        'OPM (Optical Power Meter)',
        'Evaluasi Redaman & Link Optik',
      ],
    },
    {
      category: 'sistem',
      title: 'Cloud Network Management',
      subtitle: 'Pemantauan Terpusat',
      level: 82,
      items: [
        'Ruijie Reyee Cloud',
        'Konfigurasi Perangkat Dasar',
        'Monitoring Jaringan Cloud',
      ],
    },
    {
      category: 'sistem',
      title: 'Sistem Operasi & Linux',
      subtitle: 'Administrasi & Diagnostik CLI',
      level: 80,
      items: [
        'Linux Command Line (Dasar)',
        'Manajemen File, Hak Akses & Pengguna',
        'Akses Remote SSH',
        'Utilitas Jaringan (ping, traceroute, ip)',
        'Monitoring Log & Administrasi Windows',
      ],
    },
    {
      category: 'sistem',
      title: 'Jaringan Nirkabel (Wireless)',
      subtitle: 'Keamanan & Manajemen Akses',
      level: 84,
      items: [
        'Konfigurasi SSID',
        'Keamanan WPA/WPA2',
        'MAC Filtering',
        'Manajemen Hotspot',
        'Firewall Dasar',
      ],
    },
    {
      category: 'iot_web',
      title: 'Internet of Things (IoT)',
      subtitle: 'Konektivitas & Telemetri',
      level: 78,
      items: [
        'Komunikasi LoRa',
        'Dasar Protokol MQTT & HTTP',
        'Pengembangan Website IoT',
      ],
    },
    {
      category: 'iot_web',
      title: 'Pengembangan Web & Basis Data',
      subtitle: 'Antarmuka & Penyimpanan Data',
      level: 80,
      items: ['HTML5 & CSS3', 'JavaScript', 'PHP', 'MySQL', 'phpMyAdmin'],
    },
    {
      category: 'iot_web',
      title: 'Pemrograman & Perangkat Lunak',
      subtitle: 'Coding & Produktivitas',
      level: 78,
      items: [
        'Python',
        'C & C++',
        'Visual Studio Code',
        'Microsoft Office / Spreadsheets',
      ],
    },
    {
      category: 'media_soft',
      title: 'Penyiaran & Produksi Media',
      subtitle: 'Dokumentasi & Publikasi',
      level: 86,
      items: [
        'Live Broadcasting',
        'Pengoperasian Kamera',
        'Penyuntingan Video',
        'Publikasi & Promosi Konten',
      ],
    },
    {
      category: 'media_soft',
      title: 'Soft Skills & Kepemimpinan',
      subtitle: 'Kolaborasi & Etos Kerja',
      level: 92,
      items: [
        'Berpikir Analitis & Pemecahan Masalah',
        'Kepemimpinan & Koordinasi Tim',
        'Komunikasi & Kerja Sama Tim',
        'Ketelitian, Manajemen Waktu & Adaptabilitas',
      ],
    },
  ],

  experiences: [
    {
      type: 'Pengalaman Industri',
      role: 'Field Technician Intern',
      organization: 'PT Internet Mulia Untuk Negeri (NEXA)',
      period: 'Maret 2026 – Agustus 2026',
      location: 'Semarang, Jawa Tengah',
      badge: 'Magang ISP',
      highlights: [
        'Membantu proses troubleshooting gangguan lokasi (site) dan link jaringan mulai dari identifikasi masalah hingga penyelesaian terkonfirmasi.',
        'Mengikuti survei lokasi (site survey) untuk mengevaluasi kondisi lapangan dan kebutuhan infrastruktur penyebaran layanan internet.',
        'Mendukung proses instalasi infrastruktur jaringan serta sambungan pelanggan secara langsung di lapangan (on-site).',
        'Bekerja bersama teknisi lapangan senior di lokasi BTS guna mempelajari prosedur diagnostik dan perbaikan perangkat.',
        'Mempelajari fundamental MikroTik, termasuk konfigurasi router dasar dan manajemen jaringan.',
        'Melaporkan kondisi lapangan secara berkala kepada tim teknis serta menindaklanjuti kendala hingga berstatus tuntas (closed).',
        'Memperoleh pemahaman operasional ISP secara menyeluruh (end-to-end): survei, instalasi, troubleshooting, hingga serah terima.',
      ],
      tags: ['Troubleshooting', 'Site Survey', 'BTS', 'MikroTik', 'Fiber & Link'],
      // Galeri 5 foto kegiatan magang (Field Technician Intern).
      // Simpan foto (.png/.jpg) di public/praktikum/magang/ lalu isi path-nya, contoh: '/praktikum/magang/foto-1.png'
      photoGallery: [
        { src: '/praktikum/magang/visit-odc.jpeg', caption: 'Pengecekan ODC dan BTS' },
        { src: '/praktikum/magang/pemasangan-rack.jpeg', caption: 'Instalasi perangkat dan pengkabelan di lokasi pelanggan' },
        { src: '/praktikum/magang/splicing-bersama.jpeg', caption: 'Pemeriksaan dan perawatan perangkat di site BTS' },
        { src: '/praktikum/magang/hasil-otdr.jpeg', caption: 'Troubleshooting gangguan link' },
        { src: '/praktikum/magang/saya-splicing.jpeg', caption: 'Troubleshooting FO Cut' },
      ],
    },
    {
      type: 'Pengalaman Organisasi',
      role: 'Kepala Divisi Public Relation',
      organization: 'PolinesTV — Politeknik Negeri Semarang',
      period: 'Mei 2024 – Oktober 2025',
      location: 'Semarang, Jawa Tengah',
      badge: 'Kepemimpinan',
      highlights: [
        'Memimpin divisi Public Relation dan mengoordinasikan anggota agar alur kerja berjalan efektif serta setiap tugas terselesaikan tepat waktu.',
        'Menyunting konten video untuk berbagai program siaran dan publikasi resmi organisasi.',
        'Merancang promosi konten video untuk memperluas jangkauan audiens dan meningkatkan visibilitas organisasi.',
        'Mengelola proses pengunggahan dan publikasi konten video secara terstruktur di berbagai kanal media organisasi.',
        'Bertugas sebagai kameramen pada Upacara Wisuda Pusat Politeknik Negeri Semarang (2024 dan 2025) serta Indonesia International Invention Expo (IIIEX) 2025.',
      ],
      tags: ['Kepemimpinan', 'Koordinasi Tim', 'Live Broadcast', 'Video Editing'],
      // Galeri 5 foto kegiatan organisasi (PolinesTV).
      photoGallery: [
        { src: '/praktikum/organisasi/wispus 1.jpeg', caption: 'Wisuda Pusat Politeknik Negeri Semarang 2024' },
        { src: '/praktikum/organisasi/wispus 2.jpeg', caption: 'Bertugas sebagai kameramen pada Upacara Wisuda Pusat Polines' },
        { src: '/praktikum/organisasi/wipus 3.jpg', caption: 'Wisuda Pusat Politeknik Negeri Semarang 2025' },
        { src: '/praktikum/organisasi/iiiex1.jpg', caption: 'Indonesia International Invention Expo (IIIEX) 2025' },
        { src: '/praktikum/organisasi/profilpolines2.jpg', caption: 'Produksi konten media & profil PolinesTV' },
      ],
    },
  ],

  projects: [
    {
      id: 'proj-jagalog',
      category: 'Manajemen Log',
      title: 'Implementasi & Integrasi Centralized Log Management (JagaLog)',
      period: 'Hasil Praktikum',
      summary:
        'Implementasi dan integrasi manajemen log terpusat (centralized log management) menggunakan JagaLog untuk mengumpulkan, menyimpan, dan memantau log dari berbagai perangkat jaringan serta server dalam satu platform.',
      details:
        'Mencakup konfigurasi pengiriman log (syslog) dari perangkat jaringan dan server menuju server log terpusat, penyeragaman format log, pengelompokan sumber log, penyusunan dashboard pemantauan, serta pemanfaatan log untuk audit, penelusuran gangguan (troubleshooting), dan deteksi aktivitas mencurigakan.',
      stack: ['JagaLog', 'Syslog', 'Centralized Logging', 'Linux Server', 'Monitoring & Audit'],
      status: 'Praktikum Manajemen Jaringan Telekomunikasi',
      evidenceImage: '/jagalog.png',
      evidenceFile: '',
    },
    {
      id: 'proj-kalori-prediction',
      category: 'Machine Learning',
      title:
        'Prediksi Pembakaran Kalori Berdasarkan Aktivitas Fisik Menggunakan Pemodelan Decision Tree dan Linear Regression',
      period: 'Hasil Praktikum',
      summary:
        'Pemodelan prediksi jumlah kalori yang terbakar berdasarkan data aktivitas fisik, dengan membandingkan performa algoritma Decision Tree dan Linear Regression.',
      details:
        'Meliputi eksplorasi dan praproses data aktivitas fisik (durasi, jenis aktivitas, dan indikator fisiologis), pelatihan kedua model, evaluasi menggunakan metrik regresi seperti MAE, RMSE, dan R², serta perbandingan hasil untuk menentukan model dengan akurasi prediksi terbaik.',
      stack: ['Python', 'Pandas', 'Scikit-learn', 'Decision Tree', 'Linear Regression'],
      status: 'Praktikum Data Mining & Machine Learning',
      evidenceImage: '/AI Pembakaran kalori.png',
      dashboardUrl: 'https://dashboard-prediksi-pembakaran-kalor.vercel.app/',
      evidenceFile: '',
    },
    {
      id: 'proj-mawar',
      category: 'Pengembangan Web',
      title: 'Pembuatan Website Manajemen Air (MAWAR)',
      period: 'Hasil Praktikum',
      summary:
        'Perancangan dan pembuatan aplikasi web Manajemen Air (MAWAR) untuk mendukung pencatatan, pengelolaan data, serta pemantauan sistem manajemen air berbasis web.',
      details:
        'Dibangun menggunakan HTML, CSS, JavaScript, PHP, dan basis data MySQL guna menghadirkan antarmuka pengelolaan data yang terstruktur, responsif, dan mudah dioperasikan.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
      status: 'Praktikum Pemrograman Web',
      evidenceImage: '/webmawar.jpg',
      evidenceFile: '',
    },
    {
      id: 'proj-rain-detector',
      category: 'IoT & Elektronika',
      title: 'Pembuatan Alat Pendeteksi Hujan',
      period: 'Hasil Praktikum',
      summary:
        'Rancang bangun perangkat keras dan sistem sensor pendeteksi hujan otomatis untuk membaca kondisi cuaca serta memberikan sinyal peringatan secara cepat.',
      details:
        'Mengintegrasikan sensor pendeteksi air hujan dengan mikrokontroler serta rangkaian indikator sehingga mampu mendeteksi perubahan intensitas air dan kondisi cuaca secara akurat.',
      stack: ['Sensor Hujan', 'Mikrokontroler', 'C / C++', 'Elektronika & IoT'],
      status: 'Praktikum Sistem & IoT',
      evidenceImage: '/sensor hujan.png',
      evidenceFile: '',
    },
    {
      id: 'proj-apd-attendance',
      category: 'IoT & Keselamatan Kerja',
      title: 'Pembuatan Alat Absensi dan Deteksi APD Pekerja',
      period: 'Hasil Praktikum',
      summary:
        'Pengembangan alat absensi pekerja yang terintegrasi dengan fitur deteksi kelengkapan Alat Pelindung Diri (APD) untuk menunjang standar keselamatan kerja.',
      details:
        'Memadukan mekanisme pencatatan kehadiran pekerja secara otomatis dengan sistem verifikasi penggunaan APD sehingga hanya pekerja dengan perlengkapan sesuai standar K3 yang tervalidasi.',
      stack: ['Sistem Absensi', 'Deteksi APD', 'Sensor / IoT', 'Integrasi Data'],
      status: 'Praktikum Rekayasa Sistem',
      evidenceImage: '/Absensi.jpeg',
      evidenceFile: '',
    },
    {
      id: 'proj-network-polines',
      category: 'Perancangan Jaringan',
      title: 'Tugas Besar Perancangan Jaringan Komputer: Gedung Sekolah B, Lab Timur, dan Lab Barat, Kampus Politeknik Negeri Semarang',
      period: 'Tugas Besar',
      summary:
        'Perancangan topologi dan infrastruktur jaringan komputer terintegrasi yang menghubungkan Gedung Sekolah B, Lab Timur, dan Lab Barat di Kampus Politeknik Negeri Semarang.',
      details:
        'Mencakup perancangan skema pengalamatan IP (subnetting), pembagian segmen VLAN per area gedung dan laboratorium, penentuan perangkat router/switch, serta jalur distribusi antar gedung.',
      stack: ['Cisco Packet Tracer', 'TCP/IP & Subnetting', 'VLAN', 'Routing & Switching'],
      status: 'Tugas Besar Jaringan Komputer',
      evidenceImage: '/rancangjarkom.jpg',
      evidenceFile: '',
    },
    {
      id: 'proj-debian-server',
      category: 'Administrasi Server',
      title: 'Pembangunan Server Berbasis Linux Debian dengan Layanan Web Server, FTP, dan DNS',
      period: 'Hasil Praktikum',
      summary:
        'Instalasi dan konfigurasi sistem operasi server Linux Debian untuk menjalankan tiga layanan jaringan utama sekaligus: Web Server, FTP, dan DNS.',
      details:
        'Meliputi konfigurasi IP statis, manajemen hak akses melalui terminal Linux, pengaturan zona domain pada DNS server, direktori pertukaran file pada FTP server, serta hosting layanan Web Server.',
      stack: ['Linux Debian', 'Web Server', 'FTP Server', 'DNS Server', 'SSH & CLI'],
      status: 'Praktikum Administrasi Server',
      evidenceImage: '/bangunserver.jpg',
      evidenceFile: '',
    },
    {
      id: 'proj-nexa-kost-adindy2',
      category: 'Proyek Magang ISP',
      title: 'Instalasi dan Konfigurasi Jaringan Nirkabel Berbasis Access Point Menggunakan Layanan ISP NEXA pada Kost Adindy 2 Tembalang',
      period: 'Proyek Magang',
      summary:
        'Pelaksanaan instalasi dan konfigurasi jaringan Wi-Fi berbasis Access Point menggunakan layanan ISP NEXA guna menyediakan konektivitas internet yang stabil di lingkungan Kost Adindy 2 Tembalang.',
      details:
        'Mencakup survei lokasi penempatan Access Point, penarikan dan perapian pengkabelan jaringan, konfigurasi SSID beserta keamanan WPA/WPA2, serta pengujian jangkauan sinyal dan konektivitas layanan ISP NEXA hingga siap digunakan penghuni.',
      stack: ['Access Point', 'Wireless (SSID & WPA/WPA2)', 'ISP NEXA', 'Site Survey', 'Cabling & Link Test'],
      status: 'Proyek Magang — PT Internet Mulia Untuk Negeri (NEXA)',
      evidenceImage: '/Pemasangan kost adindy2.png',
      evidenceFile: '',
    },
  ],

  certificates: [
    {
      id: 'ccna-ensa',
      title: 'CCNA: Enterprise Networking, Security, and Automation',
      issuer: 'Cisco Networking Academy',
      partner: 'Politeknik Negeri Semarang',
      date: '24 Februari 2026',
      year: '2026',
      instructor: 'Catur Budi Waluyo',
      certId: 'Terverifikasi Cisco NetAcad',
      imageUrl: '/certificates/ccna-ensa.png',
      pdfUrl: '/certificates/ccna-ensa.pdf',
      category: 'Enterprise & Security',
      topics: ['OSPF', 'Network Security & ACL', 'NAT & WAN', 'Network Automation'],
    },
    {
      id: 'ccna-srwe',
      title: 'CCNA: Switching, Routing, and Wireless Essentials',
      issuer: 'Cisco Networking Academy',
      partner: 'Politeknik Negeri Semarang',
      date: '12 Juni 2025',
      year: '2025',
      instructor: 'Ari Sriyanto Nugroho',
      certId: 'Terverifikasi Cisco NetAcad',
      imageUrl: '/certificates/ccna-srwe.png',
      pdfUrl: '/certificates/ccna-srwe.pdf',
      category: 'Switching & Wireless',
      topics: ['VLAN & Trunking', 'Spanning Tree', 'EtherChannel', 'Wireless LAN'],
    },
    {
      id: 'ccna-itn',
      title: 'CCNA: Introduction to Networks',
      issuer: 'Cisco Networking Academy',
      partner: 'Politeknik Negeri Semarang',
      date: '23 April 2026',
      year: '2024 / 2026',
      instructor: 'Muhammad Anif',
      certId: '1529bc99-ef75-4897-a42d-b6817108642f',
      imageUrl: '/certificates/ccna-itn.png',
      pdfUrl: '/certificates/ccna-itn.pdf',
      category: 'Network Fundamentals',
      topics: ['Model OSI & TCP/IP', 'IPv4 & IPv6 Subnetting', 'Ethernet Switching'],
    },
    {
      id: 'linux-unhatched',
      title: 'Linux Unhatched',
      issuer: 'Cisco Networking Academy',
      partner: 'Politeknik Negeri Semarang',
      date: '18 Desember 2024',
      year: '2024',
      instructor: 'Catur Budi Waluyo',
      certId: 'Terverifikasi Cisco NetAcad',
      imageUrl: '/certificates/linux-unhatched.png',
      pdfUrl: '/certificates/linux-unhatched.pdf',
      category: 'Operating Systems',
      topics: ['Linux CLI', 'File & Permission', 'User Management', 'Basic Scripting'],
    },
  ],

  contact: {
    email: 'firmanan04@gmail.com',
    location: 'Tembalang, Semarang, Jawa Tengah',
    githubUrl: 'https://github.com/firmanan04-droid',
    linkedinUrl:
      'https://www.linkedin.com/in/moh-maulana-firmansyah-0687042b8?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    instagramUrl: 'https://www.instagram.com/maulnafrmnsyh?fqnt=aDF2ZTJnOTVnMnl0&utm_source=qr',
    githubPlaceholder: false,
    linkedinPlaceholder: false,
  },
};
