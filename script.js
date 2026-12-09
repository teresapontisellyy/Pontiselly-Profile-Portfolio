// Kamu tidak perlu mengubah file ini. Edit data di data.js saja.
// (Kalau mau ubah tampilan kartu/tombol, class Tailwind-nya ada di sini.)

const $ = (id) => document.getElementById(id);

// Mengamankan teks supaya tidak dianggap HTML
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const inisial = (nama) =>
  nama.split(" ").filter(Boolean).slice(0, 2).map((k) => k[0].toUpperCase()).join("");

// ===== Class Tailwind yang sering dipakai =====
const TOMBOL_UTAMA =
  "inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-kabut shadow-lg shadow-navy/20 transition hover:-translate-y-0.5 hover:bg-ink dark:bg-teal dark:text-ink dark:shadow-none dark:hover:bg-es";
const TOMBOL_GARIS =
  "inline-flex items-center gap-2 rounded-full border-2 border-navy/25 px-6 py-3 font-semibold text-navy transition hover:-translate-y-0.5 hover:border-navy dark:border-kabut/20 dark:text-kabut dark:hover:border-kabut";
const TAG =
  "rounded-full bg-teal/35 px-3 py-1 text-sm font-medium text-ink dark:bg-teal/15 dark:text-es";

const tagList = (arr) =>
  `<ul class="flex flex-wrap gap-2">${arr.map((t) => `<li class="${TAG}">${esc(t)}</li>`).join("")}</ul>`;

// Sembunyikan bagian yang datanya kosong
function sembunyikan(idBagian) {
  $(idBagian).style.display = "none";
  document.querySelectorAll(`a[href="#${idBagian}"]`).forEach((a) => (a.style.display = "none"));
}

// ===== HERO =====
function isiHero() {
  document.title = `${CV.nama} — ${CV.peran}`;
  $("logo").innerHTML = `${esc(inisial(CV.nama))}<span class="text-biru">.</span>`;
  $("lokasi").textContent = CV.lokasi;
  $("nama").textContent = CV.nama;
  $("peran").textContent = CV.peran;
  $("ringkasan").textContent = CV.ringkasan;
  $("nama-footer").textContent = CV.nama;
  $("tahun").textContent = new Date().getFullYear();

  $("foto").innerHTML = CV.foto
    ? `<img src="${esc(CV.foto)}" alt="Photo of ${esc(CV.nama)}" class="size-full object-cover" />`
    : `<span class="font-judul text-7xl font-bold text-kabut md:text-8xl">${esc(inisial(CV.nama))}</span>`;

  let tombol = `<a href="#project" class="${TOMBOL_UTAMA}">View projects <span aria-hidden="true">→</span></a>`;
  tombol += CV.cvPdf
    ? `<a href="${esc(CV.cvPdf)}" download class="${TOMBOL_GARIS}">Download CV</a>`
    : `<a href="#kontak" class="${TOMBOL_GARIS}">Contact me</a>`;
  $("hero-tombol").innerHTML = tombol;
}

// ===== TENTANG =====
function isiTentang() {
  if (!CV.tentang?.length) return sembunyikan("tentang");
  $("isi-tentang").innerHTML = CV.tentang.map((p) => `<p>${esc(p)}</p>`).join("");

  const jumlahSkill = (CV.skill || []).reduce((n, s) => n + s.item.length, 0);
  const statistik = [
    [CV.project?.length || 0, "Projects"],
    [jumlahSkill, "Skills"],
    [CV.pengalaman?.length || 0, "Experiences"],
  ].filter(([n]) => n > 0);

  $("statistik").innerHTML = statistik
    .map(
      ([n, label]) => `
      <div class="muncul rounded-2xl bg-kertas p-5 ring-1 ring-navy/10 dark:bg-malam-2 dark:ring-kabut/10">
        <p class="font-judul text-4xl font-bold text-navy dark:text-teal">${n}</p>
        <p class="mt-1 text-sm font-medium text-navy/80 dark:text-es/70">${label}</p>
      </div>`
    )
    .join("");
}

// ===== SKILL =====
function isiSkill() {
  if (!CV.skill?.length) return sembunyikan("skill");
  $("isi-skill").innerHTML = CV.skill
    .map(
      (s) => `
      <div class="muncul rounded-3xl bg-kertas/80 p-6 ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10 dark:bg-malam dark:ring-kabut/10">
        <h3 class="mb-4 text-lg font-semibold">${esc(s.kategori)}</h3>
        ${tagList(s.item)}
      </div>`
    )
    .join("");
}

