const EVENT_CONFIG = {
  apiUrl: 'TEMPEL_URL_WEB_APP_DI_SINI',
  targetIso: '2026-12-06T09:00:00+07:00',
  venueFull: 'Aula Disporasu, Jl. Williem Iskandar No. 9, Kenangan Baru, Kab. Deli Serdang',
  calendarTitle: 'Pelantikan PK IMM K.H. Ahmad Dahlan FMIPA UNIMED',
  calendarDates: '20261206T020000Z/20261206T053000Z',
  calendarDetails: 'Pelantikan Pimpinan Komisariat Ikatan Mahasiswa Muhammadiyah K.H. Ahmad Dahlan FMIPA UNIMED.'
};

const GALERI_DATA = [
  {
    src: 'assets/galeri-1.jpeg',
    caption: 'Pimpinan Harian PK IMM K.H. Ahmad Dahlan FMIPA UNIMED'
  },
  {
    src: 'assets/galeri-2.jpeg',
    caption: 'Kebersamaan Kader & Tamu Undangan Pelantikan'
  },
  {
    src: 'assets/galeri-3.jpeg',
    caption: 'Salam Perjuangan Kader Ikatan Mahasiswa Muhammadiyah'
  },
  {
    src: 'assets/galeri-4.jpg',
    caption: 'Prosesi Pelantikan Periode Sebelumnya'
  }
];

const BPH_GROUPS = [
  [
    { role: 'Ketua Umum', name: 'Dea Salsabila Siregar', head: true },
    { role: 'Ketua Bidang Organisasi', name: 'Hughes Bazura' },
    { role: 'Ketua Bidang Kader', name: 'Yutha N Manda' },
    { role: 'Ketua Bidang Ristek', name: 'Feri Waluyo' },
    { role: 'Ketua Bidang Ekowir', name: 'Fadhilatul Ulya Br Pinem' },
    { role: 'Ketua Bidang IMMawati', name: 'Jihan Nur Asyfa Hanafi' },
    { role: 'Ketua Bidang TKK', name: 'Muhammad Ammar Yasir Adrisa' },
    { role: 'Ketua Bidang SPM', name: 'Karissa Nayla Azhara' },
    { role: 'Ketua Bidang Medkom', name: 'Athiyah Thahirah' },
    { role: 'Ketua Bidang Kesehatan', name: 'Hanafi Irsyad Pulungan' }
  ],
  [
    { role: 'Sekretaris Umum', name: 'Arsyilva Hudra', head: true },
    { role: 'Sekretaris Bidang Organisasi', name: 'Aina Mardiah Dalimunthe' },
    { role: 'Sekretaris Bidang Kader', name: 'Ratu Chintia Zahara Sihaloho' },
    { role: 'Sekretaris Bidang Ristek', name: 'Sari Mustika Anjani Hutagaol' },
    { role: 'Sekretaris Bidang Ekowir', name: 'Ira Selvia Ritonga' },
    { role: 'Sekretaris Bidang IMMawati', name: 'Sinta Wulida Mustasfa' },
    { role: 'Sekretaris Bidang TKK', name: 'Cahaya Destia Regar' },
    { role: 'Sekretaris Bidang Medkom', name: 'Anggi Fitri Nasution' }
  ],
  [
    { role: 'Bendahara Umum', name: 'Putri Matslija', head: true }
  ],
  [
    { role: 'BPO Organisasi', name: 'Dinda Amanah Gultom' },
    { role: 'BPO Kader', name: 'Asti Virdasari Wardah' },
    { role: 'BPO IMMawati', name: 'Bela Aulia Devi' },
    { role: 'BPO Ekowir', name: 'Eka Putri Pulungan' },
    { role: 'BPO Medkom', name: 'Syifa Azhara' }
  ]
];

