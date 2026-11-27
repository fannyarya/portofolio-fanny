const translations = {
  id: {
    nav_home: 'Beranda',
    nav_about: 'Tentang Saya',
    nav_projects: 'Projek',
    nav_skills: 'Keahlian',
    nav_certificates: 'Sertifikat',
    nav_contact: 'Kontak',
    hero_welcome: 'Selamat Datang',
    hero_subtitle: 'Pelajar SMKN 1 Blitar — Teknik Jaringan Komputer dan Telekomunikasi (TJKT)',
    hero_cta_project: 'Lihat Projek',
    hero_cta_contact: 'Hubungi Saya',
    about_title: 'Tentang Saya',
    about_p1:
      'Halo! Saya <strong>Fanny Arya Yusuf</strong>, seorang pelajar di <strong>SMKN 1 Blitar</strong> jurusan <strong>TJKT (Teknik Jaringan Komputer dan Telekomunikasi)</strong>.',
    about_p2:
      'Saya memiliki ketertarikan besar pada bidang infrastruktur jaringan komputer, administrasi server, serta pengembangan perangkat lunak dan aplikasi berbasis web untuk membantu kebutuhan operasional sehari-hari.',
    projects_title: 'Projek Saya',
    project_kasir_title: 'Aplikasi Kasir (Point of Sale)',
    project_kasir_desc:
      'Sistem pencatatan transaksi penjualan, pengelolaan daftar barang, perhitungan otomatis total belanja, serta laporan rekap transaksi harian yang praktis dan mudah digunakan.',
    zoom_hint: 'Klik untuk memperbesar',
    skills_title: 'Keahlian',
    skill_1_title: 'Jaringan Komputer & MikroTik',
    skill_1_desc: 'Konfigurasi router, manajemen bandwidth, VLAN, DHCP, dan routing dasar.',
    skill_2_title: 'Instalasi LAN & Fiber Optik',
    skill_2_desc: 'Crimping kabel UTP, penyambungan kabel fiber optik, serta pengujian koneksi jaringan.',
    skill_3_title: 'Administrasi Server',
    skill_3_desc: 'Instalasi dan pengelolaan layanan dasar server berbasis Linux maupun Windows.',
    skill_4_title: 'Perakitan & Troubleshooting PC',
    skill_4_desc: 'Perakitan perangkat keras komputer, instalasi sistem operasi, dan perbaikan masalah teknis.',
    skill_5_title: 'Pengembangan Web & Aplikasi',
    skill_5_desc: 'Pembuatan antarmuka web menggunakan HTML, CSS, JavaScript, serta aplikasi kasir sederhana.',
    cert_title: 'Sertifikat',
    cert_item_title: 'Sertifikat Kompetensi / Pelatihan',
    cert_item_desc:
      'Dokumentasi pencapaian dan pelatihan kompetensi bidang Teknik Jaringan Komputer dan Telekomunikasi.',
    contact_title: 'Kontak',
    contact_intro:
      'Tertarik berdiskusi atau bekerja sama? Silakan hubungi saya melalui Email atau Instagram di bawah ini.',
    copy_btn: 'Salin',
    toast_copied: 'Alamat email berhasil disalin!'
  },
  en: {
    nav_home: 'Home',
    nav_about: 'About Me',
    nav_projects: 'Projects',
    nav_skills: 'Skills',
    nav_certificates: 'Certificates',
    nav_contact: 'Contact',
    hero_welcome: 'Welcome',
    hero_subtitle: 'Student at SMKN 1 Blitar — Computer Network and Telecommunications Engineering (TJKT)',
    hero_cta_project: 'View Projects',
    hero_cta_contact: 'Contact Me',
    about_title: 'About Me',
    about_p1:
      'Hello! I am <strong>Fanny Arya Yusuf</strong>, a student at <strong>SMKN 1 Blitar</strong> majoring in <strong>TJKT (Computer Network and Telecommunications Engineering)</strong>.',
    about_p2:
      'I have a strong interest in computer network infrastructure, server administration, and web-based application development to streamline everyday operational needs.',
    projects_title: 'My Projects',
    project_kasir_title: 'Cashier Application (Point of Sale)',
    project_kasir_desc:
      'A practical sales transaction recording system featuring product inventory management, automatic total calculation, and daily transaction summary reports.',
    zoom_hint: 'Click to enlarge',
    skills_title: 'Skills',
    skill_1_title: 'Computer Networking & MikroTik',
    skill_1_desc: 'Router configuration, bandwidth management, VLAN, DHCP, and basic routing.',
    skill_2_title: 'LAN & Fiber Optic Installation',
    skill_2_desc: 'UTP cable crimping, fiber optic splicing, and network connectivity testing.',
    skill_3_title: 'Server Administration',
    skill_3_desc: 'Installation and management of basic Linux and Windows server services.',
    skill_4_title: 'PC Assembly & Troubleshooting',
    skill_4_desc: 'Computer hardware assembly, operating system installation, and technical issue resolution.',
    skill_5_title: 'Web & Application Development',
    skill_5_desc: 'Building web interfaces using HTML, CSS, JavaScript, and practical cashier applications.',
    cert_title: 'Certificate',
    cert_item_title: 'Competency / Training Certificate',
    cert_item_desc:
      'Documentation of achievement and competency training in Computer Network and Telecommunications Engineering.',
    contact_title: 'Contact',
    contact_intro:
      'Interested in connecting or collaborating? Feel free to reach out to me via Email or Instagram below.',
    copy_btn: 'Copy',
    toast_copied: 'Email address copied to clipboard!'
  }
};

// Pengaturan Bahasa (ID / EN)
const langButtons = document.querySelectorAll('.lang-btn');
const translatableElements = document.querySelectorAll('[data-i18n]');

function setLanguage(lang) {
  const dict = translations[lang] || translations.id;
  document.documentElement.lang = lang;

  translatableElements.forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  langButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  localStorage.setItem('portfolio_lang', lang);
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.lang);
  });
});

// Muat bahasa tersimpan atau default ke 'id'
const savedLang = localStorage.getItem('portfolio_lang') || 'id';
setLanguage(savedLang);

// Menu Mobile Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Modal Perbesar Gambar (kasir.jpeg & sertif.jpeg)
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.zoomable').forEach((frame) => {
  frame.addEventListener('click', () => {
    const imgEl = frame.querySelector('img');
    modalImg.src = imgEl.src;
    modalCaption.textContent = frame.dataset.caption || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

// Tombol Salin Email
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailText = document.getElementById('emailText');
const toast = document.getElementById('toast');

copyEmailBtn.addEventListener('click', async () => {
  const email = emailText.textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

// Tahun otomatis di Footer
document.getElementById('currentYear').textContent = new Date().getFullYear();