// ===== PROJECT =====
function kartuProject(p) {
  const gambar = p.gambar
    ? `<img src="${esc(p.gambar)}" alt="Preview of ${esc(p.judul)}" loading="lazy" class="size-full object-cover object-top transition duration-500 group-hover:scale-105" />`
    : `<span class="font-judul text-7xl font-bold text-kabut/90 transition duration-500 group-hover:scale-110">${esc(p.judul.charAt(0))}</span>`;

  const link = [
    p.demo && `<a href="${esc(p.demo)}" target="_blank" rel="noopener" class="font-semibold text-navy underline-offset-4 hover:underline dark:text-teal">View project ↗</a>`,
    p.kode && `<a href="${esc(p.kode)}" target="_blank" rel="noopener" class="font-semibold text-navy underline-offset-4 hover:underline dark:text-teal">Code ↗</a>`,
  ].filter(Boolean).join("");

  return `
    <article class="muncul group flex flex-col overflow-hidden rounded-3xl bg-kertas ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy/15 dark:bg-malam-2 dark:ring-kabut/10">
      <a href="${esc(p.demo || p.kode || "#project")}" ${p.demo || p.kode ? 'target="_blank" rel="noopener"' : ""} aria-label="Open ${esc(p.judul)}" class="grid aspect-video place-items-center overflow-hidden border-b border-navy/10 bg-gradient-to-br from-teal to-biru dark:from-teal/40 dark:via-malam-2 dark:to-biru/40">
        ${gambar}
      </a>
      <div class="flex flex-1 flex-col gap-4 p-6">
        ${p.kategori ? `<p class="text-xs font-semibold uppercase tracking-widest text-teal">${esc(p.kategori)}</p>` : ""}
        <h3 class="-mt-2 text-xl font-semibold">${esc(p.judul)}</h3>
        <p class="text-justify hyphens-auto leading-relaxed text-ink/75 dark:text-kabut/70">${esc(p.deskripsi)}</p>
        ${tagList(p.teknologi)}
        ${link ? `<div class="mt-auto flex gap-5 pt-2 text-sm">${link}</div>` : ""}
      </div>
    </article>`;
}

function isiProject() {
  if (!CV.project?.length) return sembunyikan("project");
  const filter = $("filter");

  // Filter berdasarkan "kategori" kalau ada, kalau tidak berdasarkan teknologi
  const pakaiKategori = CV.project.every((p) => p.kategori);
  const label = (p) => (pakaiKategori ? [p.kategori] : p.teknologi);

  const tampilkan = (pilih) => {
    const daftar = pilih === "All" ? CV.project : CV.project.filter((p) => label(p).includes(pilih));
    $("isi-project").innerHTML = daftar.map(kartuProject).join("");
    document.querySelectorAll("#isi-project .muncul").forEach((el) => el.classList.add("tampil"));
    filter.querySelectorAll("button").forEach((b) => {
      const aktif = b.dataset.tek === pilih;
      b.className = aktif
        ? "cursor-pointer rounded-full bg-navy px-4 py-1.5 text-sm font-medium text-kabut dark:bg-teal dark:text-ink"
        : "cursor-pointer rounded-full bg-kertas px-4 py-1.5 text-sm font-medium text-navy ring-1 ring-navy/15 hover:ring-navy dark:bg-malam-2 dark:text-es dark:ring-kabut/15";
    });
  };

  // Tombol filter hanya muncul kalau project-nya lebih dari 3
  if (CV.project.length > 3) {
    const semuaTek = ["All", ...new Set(CV.project.flatMap(label))];
    filter.innerHTML = semuaTek.map((t) => `<button data-tek="${esc(t)}">${esc(t)}</button>`).join("");
    filter.addEventListener("click", (e) => e.target.dataset.tek && tampilkan(e.target.dataset.tek));
    tampilkan("All");
  } else {
    $("isi-project").innerHTML = CV.project.map(kartuProject).join("");
  }
}

// ===== PENGALAMAN & PENDIDIKAN (kartu dengan logo) =====
function kotakLogo(x, cadangan) {
  // Logo selalu di atas latar putih supaya terbaca juga di mode gelap
  const isi = x.logo
    ? `<img src="${esc(x.logo)}" alt="Logo ${esc(x.tempat)}" loading="lazy" class="max-h-full max-w-full object-contain" />`
    : `<span class="font-judul text-lg font-bold text-navy">${esc(cadangan)}</span>`;
  const lebar = x.logoKotak ? "size-20 p-2" : "h-14 w-28 p-2.5";
  return `<div class="flex ${lebar} shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-navy/10">${isi}</div>`;
}