let daftarTamu = [
  'PC IMM Kota Medan',
  'Senior Alumni',
  'Undangan Cabang Pembukaan',
  'PK IMM K.H. Mas Mansyur UNIMED',
  'PK IMM Prof. Dr. Hamka UNIMED',
  'PK IMM K.H. Ahmad Badawi UNIMED',
  'PK IMM Eksakta USU',
  'PK IMM Soshum USU',
  'PK IMM FITK UINSU',
  'PK IMM FIS UINSU',
  'PK IMM FUSI UINSU',
  'PK IMM FDK UINSU',
  'PK IMM FEBI UINSU',
  'PK IMM FKM UINSU',
  'PK IMM FSH UINSU',
  'PK IMM FST UINSU',
  'PK IMM FISIP UMSU',
  'PK IMM FEB UMSU',
  'PK IMM FATEK UMSU',
  'PK IMM FH UMSU',
  'PK IMM FAI UMSU',
  'PK IMM FKIP UMSU',
  'PK IMM FAPERTA UMSU',
  'PK IMM FIKTI UMSU',
  'PK IMM FK UMSU',
  'Pramuka',
  'Mapala',
  'PMI',
  'HMI FMIPA',
  'IKKBK',
  'UKMI',
  'KAMMI',
  'LP2IM',
  'MENWA',
  'SEMA FMIPA',
  'SEMA',
  'HMJ FISIKA',
  'HMJ KIMIA',
  'HMJ BIOLOGI',
  'HMJ MATEMATIKA',
  'IQ',
  'IKBKF',
  'IMKA',
  'GMKI',
  'GMNI',
  'PMII',
  'UKM Marching Band'
];

const state = {
  tamuTerpilih: '',
  semuaKonfirmasi: [],
  filterAktif: 'all',
  galeriIndex: 0,
  galeriTimer: null,
  toastTimer: null
};

const $ = (id) => document.getElementById(id);

const el = {
  cover: $('cover'),
  coverGuest: $('cover-guest-name'),
  openBtn: $('open-btn'),
  sambutanDesc: $('sambutan-desc'),
  bgMusic: $('bg-music'),
  musicToggle: $('music-toggle'),
  musicLabel: $('music-label'),
  galleryStage: $('gallery-stage'),
  galleryMain: $('gallery-main'),
  galleryCaption: $('gallery-caption'),
  galleryCounter: $('gallery-counter'),
  galleryPrev: $('gallery-prev'),
  galleryNext: $('gallery-next'),
  galleryZoom: $('gallery-zoom'),
  galleryThumbs: document.querySelectorAll('#gallery-thumbs .thumb-btn'),
  lightbox: $('lightbox'),
  lightboxImg: $('lightbox-img'),
  lightboxCaption: $('lightbox-caption'),
  lightboxClose: $('lightbox-close'),
  bphList: $('bph-list'),
  countdownGrid: $('countdown-grid'),
  countdownStatus: $('countdown-status'),
  days: $('days'),
  hours: $('hours'),
  minutes: $('minutes'),
  seconds: $('seconds'),
  searchInput: $('search-guest'),
  clearSearch: $('clear-search'),
  guestList: $('guest-list'),
  rsvpForm: $('rsvp-form'),
  selectedName: $('selected-guest-name'),
  changeGuestBtn: $('change-guest-btn'),
  repName: $('rep-name'),
  submitRsvp: $('submit-rsvp'),
  attendeeList: $('attendee-list'),
  rsvpStats: $('rsvp-stats'),
  statTotal: $('stat-total'),
  statHadir: $('stat-hadir'),
  statAbsen: $('stat-absen'),
  filterTabs: $('filter-tabs'),
  refreshBtn: $('refresh-btn'),
  copyAddressBtn: $('copy-address-btn'),
  calendarLink: $('calendar-link'),
  scrollProgress: $('scroll-progress'),
  backToTop: $('back-to-top'),
  toast: $('toast')
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => el.toast.classList.remove('show'), 3200);
}

/* --- Musik & Sampul --- */
function updateMusicUI(isPlaying) {
  el.musicToggle.classList.toggle('playing', isPlaying);
  el.musicLabel.textContent = isPlaying ? 'Mars' : 'Putar Mars';
}

function removeAutoplayFallback() {
  document.removeEventListener('pointerdown', onFirstInteraction);
  document.removeEventListener('keydown', onFirstInteraction);
}

async function mulaiMusik() {
  if (!el.bgMusic.paused) {
    updateMusicUI(true);
    removeAutoplayFallback();
    return true;
  }

  try {
    await el.bgMusic.play();
    updateMusicUI(true);
    removeAutoplayFallback();
    return true;
  } catch {
    updateMusicUI(false);
    return false;
  }
}

function onFirstInteraction(e) {
  if (e.target.closest('#music-toggle')) return;
  mulaiMusik();
}

document.addEventListener('pointerdown', onFirstInteraction);
document.addEventListener('keydown', onFirstInteraction);
mulaiMusik();