function kartuRiwayat({ logo, logoKotak, cadangan, periode, judul, tempat, jenis, sekarang, isi }) {
  return `
    <article class="muncul flex h-full flex-col gap-4 rounded-3xl bg-kertas p-6 ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10 dark:bg-malam-2 dark:ring-kabut/10">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-start">
        ${kotakLogo({ logo, logoKotak, tempat }, cadangan)}
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <p class="text-sm font-medium text-biru dark:text-teal">${esc(periode)}</p>
            ${sekarang ? `<span class="rounded-full bg-teal/15 px-2 py-0.5 text-xs font-semibold text-teal">Current</span>` : ""}
            ${jenis ? `<span class="rounded-full bg-navy/5 px-2 py-0.5 text-xs font-medium text-navy/70 dark:bg-kabut/10 dark:text-es/70">${esc(jenis)}</span>` : ""}
          </div>
          <h4 class="mt-1 text-lg font-semibold leading-snug">${esc(judul)}</h4>
          <p class="text-navy/75 dark:text-es/75">${esc(tempat)}</p>
        </div>
      </div>
      ${isi}
    </article>`;
}

function isiTimeline() {
  const kerja = CV.pengalaman || [];
  const sekolah = CV.pendidikan || [];
  if (!kerja.length && !sekolah.length) return sembunyikan("pengalaman");
  if (!kerja.length) $("blok-kerja").style.display = "none";
  if (!sekolah.length) $("blok-sekolah").style.display = "none";

  $("isi-pengalaman").innerHTML = kerja
    .map((x) =>
      kartuRiwayat({
        logo: x.logo,
        cadangan: inisial(x.tempat.replace(/^PT\s+/i, "")),
        periode: x.periode,
        judul: x.posisi,
        tempat: x.tempat,
        jenis: x.jenis,
        sekarang: /present|now|sekarang/i.test(x.periode),
        isi: x.poin?.length
          ? `<ul class="text-justify hyphens-auto list-disc space-y-1.5 border-t border-navy/10 pl-5 pt-4 text-[0.95rem] leading-relaxed text-ink/80 marker:text-teal dark:border-kabut/10 dark:text-kabut/75">${x.poin.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`
          : "",
      })
    )
    .join("");

  $("isi-pendidikan").innerHTML = sekolah
    .map((x) =>
      kartuRiwayat({
        logo: x.logo,
        logoKotak: x.logoKotak,
        cadangan: x.singkatan || inisial(x.tempat),
        periode: x.periode,
        judul: x.gelar,
        tempat: x.tempat,
        isi: x.keterangan ? `<p class="border-t border-navy/10 pt-4 font-medium text-ink/85 dark:border-kabut/10 dark:text-kabut/80">${esc(x.keterangan)}</p>` : "",
      })
    )
    .join("");
}

// ===== PENGHARGAAN & SERTIFIKASI =====
function isiPrestasi() {
  const award = CV.penghargaan || [];
  const sertif = CV.sertifikasi || [];
  if (!award.length && !sertif.length) return sembunyikan("prestasi");
  if (!award.length) $("blok-penghargaan").style.display = "none";
  if (!sertif.length) $("blok-sertifikasi").style.display = "none";

  $("isi-penghargaan").innerHTML = award
    .map(
      (a) => `
      <div class="muncul flex gap-4 rounded-2xl bg-kertas p-5 ring-1 ring-navy/10 dark:bg-malam dark:ring-kabut/10">
        <span class="grid size-10 shrink-0 place-items-center rounded-full bg-teal/15 text-lg text-teal" aria-hidden="true">★</span>
        <div>
          <p class="text-sm font-medium text-biru dark:text-teal">${esc(a.tanggal)}</p>
          <h4 class="font-semibold">${esc(a.judul)}</h4>
          ${a.keterangan ? `<p class="text-justify hyphens-auto mt-1 text-sm leading-relaxed text-ink/70 dark:text-kabut/65">${esc(a.keterangan)}</p>` : ""}
        </div>
      </div>`
    )
    .join("");

  $("isi-sertifikasi").innerHTML = sertif
    .map(
      (c) => `
      <div class="muncul flex items-center justify-between gap-4 rounded-2xl bg-kertas px-5 py-4 ring-1 ring-navy/10 dark:bg-malam dark:ring-kabut/10">
        <div>
          <h4 class="font-semibold">${esc(c.judul)}</h4>
          <p class="text-sm text-navy/75 dark:text-es/70">${esc(c.penerbit)}</p>
        </div>
        <p class="shrink-0 text-sm font-medium text-biru dark:text-teal">${esc(c.tanggal)}</p>
      </div>`
    )
    .join("");
}