el.openBtn.addEventListener('click', () => {
  el.cover.classList.add('hide');
  document.body.classList.remove('lock-scroll');
  mulaiMusik();
  startRevealObserver();
});

el.musicToggle.addEventListener('click', async () => {
  if (el.bgMusic.paused) {
    const ok = await mulaiMusik();
    if (!ok) showToast('File musik belum tersedia di folder assets.');
  } else {
    el.bgMusic.pause();
    updateMusicUI(false);
  }
});

/* --- Scroll Reveal & Progress --- */
function startRevealObserver() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.95) {
          entry.target.classList.remove('visible');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -25px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((section) => revealObserver.observe(section));
}

let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    el.scrollProgress.style.transform = `scaleX(${progress})`;
    el.backToTop.classList.toggle('show', window.scrollY > 360);
    scrollTicking = false;
  });
}, { passive: true });

el.backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* --- Galeri & Lightbox --- */
function setGaleri(index) {
  state.galeriIndex = (index + GALERI_DATA.length) % GALERI_DATA.length;
  const item = GALERI_DATA[state.galeriIndex];

  el.galleryMain.classList.add('fading');
  setTimeout(() => {
    el.galleryMain.src = item.src;
    el.galleryMain.alt = item.caption;
    el.galleryCaption.textContent = item.caption;
    el.galleryCounter.textContent = `${state.galeriIndex + 1} / ${GALERI_DATA.length}`;
    el.galleryMain.classList.remove('fading');
  }, 150);

  el.galleryThumbs.forEach((btn, i) => {
    btn.classList.toggle('active', i === state.galeriIndex);
  });
}

function resetGaleriAuto() {
  clearInterval(state.galeriTimer);
  state.galeriTimer = setInterval(() => setGaleri(state.galeriIndex + 1), 5500);
}

function openLightbox() {
  const item = GALERI_DATA[state.galeriIndex];
  el.lightboxImg.src = item.src;
  el.lightboxImg.alt = item.caption;
  el.lightboxCaption.textContent = item.caption;
  el.lightbox.showModal();
  clearInterval(state.galeriTimer);
}

function closeLightbox() {
  el.lightbox.close();
  resetGaleriAuto();
}

el.galleryPrev.addEventListener('click', () => {
  setGaleri(state.galeriIndex - 1);
  resetGaleriAuto();
});

el.galleryNext.addEventListener('click', () => {
  setGaleri(state.galeriIndex + 1);
  resetGaleriAuto();
});

el.galleryThumbs.forEach((btn) => {
  btn.addEventListener('click', () => {
    setGaleri(Number(btn.dataset.index));
    resetGaleriAuto();
  });
});

el.galleryZoom.addEventListener('click', openLightbox);
el.galleryMain.addEventListener('click', openLightbox);
el.lightboxClose.addEventListener('click', closeLightbox);
el.lightbox.addEventListener('click', (e) => {
  if (e.target === el.lightbox) closeLightbox();
});

let touchStartX = 0;
el.galleryStage.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

el.galleryStage.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 40) {
    setGaleri(diff < 0 ? state.galeriIndex + 1 : state.galeriIndex - 1);
    resetGaleriAuto();
  }
}, { passive: true });

resetGaleriAuto();

/* --- Susunan BPH --- */
function renderBph() {
  let itemIndex = 0;
  el.bphList.innerHTML = BPH_GROUPS
    .map((group) => `
      <div class="bph-group">
        ${group.map((item) => `
          <div class="bph-row stagger-item${item.head ? ' is-head' : ''}" style="--i:${itemIndex++}">
            <span class="bph-pos">${escapeHtml(item.role)}</span>
            <span class="bph-name">${escapeHtml(item.name)}</span>
          </div>
        `).join('')}
      </div>
    `)
    .join('');
}

renderBph();

// Stagger otomatis untuk item countdown, galeri, & detail acara
document.querySelectorAll('.cd-box, .detail-item, .venue-box, .action-row .btn-outline, .thumb-btn').forEach((node, idx) => {
  node.classList.add('stagger-item');
  node.style.setProperty('--i', idx % 4);
});

/* --- Countdown --- */
const targetWaktu = new Date(EVENT_CONFIG.targetIso).getTime();

function updateCountdown() {
  const selisih = targetWaktu - Date.now();

  if (selisih <= 0) {
    el.countdownGrid.classList.add('hidden');
    el.countdownStatus.classList.remove('hidden');
    const sudahSelesai = selisih < -4 * 3600000;
    el.countdownStatus.textContent = sudahSelesai
      ? 'Alhamdulillah, acara pelantikan telah terlaksana.'
      : 'Acara pelantikan sedang berlangsung hari ini.';
    return;
  }

  el.days.textContent = String(Math.floor(selisih / 86400000)).padStart(2, '0');
  el.hours.textContent = String(Math.floor((selisih / 3600000) % 24)).padStart(2, '0');
  el.minutes.textContent = String(Math.floor((selisih / 60000) % 60)).padStart(2, '0');
  el.seconds.textContent = String(Math.floor((selisih / 1000) % 60)).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* --- Lokasi & Kalender --- */
el.copyAddressBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EVENT_CONFIG.venueFull);
    showToast('Alamat lokasi berhasil disalin.');
  } catch {
    showToast(EVENT_CONFIG.venueFull);
  }
});

const calParams = new URLSearchParams({
  action: 'TEMPLATE',
  text: EVENT_CONFIG.calendarTitle,
  dates: EVENT_CONFIG.calendarDates,
  location: EVENT_CONFIG.venueFull,
  details: EVENT_CONFIG.calendarDetails
});
el.calendarLink.href = `https://calendar.google.com/calendar/render?${calParams.toString()}`;

/* --- Daftar Tamu & RSVP --- */
function renderDaftarTamu(filter = '') {
  el.guestList.innerHTML = '';
  const keyword = filter.trim().toLowerCase();
  const hasil = daftarTamu.filter((nama) => nama.toLowerCase().includes(keyword));

  if (hasil.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'helper-text center guest-empty';
    empty.textContent = 'Nama instansi tidak ditemukan.';
    el.guestList.appendChild(empty);
    return;
  }

  hasil.forEach((nama) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'guest-item' + (state.tamuTerpilih === nama ? ' active' : '');
    btn.textContent = nama;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(state.tamuTerpilih === nama));
    btn.addEventListener('click', () => pilihTamu(nama, true));
    el.guestList.appendChild(btn);
  });
}

function pilihTamu(nama, scrollToForm = false) {
  state.tamuTerpilih = nama;
  el.selectedName.textContent = nama;
  el.rsvpForm.classList.remove('hidden');
  renderDaftarTamu(el.searchInput.value);

  if (scrollToForm) {
    el.rsvpForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

el.changeGuestBtn.addEventListener('click', () => {
  state.tamuTerpilih = '';
  el.rsvpForm.classList.add('hidden');
  renderDaftarTamu(el.searchInput.value);
  el.searchInput.focus();
});

el.searchInput.addEventListener('input', (e) => {
  const val = e.target.value;
  el.clearSearch.classList.toggle('hidden', val.length === 0);
  renderDaftarTamu(val);
});

el.clearSearch.addEventListener('click', () => {
  el.searchInput.value = '';
  el.clearSearch.classList.add('hidden');
  renderDaftarTamu('');
  el.searchInput.focus();
});

/* --- Google Sheets --- */
function renderKonfirmasi() {
  const total = state.semuaKonfirmasi.length;
  const jumlahHadir = state.semuaKonfirmasi.filter((i) => i.status === 'Hadir').length;

  el.statTotal.textContent = total;
  el.statHadir.textContent = jumlahHadir;
  el.statAbsen.textContent = total - jumlahHadir;

  el.rsvpStats.classList.toggle('hidden', total === 0);
  el.filterTabs.classList.toggle('hidden', total === 0);

  if (total === 0) {
    el.attendeeList.innerHTML = '<p class="helper-text center">Belum ada konfirmasi yang masuk.</p>';
    return;
  }

  const filtered =
    state.filterAktif === 'all'
      ? state.semuaKonfirmasi
      : state.semuaKonfirmasi.filter((i) => i.status === state.filterAktif);

  if (filtered.length === 0) {
    el.attendeeList.innerHTML = '<p class="helper-text center">Tidak ada data pada kategori ini.</p>';
    return;
  }

  el.attendeeList.innerHTML = filtered
    .map((item) => {
      const isHadir = item.status === 'Hadir';
      return `
        <div class="attendee-item">
          <div>
            <div class="attendee-name">${escapeHtml(item.instansi)}</div>
            <div class="attendee-rep">Perwakilan: ${escapeHtml(item.perwakilan || '-')}</div>
          </div>
          <span class="${isHadir ? 'badge-hadir' : 'badge-absen'}">${escapeHtml(item.status)}</span>
        </div>
      `;
    })
    .join('');
}

async function muatDataSheets() {
  renderDaftarTamu(el.searchInput.value);

  if (!EVENT_CONFIG.apiUrl.startsWith('http')) {
    el.attendeeList.innerHTML =
      '<p class="helper-text center">Hubungkan URL Google Apps Script di script.js untuk menampilkan data live.</p>';
    return;
  }

  el.refreshBtn.classList.add('spinning');

  try {
    const res = await fetch(EVENT_CONFIG.apiUrl);
    if (!res.ok) throw new Error('HTTP error');
    const data = await res.json();

    if (Array.isArray(data.tamu) && data.tamu.length > 0) {
      daftarTamu = data.tamu;
      renderDaftarTamu(el.searchInput.value);
    }

    state.semuaKonfirmasi = Array.isArray(data.hadir) ? data.hadir : [];
    renderKonfirmasi();
  } catch {
    el.attendeeList.innerHTML =
      '<p class="helper-text center">Gagal memuat data konfirmasi. Coba muat ulang.</p>';
  } finally {
    el.refreshBtn.classList.remove('spinning');
  }
}

el.filterTabs.addEventListener('click', (e) => {
  const tab = e.target.closest('.filter-tab');
  if (!tab) return;

  state.filterAktif = tab.dataset.filter;
  el.filterTabs.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.classList.toggle('active', btn === tab);
  });
  renderKonfirmasi();
});