// ===== KONTAK =====
function isiKontak() {
  const k = CV.kontak || {};
  const terang = "inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-es";
  const garis = "inline-flex items-center gap-2 rounded-full border-2 border-kabut/30 px-6 py-3 font-semibold text-kabut transition hover:-translate-y-0.5 hover:border-kabut";
  const daftar = [
    k.email && `<a href="mailto:${esc(k.email)}" class="${terang}">✉ ${esc(k.email)}</a>`,
    k.whatsapp && `<a href="https://wa.me/${esc(k.whatsapp)}" target="_blank" rel="noopener" class="${garis}">WhatsApp</a>`,
    k.linkedin && `<a href="${esc(k.linkedin)}" target="_blank" rel="noopener" class="${garis}">LinkedIn ↗</a>`,
    k.github && `<a href="${esc(k.github)}" target="_blank" rel="noopener" class="${garis}">GitHub ↗</a>`,
  ].filter(Boolean);
  if (!daftar.length) return sembunyikan("kontak");
  $("isi-kontak").innerHTML = daftar.join("");
}

// ===== Tema terang / gelap =====
function aturTema() {
  $("tombol-tema").addEventListener("click", () => {
    const gelap = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("tema", gelap ? "gelap" : "terang"); } catch (e) {}
  });
}

// ===== Navbar: transparan di atas, solid saat di-scroll =====
function aturNavbar() {
  const nav = $("nav");
  const solid = ["bg-kabut/85", "backdrop-blur-md", "border-navy/10", "dark:bg-malam/85", "dark:border-kabut/10"];
  const cek = () => {
    const turun = window.scrollY > 20;
    solid.forEach((c) => nav.classList.toggle(c, turun));
    nav.classList.toggle("border-transparent", !turun);
  };
  window.addEventListener("scroll", cek, { passive: true });
  cek();
}

// ===== Menu di HP =====
function aturMenu() {
  const menu = $("menu-hp");
  const btn = $("tombol-menu");
  const set = (buka) => {
    menu.classList.toggle("hidden", !buka);
    menu.classList.toggle("flex", buka);
    btn.setAttribute("aria-expanded", buka);
  };
  btn.addEventListener("click", () => set(menu.classList.contains("hidden")));
  menu.addEventListener("click", (e) => e.target.tagName === "A" && set(false));
}

// ===== Menu aktif: tandai section yang sedang dilihat / diklik =====
function aturMenuAktif() {
  const link = [...document.querySelectorAll(".nav-link, .nav-kontak, .nav-hp")];
  const id = [...new Set(link.map((a) => a.getAttribute("href").slice(1)))];
  const section = id.map((x) => $(x)).filter((el) => el && el.style.display !== "none");
  let kunci = null; // saat link diklik, tahan sebentar supaya tidak "loncat" selama smooth scroll

  const tandai = (aktif) =>
    link.forEach((a) => a.classList.toggle("aktif", a.getAttribute("href") === "#" + aktif));

  const cek = () => {
    if (kunci) return;
    const batas = 120; // tinggi navbar + sedikit jarak
    let aktif = null;
    section.forEach((el) => { if (el.getBoundingClientRect().top <= batas) aktif = el.id; });
    // sudah mentok bawah halaman → section terakhir yang aktif
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      aktif = section[section.length - 1]?.id;
    }
    tandai(aktif);
  };

  link.forEach((a) =>
    a.addEventListener("click", () => {
      tandai(a.getAttribute("href").slice(1));
      clearTimeout(kunci);
      kunci = setTimeout(() => { kunci = null; cek(); }, 900);
    })
  );
  window.addEventListener("scroll", cek, { passive: true });
  cek();
}

// ===== Animasi muncul saat di-scroll =====
function aturAnimasi() {
  const el = document.querySelectorAll(".muncul");
  if (!("IntersectionObserver" in window)) return el.forEach((e) => e.classList.add("tampil"));
  const obs = new IntersectionObserver(
    (entri) => entri.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add("tampil"); obs.unobserve(x.target); }
    }),
    { threshold: 0.1 }
  );
  el.forEach((e) => obs.observe(e));
}

isiHero();
isiTentang();
isiSkill();
isiProject();
isiTimeline();
isiPrestasi();
isiKontak();
aturTema();
aturNavbar();
aturMenuAktif();
aturMenu();
aturAnimasi();