el.refreshBtn.addEventListener('click', muatDataSheets);

el.rsvpForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!state.tamuTerpilih) return;

  if (!EVENT_CONFIG.apiUrl.startsWith('http')) {
    showToast('URL Google Apps Script belum dipasang di script.js.');
    return;
  }

  const statusInput = el.rsvpForm.querySelector('input[name="rsvp-status"]:checked');
  const payload = {
    instansi: state.tamuTerpilih,
    perwakilan: el.repName.value.trim(),
    status: statusInput ? statusInput.value : 'Hadir'
  };

  el.submitRsvp.textContent = 'Mengirim...';
  el.submitRsvp.disabled = true;

  try {
    await fetch(EVENT_CONFIG.apiUrl, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    showToast(`Konfirmasi untuk ${state.tamuTerpilih} berhasil dicatat.`);
    el.repName.value = '';
    await muatDataSheets();
  } catch {
    showToast('Gagal mengirim konfirmasi. Silakan coba lagi.');
  } finally {
    el.submitRsvp.textContent = 'Kirim Konfirmasi';
    el.submitRsvp.disabled = false;
  }
});

/* --- Inisialisasi --- */
function getSambutanHtml(namaTamu) {
  const acara = '<strong>Pelantikan Pimpinan Komisariat Ikatan Mahasiswa Muhammadiyah K.H. Ahmad Dahlan FMIPA UNIMED</strong>';
  const lower = namaTamu.toLowerCase();
  const safeNama = escapeHtml(namaTamu);

  if (lower.includes('pc imm')) {
    return `Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Ayahanda, Kanda, serta Yunda <strong>${safeNama}</strong> untuk menghadiri sekaligus memberikan arahan pada acara ${acara}.`;
  }

  if (lower.includes('alumni') || lower.includes('senior')) {
    return `Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Kanda/Yunda <strong>${safeNama}</strong> untuk berkenan hadir dan memberikan doa restu pada acara ${acara}.`;
  }

  if (lower.includes('pk imm') || lower.includes('cabang')) {
    return `Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Kanda, Yunda, serta segenap kader <strong>${safeNama}</strong> untuk hadir dan mempererat ukhuwah pada acara ${acara}.`;
  }

  return `Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Pimpinan beserta jajaran pengurus <strong>${safeNama}</strong> untuk menghadiri acara ${acara}.`;
}

const paramTamu = new URLSearchParams(window.location.search).get('to')?.trim();
if (paramTamu) {
  el.coverGuest.textContent = paramTamu;
  el.sambutanDesc.innerHTML = getSambutanHtml(paramTamu);
  pilihTamu(paramTamu, false);
}

muatDataSheets();
