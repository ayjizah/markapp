/* MarkApp — front-end (vanilla JS, no build step) */

const state = {
  user: null,
  users: [],
  items: [],
  metrics: [],
  integrations: null,
  activity: [],
  workflows: [],
  connectorFields: {},
  brand: null,
  strategy: null,
  pipeline: [],
  assets: [],
  mcp: null,
  inviteToken: "",
  feedback: [],
  websiteStats: null,
  kanbanShowRejected: false,
  calMonth: "",
  calPlatform: "",
  page: "dashboard",
  filters: { q: "", format: "all", status: "all", sort: "newest" },
  promptTab: "visual",
  promptItemId: "",
};

const MONTH_NAMES = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const PLATFORM_OPTIONS = [["instagram", "Instagram"], ["facebook", "Facebook"], ["threads", "Threads"], ["x", "X"], ["tiktok", "TikTok"], ["whatsapp", "WhatsApp"], ["website", "Website"]];
const WORKFLOW_STEPS = ["Riset", "Outline slide", "Hook", "Script", "Copy per slide", "Prompt Visual", "Prompt Audio", "Caption + Hashtag", "Review", "Approval", "Publish"];

const FORMATS = {
  reel: { label: "Reel", cls: "fmt-reel" },
  carousel: { label: "Carousel", cls: "fmt-carousel" },
  story: { label: "Story", cls: "fmt-story" },
  thread: { label: "Thread", cls: "fmt-thread" },
  article: { label: "Artikel SEO", cls: "fmt-article" },
  ads: { label: "Ads", cls: "fmt-ads" },
  single: { label: "Single", cls: "fmt-carousel" },
};

const STATUS_LABELS = {
  idea: "Ide",
  draft: "Draft",
  pending_review: "Menunggu review",
  approved: "Disetujui",
  scheduled: "Terjadwal",
  rejected: "Ditolak",
  published: "Dipublikasikan",
  superseded: "Digantikan",
};

const ROLE_LABELS = {
  super_admin: "Super admin",
  admin: "Admin",
  editor: "Editor",
  viewer: "Lihat saja",
};

const OFFER_LABELS = {
  education: "Education / workshop",
  raas: "Result as a Service",
  jual_putus: "Jual putus (software custom)",
  saas: "SaaS / produk digital",
};

const PILLAR_LABELS = {
  otomatisasi: "Otomatisasi",
  penawaran: "Penawaran & harga",
  edukasi: "Edukasi tim",
  software: "Software & build",
  seo: "SEO",
};

const HASHTAG_SUGGESTIONS = {
  otomatisasi: ["#AIuntukBisnis", "#OtomatisasiBisnis", "#BisnisJasa", "#AlunAlun"],
  penawaran: ["#ResultAsAService", "#AIuntukBisnis", "#KonsultanAI", "#AlunAlun"],
  edukasi: ["#AdopsiAI", "#PelatihanAI", "#AIuntukBisnis", "#AlunAlun"],
  software: ["#SoftwareCustom", "#BuildVsBuy", "#AIuntukBisnis", "#AlunAlun"],
  seo: [],
};

const FORMAT_GUIDE = {
  reel: "Scene 1 hook 3 detik → masalah → solusi → CTA. Teks layar maksimal 7 kata per baris, voice-over Bahasa Indonesia, total 30–45 detik.",
  carousel: "Slide 1 cover = hook. Slide 2–6 satu ide per slide. Slide terakhir CTA. Dirancang untuk dibaca tanpa suara.",
  story: "2–4 frame vertikal 9:16, satu sticker (polling / question) per frame, ajakan singkat di frame terakhir.",
  thread: "5–7 post. Post pertama pikiran utuh, post terakhir pertanyaan diskusi. Maksimal 280 karakter per post bila untuk X.",
  article: "H1 memuat keyword utama, minimal 5 H2, FAQ, internal link ke layanan/artikel lain, target 1.000–1.500 kata.",
  ads: "Iklan berbayar: satu penawaran jelas, hook di 3 detik pertama, teks iklan pendek, dan landing page/CTA yang sesuai. Cantumkan tujuan kampanye dan anggaran.",
  single: "Post tunggal teks + satu visual. Hook kuat di kalimat pertama, 3–5 poin singkat, CTA jelas.",
};

const PROMPT_LIBRARY = [
  {
    id: "p-vis-cover",
    cat: "visual",
    title: "Cover editorial (Reel / Carousel)",
    hint: "Ganti dua variabel di dalam kurung siku.",
    body: `Buat gambar cover editorial 9:16 untuk konten Alun-alun berjudul "[JUDUL]".
Gaya: fotografi natural cahaya pagi, meja kerja kayu, laptop/HP menampilkan layar chat WhatsApp Indonesia, secangkir kopi, tanpa wajah jelas.
Komposisi: ruang kosong di atas untuk teks layar. Warna hangat netral, kontras tinggi.
Tambahkan ruang untuk headline: "[HOOK MAX 12 KATA]".
Tanpa logo AI, tanpa robot, tanpa lampu neon, tanpa teks lain.
Negative prompt: robot, otak digital, hologram, logo perusahaan, wajah tajam, teks random.`,
  },
  {
    id: "p-vis-storyboard",
    cat: "visual",
    title: "Storyboard / b-roll Reel",
    hint: "Tempel ke generator video atau brief editor.",
    body: `Buat 5 shot list pendek untuk reel berdurasi 35 detik tentang "[TOPIK]".
Format tiap baris: waktu | shot | aksi | teks di layar (maks 7 kata).
Aktor: pemilik usaha Indonesia usia 35–50, pakaian kerja bersahaja, di tempat usaha nyata (bengkel / klinik / kantor kecil).
Gaya: handheld natural, tanpa musik ramai. Hindari stok footage orang berjabat tangan.`,
  },
  {
    id: "p-vis-slide",
    cat: "visual",
    title: "Slide carousel yang mudah dibaca",
    hint: "Buat 6 slide dengan hierarki jelas, tanpa template ramai.",
    body: `Rancang 6 slide carousel Alun-alun untuk topik "[TOPIK]".
Latar kertas gading (#F7F5FD), tinta indigo (#2E047C), aksen violet (#5A2EEF) dan oranye (#FB5C07). Font sans-serif tebal.
Slide 1: judul besar + subjudul pendek.
Slide 2–5: satu ide per slide, angka/nomor besar, maksimal 22 kata per slide.
Slide 6: CTA + kata kunci komentar.
Tanpa ikon stok, tanpa gradient, tanpa emoji.`,
  },
  {
    id: "p-vis-texture",
    cat: "visual",
    title: "Tekstur latar & kartu kutipan",
    hint: "Untuk Story atau thread card.",
    body: `Buat gambar latar tekstur 9:16 berwarna kertas gading dengan bayangan lembut, kesan cetak risograph tipis.
Sisakan area tengah kosong untuk satu kutipan: "[KUTIPAN]".
Tambahkan garis tipis violet (#5A2EEF) dan oranye (#FB5C07) sebagai aksen sudut. Tanpa objek lain.`,
  },
  {
    id: "p-con-hook",
    cat: "konten",
    title: "10 variasi hook maksimal 12 kata",
    hint: "Pilih yang paling konkret dan spesifik trade.",
    body: `Tulis 10 hook maksimal 12 kata untuk konten [FORMAT] tentang [TOPIK] untuk pemilik usaha Indonesia (omzet minimal Rp 300 juta/bulan).
Aturan: satu trade spesifik atau satu angka konkret; tanpa emoji; tanpa kata hype; tanpa "di era AI".
Setiap hook harus bisa dibaca di layar tanpa konteks. Akhiri daftar dengan pilihan paling kuat dan alasannya satu kalimat.`,
  },
  {
    id: "p-con-caption",
    cat: "konten",
    title: "Caption praktisi 5 poin",
    hint: "Pakai kerangka: hook, konteks, 3–5 langkah, detail yang dilewat, CTA.",
    body: `Tulis caption Bahasa Indonesia untuk [FORMAT] tentang [TOPIK].
Struktur: hook <= 12 kata, 1 paragraf konteks, 3–5 poin langkah konkret, satu bagian "yang paling sering dilewat", satu contoh hitungan bertanda "contoh hitungan, bukan klaim klien", dan satu CTA (komentar kata kunci / simpan / WhatsApp).
Tone: praktisi, kalimat pendek, tanpa emoji, tanpa hashtag di dalam caption. Jangan mengarang hasil klien Alun-alun.`,
  },
  {
    id: "p-con-brief",
    cat: "konten",
    title: "Brief konten lengkap untuk tim produksi",
    hint: "Hasilnya bisa langsung ditambahkan ke Brain Dump.",
    body: `Dari topik "[TOPIK]" buat brief konten format [FORMAT]:
- Tujuan
- Audiens (owner/tim in-house, omzet min. Rp 300 juta/bulan)
- Pesan utama
- 3 poin wajib
- Detail yang paling sering dilewat
- CTA
- Brief visual
- Angka yang perlu dicek (sertakan sumber)`,
  },
  {
    id: "p-riset-trend",
    cat: "riset",
    title: "Scan tren mingguan (7 hari terakhir)",
    hint: "Sama dengan generator/prompts/trend-research.md.",
    body: `Riset tren 7 hari terakhir untuk Alun-alun (B2B AI adoption, Indonesia).
Cakup: berita bisnis/AI Indonesia, produk WhatsApp/Meta/LinkedIn, pain point bisnis jasa lokal, perubahan distribusi Reels/Threads.
Kembalikan 3–6 entri JSON: id TR-YYYY-MM-DD-NN, title, summary, reason, content_angle, confidence, sources [{label, url}].
Setiap entri wajib punya URL sumber. Jangan mengarang angka. Tandai statistik sebagai sourced.`,
  },
  {
    id: "p-riset-pain",
    cat: "riset",
    title: "Riset pain point satu trade",
    hint: "Untuk mengisi langkah 1–5 dari sistem jasa lokal.",
    body: `Riset 10 keluhan nyata pemilik [TRADE] di Indonesia dari forum, ulasan Google Maps, dan media sosial.
Kelompokkan: balasan pelanggan, penjadwalan, penawaran, tindak lanjut, pembukuan.
Untuk tiap kelompok tulis: keluhan dalam bahasa pemilik, satu otomatisasi yang relevan, dan satu metrik keberhasilan.`,
  },
  {
    id: "p-edit-polish",
    cat: "editor",
    title: "Polish suara brand (editor agent)",
    hint: "Jangan ubah fakta, angka, atau sumber.",
    body: `Kamu editor untuk Alun-alun. Editor hanya merapikan, tidak mengubah fakta, angka, atau sumber.
Baca strategy/brand-voice.md. Perbaiki draf [ID] agar terdengar seperti praktisi: kalimat lebih pendek, buang hype, pertahankan hook dan CTA, jangan tambah klaim baru.
Tandai setiap angka yang perlu dicek ulang di bagian akhir. Kembalikan versi final dan daftar perubahan singkat.`,
  },
  {
    id: "p-edit-flag",
    cat: "editor",
    title: "Flag klaim & cek sumber",
    hint: "Wajib sebelum jadwal.",
    body: `Periksa draf berikut. Buat tabel: klaim/angka | jenis (illustrative/market_range/sourced) | sumber URL | status (ok / perlu cek).
Tolak kalimat yang mengklaim hasil klien Alun-alun tanpa bukti.
Tandai angka yang tidak punya deklarasi di claims dan sarankan perbaikan kalimatnya.`,
  },
];

/* ---------- small helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function initials(name) {
  return String(name || "?")
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}
function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}
function fmtDateTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) + " · " + d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}
function fmtNum(n) {
  return new Intl.NumberFormat("id-ID").format(Number(n) || 0);
}
function fmtRupiah(n) {
  return "Rp " + new Intl.NumberFormat("id-ID").format(Math.round(Number(n) || 0));
}
function fmtPercent(n) {
  return (Number(n) || 0).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + "%";
}
function userById(id) {
  return state.users.find((u) => u.id === id);
}
function itemById(id) {
  return state.items.find((i) => i.id === id);
}
function isAdmin() {
  return state.user && ["super_admin", "admin"].includes(state.user.role);
}
function canEdit() {
  return state.user && ["super_admin", "admin", "editor"].includes(state.user.role);
}
function wordCount(s) {
  return String(s || "").trim().split(/\s+/).filter(Boolean).length;
}
function engagementOf(m) {
  return (m.likes || 0) + (m.comments || 0) + (m.shares || 0) + (m.saves || 0);
}
function erOf(m) {
  const base = m.reach || m.impressions || 0;
  return base ? (engagementOf(m) / base) * 100 : 0;
}
function cplOf(m) {
  return m.leads ? (m.spend || 0) / m.leads : 0;
}
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}
function apiBase() {
  const b = typeof window !== "undefined" && window.MARKAPP_API_BASE ? String(window.MARKAPP_API_BASE) : "";
  return b.replace(/\/$/, "");
}
function apiToken() {
  try { return localStorage.getItem("markapp_token") || ""; } catch { return ""; }
}
function setApiToken(t) {
  try { if (t) localStorage.setItem("markapp_token", t); else localStorage.removeItem("markapp_token"); } catch { /* ignore */ }
}
function hostUrl(u) {
  const v = String(u || "");
  if (!v.startsWith("/")) return v;
  const base = apiBase();
  return base ? base + v : v;
}
function apiUrl(path) {
  const base = apiBase();
  if (!base) return path;
  return base + (path.startsWith("/") ? path : `/${path}`);
}
async function api(path, options = {}) {
  const base = apiBase();
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  const token = apiToken();
  if (base && token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(apiUrl(path), {
    ...options,
    headers,
    credentials: base ? "omit" : "same-origin",
  });
  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }
  if (!res.ok) throw new Error(data.error || `Permintaan gagal (${res.status})`);
  if (data && typeof data.token === "string" && data.token) setApiToken(data.token);
  return data;
}

/* ---------- auth ---------- */
function showAuth(mode) {
  $("#appShell").classList.add("hidden");
  $("#authScreen").classList.remove("hidden");
  $("#loginForm").classList.toggle("hidden", mode !== "login");
  $("#setupForm").classList.toggle("hidden", mode !== "setup");
  $("#inviteForm").classList.toggle("hidden", mode !== "invite");
  if (mode === "invite") {
    $("#authTitle").textContent = "Atur password akunmu";
    $("#authSub").textContent = "Buat password untuk masuk pertama kali.";
    if ($("#inviteNote")) $("#inviteNote").textContent = "Kamu diundang ke MarkApp ALUN2.";
  } else if (mode === "setup") {
    $("#authTitle").textContent = "Siapkan ruang kerja konten";
    $("#authSub").textContent = "Buat akun super admin pertama. Setelah ini, kamu bisa menambahkan anggota tim dari menu Pengguna.";
  } else {
    $("#authTitle").textContent = "Masuk ke ruang kerja konten";
    $("#authSub").textContent = "Kelola ide, produksi, review, dan performa konten Alun-alun dalam satu tempat.";
  }
}
function showAuthError(el, msg) {
  el.textContent = msg;
  el.classList.remove("hidden");
}

async function boot() {
  bindAuthForms();
  const inviteToken = new URLSearchParams(location.search).get("invite");
  if (inviteToken) {
    try {
      const info = await api(`/api/invite?token=${encodeURIComponent(inviteToken)}`);
      state.inviteToken = inviteToken;
      showAuth("invite");
      $("#inviteIdentity").innerHTML = `<b>${esc(info.name)}</b><br><span class="field-hint">${esc(info.email)}</span>`;
      return;
    } catch (e) {
      showAuth("login");
      showAuthError($("#loginError"), e.message);
      return;
    }
  }
  try {
    const st = await api("/api/status");
    if (st.setupNeeded) return showAuth("setup");
    try {
      const me = await api("/api/me");
      state.user = me.user;
      await enterApp();
    } catch {
      showAuth("login");
    }
  } catch (e) {
    showAuth("login");
    showAuthError($("#loginError"), "Tidak bisa menghubungi server: " + e.message);
  }
}
function bindAuthForms() {
  $("#loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const err = $("#loginError");
    err.classList.add("hidden");
    try {
      const r = await api("/api/login", { method: "POST", body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }) });
      state.user = r.user;
      await enterApp();
    } catch (ex) {
      showAuthError(err, ex.message);
    }
  });
  $("#setupForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const err = $("#setupError");
    err.classList.add("hidden");
    try {
      const r = await api("/api/setup", { method: "POST", body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), password: fd.get("password") }) });
      state.user = r.user;
      await enterApp();
    } catch (ex) {
      showAuthError(err, ex.message);
    }
  });
  const inv = $("#inviteForm");
  if (inv) inv.addEventListener("submit", async (e) => {
    e.preventDefault();
    const pw = $("#invitePassword").value;
    const err = $("#inviteError");
    err.classList.add("hidden");
    try {
      const r = await api("/api/invite/accept", { method: "POST", body: JSON.stringify({ token: state.inviteToken, password: pw }) });
      state.user = r.user;
      await enterApp();
      toast("Password tersimpan. Selamat datang!");
    } catch (ex) {
      showAuthError(err, ex.message);
    }
  });
}

async function enterApp() {
  $("#authScreen").classList.add("hidden");
  $("#appShell").classList.remove("hidden");
  await loadAll();
  renderNav();
  renderSidebarUser();
  const h = location.hash.replace("#", "");
  setPage(PAGE_IDS.includes(h) ? h : "dashboard");
  if (state.user && state.user.mustChangePassword) {
    setTimeout(() => {
      openAccountModal();
      toast("Kamu masih pakai password sementara — ganti dulu di menu Akun.");
    }, 350);
  }
}
async function loadAll() {
  const [items, users, metrics, integrations, activity, workflows, connectorFields, brand, websiteStats, feedback, pipeline, assetsRes, mcpSettings] = await Promise.all([
    api("/api/items"),
    api("/api/users"),
    api("/api/metrics"),
    api("/api/integrations"),
    api("/api/activity?limit=200"),
    api("/api/workflows"),
    api("/api/connector-settings"),
    api("/api/brand"),
    api("/api/website-stats"),
    api("/api/feedback"),
    api("/api/pipeline"),
    api("/api/assets"),
    api("/api/mcp-settings"),
  ]);
  state.items = items.items || [];
  state.users = users.users || [];
  state.metrics = metrics.metrics || [];
  state.integrations = integrations;
  state.activity = activity.activity || [];
  state.workflows = workflows.workflows || [];
  state.connectorFields = connectorFields.fields || {};
  state.brand = brand.brand || null;
  state.strategy = brand.strategy || null;
  state.websiteStats = websiteStats || null;
  state.feedback = feedback.feedback || [];
  state.pipeline = pipeline.pipeline || [];
  state.assets = assetsRes.assets || [];
  state.mcp = mcpSettings || null;
}

/* ---------- nav & routing ---------- */
function renderNav() {
  const pending = state.items.filter((i) => i.status === "pending_review").length;
  const links = [
    { section: "Ruang kerja" },
    { id: "dashboard", label: "Ringkasan" },
    { id: "brain", label: "Brain Dump" },
    { id: "workflows", label: "Alur Produksi", badge: pending || null },
    { id: "kalender", label: "Kalender" },
    { id: "performance", label: "Performa" },
    { id: "brand", label: "Brand & Guideline" },
    { id: "strategi", label: "Strategi Marketing" },
    { id: "pipeline", label: "Pipeline Mingguan" },
    { id: "publish", label: "Publikasi" },
    { section: "Kelola" },
    ...(isAdmin() ? [{ id: "users", label: "Pengguna" }] : []),
    { id: "activity", label: "Aktivitas" },
    { id: "feedback", label: "Laporan" },
    { id: "settings", label: "Pengaturan" },
  ];
  $("#nav").innerHTML = links
    .map((l) => {
      if (l.section) return `<div class="nav-section">${l.section}</div>`;
      return `<button class="nav-item ${state.page === l.id ? "active" : ""}" data-page="${l.id}">
        <span>${l.label}</span>${l.badge ? `<span class="nav-badge">${l.badge}</span>` : ""}
      </button>`;
    })
    .join("");
  $$("#nav .nav-item").forEach((b) => b.addEventListener("click", () => setPage(b.dataset.page)));
}
function renderSidebarUser() {
  const u = state.user;
  const el = $("#sidebarUser");
  el.innerHTML = `
    <div class="avatar avatar-dark">${esc(initials(u.name))}</div>
    <div><div class="name">${esc(u.name)}</div><div class="role">${esc(ROLE_LABELS[u.role] || u.role)}</div></div>`;
  el.onclick = () => openAccountModal();
}
function setPage(page) {
  state.page = page;
  if (location.hash !== "#" + page) history.replaceState(null, "", "#" + page);
  renderNav();
  renderPage();
}
const PAGE_IDS = ["dashboard", "brain", "workflows", "kalender", "performance", "brand", "strategi", "pipeline", "publish", "users", "activity", "feedback", "settings"];
window.addEventListener("hashchange", () => {
  const h = location.hash.replace("#", "");
  if (!state.user || !PAGE_IDS.includes(h) || h === state.page) return;
  state.page = h;
  renderNav();
  renderPage();
});
function renderPage() {
  $$("#nav .nav-item").forEach((b) => b.classList.toggle("active", b.dataset.page === state.page));
  const map = {
    dashboard: renderDashboard,
    brain: renderBrainDump,
    workflows: renderKanban,
    kalender: renderKalender,
    performance: renderPerformance,
    brand: renderBrand,
    strategi: renderStrategy,
    pipeline: renderPipeline,
    publish: renderPublish,
    users: renderUsers,
    activity: renderActivity,
    feedback: renderFeedback,
    settings: renderSettings,
  };
  (map[state.page] || renderDashboard)();
}

/* ---------- shared render helpers ---------- */
function formatBadge(format) {
  const f = FORMATS[format] || { label: format || "Konten", cls: "fmt-article" };
  return `<span class="format-badge ${f.cls}">${esc(f.label)}</span>`;
}
function statusPill(status) {
  return `<span class="status-pill st-${esc(status)}">${esc(STATUS_LABELS[status] || status)}</span>`;
}
function collabAvatars(ids) {
  const list = (ids || []).map(userById).filter(Boolean);
  if (!list.length) return "";
  return `<div class="avatar-stack" title="${esc(list.map((u) => u.name).join(", "))}">${list
    .slice(0, 4)
    .map((u) => `<span class="avatar avatar-sm">${esc(initials(u.name))}</span>`)
    .join("")}</div>`;
}
function claimsList(claims) {
  if (!claims || !claims.length) return `<p class="field-hint">Tidak ada angka di konten ini.</p>`;
  return `<ul class="claim-list">${claims
    .map((c) => `<li><span class="badge-soft claim-${esc(c.type || "illustrative")}">${esc(c.type || "illustrative")}</span>${esc(c.text)}</li>`)
    .join("")}</ul>`;
}
function sourcesList(item) {
  const parts = [];
  if (item.trendRefs && item.trendRefs.length) parts.push(`<div class="meta-row"><span>Trend: ${item.trendRefs.map((r) => `<b>${esc(r)}</b>`).join(", ")}</span></div>`);
  if (item.sources && item.sources.length) {
    parts.push(`<ul class="claim-list">${item.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label || s.url)}</a></li>`).join("")}</ul>`);
  }
  return parts.join("") || `<p class="field-hint">Tidak ada referensi eksternal.</p>`;
}
function previewReel(c) {
  const scenes = c.reel?.scenes || [];
  return `<div class="preview-box">
    ${c.reel?.concept ? `<p class="field-hint" style="margin:0 0 8px">${esc(c.reel.concept)}</p>` : ""}
    <table class="script-table"><thead><tr><th>Waktu</th><th>Visual</th><th>Teks layar</th><th>Voice-over</th></tr></thead><tbody>
    ${scenes.map((s) => `<tr><td>${esc(s.time)}</td><td>${esc(s.visual)}</td><td><b>${esc(s.on_screen)}</b></td><td>${esc(s.voiceover)}</td></tr>`).join("")}
    </tbody></table>
    ${c.reel?.cover ? `<p class="field-hint" style="margin:7px 0 0"><b>Cover:</b> ${esc(c.reel.cover)}</p>` : ""}
    ${c.reel?.audio ? `<p class="field-hint" style="margin:3px 0 0"><b>Audio:</b> ${esc(c.reel.audio)}</p>` : ""}
  </div>`;
}
function previewCarousel(c) {
  return `<div class="slide-list">${(c.slides || []).map((s, i) => `<div class="slide-item"><div class="n">Slide ${i + 1}</div><h4>${esc(s.title)}</h4><p>${esc(s.body)}</p>${s.visual ? `<p class="field-hint" style="margin:4px 0 0">Visual: ${esc(s.visual)}</p>` : ""}</div>`).join("")}</div>`;
}
function previewStory(c) {
  return `<div>${(c.frames || []).map((f, i) => `<div class="frame-item"><div class="preview-label">Frame ${i + 1}</div><p style="margin:0;font-size:13.5px">${esc(f.text)}</p><span class="sticker">${esc(f.sticker)}</span>${f.note ? `<div class="field-hint" style="margin-top:4px">${esc(f.note)}</div>` : ""}</div>`).join("")}</div>`;
}
function previewThread(item) {
  return `<div>${(item.content?.threadPosts || []).map((p, i) => `<div class="thread-item"><div class="preview-label">Post ${i + 1} · ${p.length} karakter</div><p>${esc(p)}</p></div>`).join("")}
    ${item.content?.discussionPrompt ? `<p class="field-hint"><b>Pertanyaan diskusi:</b> ${esc(item.content.discussionPrompt)}</p>` : ""}</div>`;
}
function previewArticle(item) {
  const sections = item.content?.sections || [];
  if (!sections.length) {
    return `<div class="preview-box"><div class="preview-caption">${esc(item.caption || "Belum ada isi artikel.")}</div></div>`;
  }
  return `<div class="preview-box" style="max-height:360px;overflow:auto">
    ${sections.map((s) => `<h4 style="margin:14px 0 4px;font-size:14.5px">${esc(s.h2)}</h4>${(s.paragraphs || []).map((p) => `<p style="margin:0 0 7px;font-size:13px;line-height:1.55">${esc(p)}</p>`).join("")}`).join("")}
  </div>`;
}
function renderPreview(item) {
  const c = item.content || {};
  if (item.format === "single") return `<div class="preview-box"><div class="preview-label">Post tunggal</div><div class="preview-caption">${esc(item.caption || item.hook || "")}</div></div>`;
  if (item.format === "reel") return previewReel(c) + (item.caption ? `<div class="preview-box" style="margin-top:8px"><div class="preview-label">Caption</div><div class="preview-caption">${esc(item.caption)}</div></div>` : "");
  if (item.format === "carousel") return previewCarousel(c) + (item.caption ? `<div class="preview-box" style="margin-top:8px"><div class="preview-label">Caption</div><div class="preview-caption">${esc(item.caption)}</div></div>` : "");
  if (item.format === "story") return previewStory(c);
  if (item.format === "thread") return previewThread(item);
  return previewArticle(item);
}
function briefGrid(item) {
  const b = item.brief || {};
  const rows = [
    ["Tujuan", b.objective],
    ["Audiens", b.audience],
    ["Konteks", b.context],
    ["Goals", b.goals],
    ["Target", b.target],
    ["Pesan utama", b.keyMessage],
    ["Detail kunci", b.keyDetail],
    ["CTA", item.cta || b.cta],
    ["Brief visual", b.visualBrief || item.content?.visualBrief],
    ["Catatan", b.notes],
  ].filter(([, v]) => v);
  if (!rows.length) return "";
  return `<div class="detail-grid">${rows.map(([k, v]) => `<div><div class="k">${esc(k)}</div><div class="v">${esc(v)}</div></div>`).join("")}</div>`;
}
function promptSection(item) {
  const b = item.brief || {};
  const rows = [
    ["Prompt visual", b.promptVisual],
    ["Prompt animasi", b.promptAnimation],
    ["Prompt audio / sound", b.promptAudio],
    ["Prompt caption", b.promptCaption],
  ].filter(([, v]) => v);
  if (!rows.length) return "";
  return `<div><h3>Prompt produksi</h3><div class="prompt-stack">${rows.map(([k, v]) => `<div class="prompt-box">
    <div class="prompt-box-head"><span class="preview-label" style="margin:0">${esc(k)}</span><button class="btn btn-secondary btn-sm" data-copy-text="${esc(encodeURIComponent(v))}">Salin</button></div>
    <div class="prompt-box-body">${esc(v)}</div>
  </div>`).join("")}</div></div>`;
}

/* ---------- dashboard ---------- */
function renderDashboard() {
  const u = state.user;
  const pending = state.items.filter((i) => i.status === "pending_review");
  const approved = state.items.filter((i) => ["approved", "published"].includes(i.status));
  const formatCounts = Object.keys(FORMATS).map((f) => ({ f, n: state.items.filter((i) => i.format === f).length }));
  const maxFmt = Math.max(1, ...formatCounts.map((x) => x.n));
  const totalReach = state.metrics.reduce((a, m) => a + (m.reach || 0), 0);
  const totalEng = state.metrics.reduce((a, m) => a + engagementOf(m), 0);
  const aggEr = totalReach ? (totalEng / totalReach) * 100 : 0;
  const recent = state.activity.slice(0, 7);

  $("#pageTitle").textContent = "Ringkasan";
  $("#pageSub").textContent = `Selamat datang, ${u.name.split(" ")[0]}. Ini kondisi ruang kerja konten hari ini.`;
  $("#pageActions").innerHTML = `<button class="btn btn-secondary" id="dashAddMetric">Tambah performa</button><button class="btn btn-primary" id="dashAddContent">Tambah konten</button>`;
  $("#pageActions #dashAddContent").addEventListener("click", () => openItemModal(null));
  $("#pageActions #dashAddMetric").addEventListener("click", () => openMetricModal());

  $("#pageContent").innerHTML = `
    <div class="stat-grid">
      <div class="stat-card"><div class="stat-label">Total konten</div><div class="stat-value">${state.items.length}</div><div class="stat-meta">${state.items.filter((i) => i.status === "idea").length} ide di Brain Dump</div></div>
      <div class="stat-card"><div class="stat-label">Menunggu review</div><div class="stat-value">${pending.length}</div><div class="stat-meta">${pending.length ? "Perlu keputusan Jizah" : "Antrean bersih"}</div></div>
      <div class="stat-card"><div class="stat-label">Disetujui</div><div class="stat-value">${approved.length}</div><div class="stat-meta">Siap dijadwalkan / dipublikasikan</div></div>
      <div class="stat-card"><div class="stat-label">Engagement rate</div><div class="stat-value">${fmtPercent(aggEr)}</div><div class="stat-meta">${fmtNum(totalReach)} reach dari ${state.metrics.length} entri performa</div></div>
    </div>
    <div class="two-col">
      <div class="card">
        <h3 class="section-title">Antrean review</h3>
        ${pending.length ? pending.slice(0, 4).map((it) => `
          <div class="review-mini">
            <div><div class="t">${esc(it.title)}</div><div class="s">${esc((FORMATS[it.format] || {}).label || it.format)} · ${esc(it.id)} · ${esc(PILLAR_LABELS[it.pillar] || it.pillar || "")}</div></div>
            <button class="btn btn-secondary btn-sm" data-open-review="${esc(it.id)}">Buka</button>
          </div>`).join("") : `<div class="empty" style="padding:22px"><h3>Antrean bersih</h3><p>Belum ada konten yang menunggu persetujuan.</p></div>`}
        ${pending.length ? `<div style="margin-top:12px"><button class="btn btn-ghost btn-sm" id="goReview">Lihat semua antrean →</button></div>` : ""}
      </div>
      <div class="card">
        <h3 class="section-title">Komposisi format</h3>
        ${formatCounts.map(({ f, n }) => `<div class="bar-row"><span>${esc(FORMATS[f].label)}</span><div class="bar-track"><div class="bar-fill ${f === "article" ? "alt" : ""}" style="width:${(n / maxFmt) * 100}%"></div></div><span class="bar-count">${n}</span></div>`).join("")}
      </div>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h3 class="section-title" style="margin:0">Aktivitas terbaru</h3>
        <span class="field-hint">${state.activity.length} catatan</span>
      </div>
      <div class="feed">
        ${recent.length ? recent.map((a) => `<div class="feed-item"><div class="feed-dot"></div><div><b>${esc(a.actor)}</b> · ${esc(a.action)} — ${esc(a.target)}<div class="feed-time">${esc(fmtDateTime(a.at))}</div></div></div>`).join("") : `<div class="field-hint">Belum ada aktivitas.</div>`}
      </div>
    </div>`;

  $$("#pageContent [data-open-review]").forEach((b) => b.addEventListener("click", () => openDrawer(b.dataset.openReview)));
  const go = $("#goReview");
  if (go) go.addEventListener("click", () => setPage("workflows"));
}

/* ---------- brain dump ---------- */
function filteredItems() {
  const { q, format, status, sort } = state.filters;
  let list = state.items.slice();
  if (q.trim()) {
    const needle = q.trim().toLowerCase();
    list = list.filter((it) =>
      [it.title, it.hook, it.caption, it.trade, it.id, (it.hashtags || []).join(" "), (it.tags || []).join(" "), (it.platforms || []).join(" "), PILLAR_LABELS[it.pillar] || ""]
        .join(" ")
        .toLowerCase()
        .includes(needle)
    );
  }
  if (format !== "all") list = list.filter((it) => it.format === format);
  if (status !== "all") list = list.filter((it) => it.status === status);
  const sorter = {
    newest: (a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt),
    oldest: (a, b) => new Date(a.updatedAt || a.createdAt) - new Date(b.updatedAt || b.createdAt),
    title: (a, b) => String(a.title).localeCompare(String(b.title), "id"),
    format: (a, b) => String(a.format).localeCompare(String(b.format)) || String(a.title).localeCompare(String(b.title), "id"),
    status: (a, b) => String(a.status).localeCompare(String(b.status)) || new Date(b.createdAt) - new Date(a.createdAt),
  };
  list.sort(sorter[sort] || sorter.newest);
  return list;
}
function renderBrainDump() {
  $("#pageTitle").textContent = "Brain Dump";
  $("#pageSub").textContent = "Halaman khusus untuk menambah ide & konten baru. Semua konten yang sudah dibuat masuk ke papan Alur Produksi.";
  $("#pageActions").innerHTML = `<button class="btn btn-primary" id="addContent">Tambah konten</button>`;
  $("#pageActions #addContent").addEventListener("click", () => openItemModal(null));

  $("#pageContent").innerHTML = `
    <div class="toolbar">
      <div class="search-box"><span class="search-icon" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14" stroke-linecap="round"/></svg></span><input id="bdSearch" type="search" placeholder="Cari judul, hook, trade, hashtag, ID…" value="${esc(state.filters.q)}"></div>
      <div class="filters" id="bdFormats">
        ${[["all", "Semua"], ["reel", "Reel"], ["carousel", "Carousel"], ["story", "Story"], ["thread", "Thread"], ["ads", "Ads"], ["single", "Single"], ["article", "Artikel SEO"]]
          .map(([v, l]) => `<button class="chip ${state.filters.format === v ? "active" : ""}" data-fmt="${v}">${l}</button>`)
          .join("")}
      </div>
      <select class="select" id="bdStatus" aria-label="Filter status">
        <option value="all">Semua status</option>
        ${Object.entries(STATUS_LABELS).filter(([k]) => !["superseded", "published"].includes(k)).map(([k, l]) => `<option value="${k}" ${state.filters.status === k ? "selected" : ""}>${l}</option>`).join("")}
      </select>
      <select class="select" id="bdSort" aria-label="Urutkan">
        <option value="newest" ${state.filters.sort === "newest" ? "selected" : ""}>Terbaru</option>
        <option value="oldest" ${state.filters.sort === "oldest" ? "selected" : ""}>Terlama</option>
        <option value="title" ${state.filters.sort === "title" ? "selected" : ""}>Judul A–Z</option>
        <option value="format" ${state.filters.sort === "format" ? "selected" : ""}>Format</option>
        <option value="status" ${state.filters.sort === "status" ? "selected" : ""}>Status</option>
      </select>
    </div>
    <div id="bdGrid"></div>`;

  const draw = () => {
    const list = filteredItems();
    $("#bdGrid").innerHTML = list.length
      ? `<div class="field-hint" style="margin:2px 0 10px">${list.length} dari ${state.items.length} konten</div>
         <div class="grid-cards">${list.map(cardHtml).join("")}</div>`
      : `<div class="empty"><h3>Belum ada konten yang cocok</h3><p>Coba kata kunci lain, ubah filter, atau tambahkan konten baru ke Brain Dump.</p><button class="btn btn-primary" id="emptyAdd">Tambah konten</button></div>`;
    $$("#bdGrid .content-card").forEach((c) => c.addEventListener("click", () => openDrawer(c.dataset.id)));
    const ea = $("#emptyAdd");
    if (ea) ea.addEventListener("click", () => openItemModal(null));
  };
  const cardHtml = (it) => `
    <article class="content-card" data-id="${esc(it.id)}">
      <div class="card-top">${formatBadge(it.format)}${statusPill(it.status)}</div>
      <h3 class="card-title">${esc(it.title)}</h3>
      <p class="card-excerpt">${esc(it.hook || it.caption || it.brief?.keyMessage || "")}</p>
      <div class="tags">
        ${it.trade ? `<span class="tag">${esc(it.trade)}</span>` : ""}
        ${(it.tags || []).slice(0, 3).map((t) => `<span class="tag tag-alt">#${esc(t)}</span>`).join("")}
        <span class="tag">${esc(PILLAR_LABELS[it.pillar] || it.pillar || "Umum")}</span>
        ${(it.hashtags || []).slice(0, 1).map((h) => `<span class="tag">${esc(h)}</span>`).join("")}
      </div>
      <div class="card-foot">
        <span class="date">${esc(it.id)}${it.targetDate ? " · Target " + esc(fmtDate(it.targetDate)) : " · " + esc(fmtDate(it.updatedAt || it.createdAt))}</span>
        ${collabAvatars(it.collaborators)}
      </div>
    </article>`;

  $("#bdSearch").addEventListener("input", (e) => { state.filters.q = e.target.value; draw(); });
  $$("#bdFormats .chip").forEach((b) => b.addEventListener("click", () => { state.filters.format = b.dataset.fmt; $$("#bdFormats .chip").forEach((x) => x.classList.toggle("active", x === b)); draw(); }));
  $("#bdStatus").addEventListener("change", (e) => { state.filters.status = e.target.value; draw(); });
  $("#bdSort").addEventListener("change", (e) => { state.filters.sort = e.target.value; draw(); });
  draw();
}

/* ---------- kalender ---------- */
function itemDateKey(it) {
  const s = it.targetDate || it.scheduledAt || it.publishedAt || it.createdAt || "";
  return String(s).slice(0, 10);
}
function calDateFor(it, tab) {
  if (tab === "published" && it.status === "published") return String(it.publishedAt || it.targetDate || it.createdAt || "").slice(0, 10);
  return itemDateKey(it);
}
const KAL_TABS = [["published", "Terpublikasi"], ["planning", "Planning"], ["all", "Semua"]];

function renderKalender() {
  if (!state.calMonth) {
    const d = new Date();
    state.calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }
  if (!state.calTab) state.calTab = "published";
  const [y, m] = state.calMonth.split("-").map(Number);
  const inMonth = (it, tab) => {
    if (tab === "published" && it.status !== "published") return false;
    if (tab === "planning" && it.status === "published") return false;
    const d = calDateFor(it, tab);
    if (!d.startsWith(state.calMonth)) return false;
    if (state.calPlatform && !(it.platforms || []).includes(state.calPlatform)) return false;
    return true;
  };
  const monthItems = state.items.filter((it) => inMonth(it, state.calTab));
  const tabCounts = Object.fromEntries(KAL_TABS.map(([k]) => [k, state.items.filter((it) => inMonth(it, k)).length]));
  const byDay = {};
  for (const it of monthItems) {
    const day = Number(calDateFor(it, state.calTab).slice(8, 10));
    (byDay[day] = byDay[day] || []).push(it);
  }
  const published = monthItems.filter((i) => i.status === "published").length;
  const formatCounts = {};
  for (const it of monthItems) formatCounts[it.format] = (formatCounts[it.format] || 0) + 1;
  const firstDow = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(y, m, 0).getDate();
  const today = new Date().toISOString().slice(0, 10);
  const prevDays = new Date(y, m - 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(`<div class="cal-cell dim"><div class="cal-date">${prevDays - firstDow + i + 1}</div></div>`);
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = `${state.calMonth}-${String(day).padStart(2, "0")}`;
    const items = (byDay[day] || []).slice().sort((a, b) => String(a.id).localeCompare(String(b.id)));
    cells.push(`<div class="cal-cell${dateKey === today ? " today" : ""}">
      <div class="cal-date"><span>${day}</span>${items.length ? `<span class="cal-count">${items.length}</span>` : ""}</div>
      ${items.map((it) => {
        const thumb = it.thumbnailUrl
          ? `<img src="${esc(it.thumbnailUrl)}" alt="" loading="lazy">`
          : `<span class="cal-thumb-fallback" style="background:${it.format === "reel" ? "#fcb208" : it.format === "carousel" ? "#5a2eef" : it.format === "story" ? "#a1257d" : it.format === "thread" ? "#2e047c" : it.format === "ads" ? "#0b6b5e" : "#fb5c07"}">${esc((FORMATS[it.format]?.label || "?").slice(0, 1))}</span>`;
        return `<button class="cal-item ${FORMATS[it.format]?.cls || "fmt-article"}${it.status === "published" ? " published" : ""}" data-cal-item="${esc(it.id)}" title="${esc(it.title)} · ${esc(STATUS_LABELS[it.status] || it.status)}">
          <span class="cal-thumb">${thumb}</span><span class="cal-item-title">${it.status === "published" ? "✓ " : ""}${esc(it.title)}</span>
        </button>`;
      }).join("")}
    </div>`);
  }
  const tail = (firstDow + daysInMonth) % 7;
  for (let i = 1; i <= (tail ? 7 - tail : 0); i++) cells.push(`<div class="cal-cell dim"><div class="cal-date">${i}</div></div>`);

  $("#pageTitle").textContent = "Kalender";
  $("#pageSub").textContent = "Rekap konten per bulan. Tab Terpublikasi menampilkan konten yang sudah tayang beserta thumbnail-nya; tab Planning untuk rencana yang belum tayang.";
  $("#pageActions").innerHTML = "";
  $("#pageContent").innerHTML = `
    <div class="tab-row cal-tabs">
      ${KAL_TABS.map(([k, label]) => `<button class="chip ${state.calTab === k ? "active" : ""}" data-cal-tab="${k}">${label} · ${tabCounts[k]}</button>`).join("")}
    </div>
    <div class="cal-top">
      <button class="btn btn-secondary btn-sm" id="calPrev" aria-label="Bulan sebelumnya">‹</button>
      <div class="cal-month">${MONTH_NAMES[m - 1]} ${y}</div>
      <button class="btn btn-secondary btn-sm" id="calNext" aria-label="Bulan berikutnya">›</button>
      <select class="select" id="calPlatform" aria-label="Filter platform">
        <option value="">Semua platform</option>
        ${PLATFORM_OPTIONS.map(([v, l]) => `<option value="${v}" ${state.calPlatform === v ? "selected" : ""}>${l}</option>`).join("")}
      </select>
      <span class="field-hint">${monthItems.length} konten · ${published} terposting · ${Object.entries(formatCounts).map(([f, c]) => `${FORMATS[f]?.label || f} ${c}`).join(" · ") || "belum ada"}</span>
    </div>
    <div class="cal-grid">
      ${["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => `<div class="cal-dow">${d}</div>`).join("")}
      ${cells.join("")}
    </div>
    <div class="cal-legend">
      <span><span class="cal-dot fmt-reel"></span>Reel</span>
      <span><span class="cal-dot fmt-carousel"></span>Carousel</span>
      <span><span class="cal-dot fmt-story"></span>Story</span>
      <span><span class="cal-dot fmt-thread"></span>Thread</span>
      <span><span class="cal-dot fmt-ads"></span>Ads</span>
      <span><span class="cal-dot fmt-article"></span>Artikel</span>
      <span><span class="cal-dot" style="background:var(--accent)"></span>✓ = sudah dipublikasikan</span>
    </div>`;

  $$("[data-cal-tab]").forEach((b) => b.addEventListener("click", () => { state.calTab = b.dataset.calTab; renderKalender(); }));
  const step = (delta) => {
    const d = new Date(y, m - 1 + delta, 1);
    state.calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    renderKalender();
  };
  $("#calPrev").addEventListener("click", () => step(-1));
  $("#calNext").addEventListener("click", () => step(1));
  $("#calPlatform").addEventListener("change", (e) => { state.calPlatform = e.target.value; renderKalender(); });
  $$("[data-cal-item]").forEach((el) => el.addEventListener("click", () => openDrawer(el.dataset.calItem)));
}

/* ---------- alur produksi ---------- */
function openWorkflowModal(id) {
  const wf = id ? state.workflows.find((w) => w.id === id) : null;
  const w = wf || {
    name: "", format: "reel", platforms: ["instagram"], assignee: "", cadence: "",
    steps: ["Riset", "Hook", "Script", "Prompt Visual", "Caption + Hashtag", "Review", "Approval", "Publish"],
    brief_template: "", visual_prompt: "", animation_prompt: "", audio_prompt: "", caption_prompt: "", notes: "",
  };
  const setPlats = new Set(w.platforms || []);
  const setSteps = new Set(w.steps || []);
  const body = `
    <form id="wfForm">
      <div class="form-grid">
        <div class="field full"><label class="field-label">Nama alur *</label><input class="input" id="wfName" required value="${esc(w.name)}" placeholder="Contoh: Reel — hook + 3 poin"></div>
        <div class="field"><label class="field-label">Format konten</label><select class="select" id="wfFormat" style="width:100%">
          ${Object.entries(FORMATS).filter(([k]) => k !== "single").map(([k, v]) => `<option value="${k}" ${w.format === k ? "selected" : ""}>${esc(v.label)}</option>`).join("")}
        </select></div>
        <div class="field"><label class="field-label">PIC default</label><input class="input" id="wfAssignee" value="${esc(w.assignee || "")}" placeholder="Nama penanggung jawab"></div>
        <div class="field"><label class="field-label">Frekuensi</label><input class="input" id="wfCadence" value="${esc(w.cadence || "")}" placeholder="3x per minggu"></div>
        <div class="field full"><label class="field-label">Platform</label>
          <div class="filters">${PLATFORM_OPTIONS.map(([v, l]) => `<label class="chip" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer"><input type="checkbox" class="wf-plat" value="${esc(v)}" ${setPlats.has(v) ? "checked" : ""}> ${esc(l)}</label>`).join("")}</div>
        </div>
        <div class="field full"><label class="field-label">Langkah produksi</label>
          <div class="filters">${WORKFLOW_STEPS.map((s) => `<label class="chip" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer"><input type="checkbox" class="wf-step" value="${esc(s)}" ${setSteps.has(s) ? "checked" : ""}> ${esc(s)}</label>`).join("")}</div>
        </div>
        <div class="field full"><label class="field-label">Template brief</label><textarea class="textarea" id="wfBrief" rows="3" placeholder="Kerangka brief yang dipakai setiap konten dari alur ini">${esc(w.brief_template || "")}</textarea></div>
        <div class="field full"><label class="field-label">Prompt visual</label><textarea class="textarea" id="wfVisual" rows="2">${esc(w.visual_prompt || "")}</textarea></div>
        <div class="field full"><label class="field-label">Prompt animasi</label><textarea class="textarea" id="wfAnim" rows="2">${esc(w.animation_prompt || "")}</textarea></div>
        <div class="field full"><label class="field-label">Prompt audio / sound</label><textarea class="textarea" id="wfAudio" rows="2">${esc(w.audio_prompt || "")}</textarea></div>
        <div class="field full"><label class="field-label">Prompt caption</label><textarea class="textarea" id="wfCaption" rows="2">${esc(w.caption_prompt || "")}</textarea></div>
        <div class="field full"><label class="field-label">Catatan</label><textarea class="textarea" id="wfNotes" rows="2">${esc(w.notes || "")}</textarea></div>
      </div>
    </form>`;

  openModal(wf ? `Ubah alur · ${wf.id}` : "Alur baru", "Template ini jadi resep produksi: langkah, brief, dan prompt siap pakai.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="saveWf">${wf ? "Simpan perubahan" : "Simpan alur"}</button>`,
    (root) => {
      $("#saveWf", root).addEventListener("click", async () => {
        const payload = {
          name: $("#wfName", root).value.trim(),
          format: $("#wfFormat", root).value,
          assignee: $("#wfAssignee", root).value.trim(),
          cadence: $("#wfCadence", root).value.trim(),
          platforms: $$(".wf-plat", root).filter((c) => c.checked).map((c) => c.value),
          steps: $$(".wf-step", root).filter((c) => c.checked).map((c) => c.value),
          brief_template: $("#wfBrief", root).value,
          visual_prompt: $("#wfVisual", root).value,
          animation_prompt: $("#wfAnim", root).value,
          audio_prompt: $("#wfAudio", root).value,
          caption_prompt: $("#wfCaption", root).value,
          notes: $("#wfNotes", root).value,
        };
        if (!payload.name) return toast("Nama alur wajib diisi.");
        try {
          if (wf) await api(`/api/workflows/${encodeURIComponent(wf.id)}`, { method: "PATCH", body: JSON.stringify(payload) });
          else await api("/api/workflows", { method: "POST", body: JSON.stringify(payload) });
          closeModal();
          await loadAll();
          renderNav();
          renderPage();
          toast("Alur tersimpan.");
        } catch (e) { toast(e.message); }
      });
    });
}

/* ---------- alur produksi (kanban) ---------- */
const KANBAN_COLS = [
  { id: "idea", label: "Ide" },
  { id: "draft", label: "Draft" },
  { id: "pending_review", label: "Menunggu review" },
  { id: "approved", label: "Disetujui" },
  { id: "scheduled", label: "Terjadwal" },
  { id: "published", label: "Terposting" },
];

async function changeItemStatus(id, status) {
  try {
    await api(`/api/items/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    await loadAll();
    renderNav();
    renderKanban();
    toast(`${id} → ${STATUS_LABELS[status] || status}`);
  } catch (e) { toast(e.message); }
}

function kanbanCardHtml(it) {
  const opts = KANBAN_COLS.map((c) => `<option value="${c.id}" ${it.status === c.id ? "selected" : ""}>${c.label}</option>`).join("");
  return `<article class="kb-card" data-id="${esc(it.id)}" draggable="${canEdit() ? "true" : "false"}">
    <div class="kb-card-top">${formatBadge(it.format)}<span class="field-hint">${esc(it.id)}</span></div>
    <h4 class="kb-card-title">${esc(it.title)}</h4>
    <div class="kb-card-meta">
      ${(it.platforms || []).slice(0, 3).map((p) => `<span class="tag">${esc(p)}</span>`).join("")}
      ${it.targetDate ? `<span class="field-hint">${esc(fmtDate(it.targetDate))}</span>` : ""}
      ${collabAvatars(it.collaborators)}
    </div>
    ${canEdit() ? `<select class="select kb-status" data-id="${esc(it.id)}" aria-label="Ubah status ${esc(it.id)}">${opts}</select>` : ""}
  </article>`;
}

function renderKanban() {
  $("#pageTitle").textContent = "Alur Produksi";
  $("#pageSub").textContent = "Proses produksi konten: geser kartu ke kolom lain untuk update status, atau pakai dropdown di kartu. Klik kartu untuk membuka detail.";
  const pending = state.items.filter((i) => i.status === "pending_review").length;
  $("#pageActions").innerHTML = `${isAdmin() ? `<button class="btn btn-secondary" id="kbRej">${state.kanbanShowRejected ? "Sembunyikan ditolak" : "Tampilkan ditolak"}</button>` : ""}${canEdit() ? `<button class="btn btn-primary" id="kbAdd" style="margin-left:8px">Tambah konten</button>` : ""}`;
  const add = $("#kbAdd");
  if (add) add.addEventListener("click", () => openItemModal(null));
  const rj = $("#kbRej");
  if (rj) rj.addEventListener("click", () => { state.kanbanShowRejected = !state.kanbanShowRejected; renderKanban(); });

  const rejected = state.kanbanShowRejected ? state.items.filter((i) => i.status === "rejected") : [];
  const colHtml = (id, label, list) => {
    const shown = list.slice(0, 40);
    return `<section class="kb-col" data-col="${id}">
      <header class="kb-head"><span class="kb-title">${label}</span><span class="kb-count">${list.length}</span></header>
      <div class="kb-body">
        ${shown.map(kanbanCardHtml).join("")}
        ${list.length > shown.length ? `<div class="field-hint" style="padding:6px 2px">+ ${list.length - shown.length} lainnya — lihat di Brain Dump</div>` : ""}
      </div>
    </section>`;
  };
  const board = KANBAN_COLS.map((c) => colHtml(c.id, c.label, state.items.filter((i) => i.status === c.id))).join("");
  const rejHtml = rejected.length ? colHtml("rejected", "Ditolak", rejected) : "";

  $("#pageContent").innerHTML = `
    <div class="kb-wrap">${board}${rejHtml}</div>
    <div class="field-hint" style="margin-top:10px">${pending ? `${pending} konten menunggu review.` : "Tidak ada konten yang menunggu review."} Geser kartu (desktop) atau ganti status lewat dropdown di kartu (mobile).</div>`;

  $$("#pageContent .kb-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("select")) return;
      openDrawer(card.dataset.id);
    });
  });
  $$("#pageContent .kb-status").forEach((sel) => sel.addEventListener("change", () => changeItemStatus(sel.dataset.id, sel.value)));

  if (canEdit()) {
    let dragId = null;
    $$("#pageContent .kb-card").forEach((card) => {
      card.addEventListener("dragstart", (e) => {
        dragId = card.dataset.id;
        card.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        try { e.dataTransfer.setData("text/plain", card.dataset.id); } catch { /* ignore */ }
      });
      card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
        dragId = null;
        $$("#pageContent .kb-col").forEach((c) => c.classList.remove("drop-hover"));
      });
    });
    $$("#pageContent .kb-col").forEach((col) => {
      col.addEventListener("dragover", (e) => { if (!dragId) return; e.preventDefault(); col.classList.add("drop-hover"); });
      col.addEventListener("dragleave", () => col.classList.remove("drop-hover"));
      col.addEventListener("drop", (e) => {
        e.preventDefault();
        col.classList.remove("drop-hover");
        const id = dragId || e.dataTransfer.getData("text/plain");
        const status = col.dataset.col;
        if (!id || !status) return;
        const it = itemById(id);
        if (it && it.status !== status) changeItemStatus(id, status);
      });
    });
  }
}

/* ---------- brand & guideline ---------- */
function openBrandModal() {
  const b = state.brand || {};
  const body = `<div class="form-grid">
    <div class="field full"><label class="field-label">Tagline</label><input class="input" id="brTagline" value="${esc(b.tagline || "")}"></div>
    <div class="field full"><label class="field-label">Positioning</label><textarea class="textarea" id="brPos" rows="2">${esc(b.positioning || "")}</textarea></div>
    <div class="field full"><label class="field-label">Personality</label><textarea class="textarea" id="brPers" rows="2">${esc(b.personality || "")}</textarea></div>
    <div class="field full"><label class="field-label">Tone &amp; voice</label><textarea class="textarea" id="brTone" rows="2">${esc(b.toneOfVoice || "")}</textarea></div>
    <div class="field full"><label class="field-label">Visual guide</label><textarea class="textarea" id="brVisual" rows="2">${esc(b.visualGuide || "")}</textarea></div>
    <div class="field full"><label class="field-label">Visual prompt</label><textarea class="textarea" id="brPrompt" rows="3">${esc(b.visualPrompt || "")}</textarea></div>
    <div class="field full"><label class="field-label">Lakukan</label><textarea class="textarea" id="brDos" rows="2">${esc(b.dos || "")}</textarea></div>
    <div class="field full"><label class="field-label">Hindari</label><textarea class="textarea" id="brDonts" rows="2">${esc(b.donts || "")}</textarea></div>
  </div>`;
  openModal("Edit brand guideline", "Guideline dipakai semua editor sebagai referensi.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="saveBrand">Simpan guideline</button>`,
    (root) => {
      $("#saveBrand", root).addEventListener("click", async () => {
        const brand = {
          ...(state.brand || {}),
          tagline: $("#brTagline", root).value.trim(),
          positioning: $("#brPos", root).value.trim(),
          personality: $("#brPers", root).value.trim(),
          toneOfVoice: $("#brTone", root).value.trim(),
          visualGuide: $("#brVisual", root).value.trim(),
          visualPrompt: $("#brPrompt", root).value.trim(),
          dos: $("#brDos", root).value.trim(),
          donts: $("#brDonts", root).value.trim(),
        };
        try {
          await api("/api/brand", { method: "PUT", body: JSON.stringify({ brand }) });
          closeModal();
          await loadAll();
          renderBrand();
          toast("Brand guideline disimpan.");
        } catch (e) { toast(e.message); }
      });
    });
}

function renderBrand() {
  const b = state.brand || {};
  $("#pageTitle").textContent = "Brand & Guideline";
  $("#pageSub").textContent = "Referensi brand lengkap (logo, warna, personality, tone of voice, visual guide) dan template prompt per format supaya semua konten konsisten.";
  $("#pageActions").innerHTML = `${canEdit() ? `<button class="btn btn-secondary" id="editBrand">Edit guideline</button><button class="btn btn-primary" id="newTpl" style="margin-left:8px">Template baru</button>` : ""}`;
  const eb = $("#editBrand");
  if (eb) eb.addEventListener("click", openBrandModal);
  const nt = $("#newTpl");
  if (nt) nt.addEventListener("click", () => openWorkflowModal(null));

  const colors = (b.colors || []).map((c) => `<div class="swatch">
      <span class="swatch-chip" style="background:${esc(c.hex)}"></span>
      <div><b>${esc(c.name)}</b> <span class="field-hint">${esc(c.hex)}</span><div class="field-hint">${esc(c.usage || "")}</div></div>
    </div>`).join("");

  const tabs = [["visual", "Visual"], ["konten", "Konten"], ["riset", "Riset"], ["editor", "Editor"]];
  const library = PROMPT_LIBRARY.filter((p) => p.cat === state.promptTab);

  $("#pageContent").innerHTML = `
    <div class="card brand-card">
      <div class="brand-head">
        <img src="assets/logo-full.png" alt="ALUN2" class="brand-logo-lg">
        <div>
          <div class="brand-sub-line">MarkApp</div>
          <h2 class="brand-name-lg">${esc(b.name || "ALUN2")}</h2>
          <p class="field-hint" style="margin:2px 0 0">${esc(b.tagline || "")}</p>
        </div>
      </div>
      <p style="margin:14px 0 0;font-weight:600">${esc(b.positioning || "")}</p>
      <div class="brand-grid">
        <div class="brand-item"><div class="k">Personality</div><div class="v">${esc(b.personality || "")}</div></div>
        <div class="brand-item"><div class="k">Tone &amp; voice</div><div class="v">${esc(b.toneOfVoice || "")}</div></div>
        <div class="brand-item"><div class="k">Visual guide</div><div class="v">${esc(b.visualGuide || "")}</div></div>
        <div class="brand-item"><div class="k">Visual prompt</div><div class="v" style="white-space:pre-wrap">${esc(b.visualPrompt || "")}</div></div>
        <div class="brand-item"><div class="k">Lakukan</div><div class="v">${esc(b.dos || "")}</div></div>
        <div class="brand-item"><div class="k">Hindari</div><div class="v">${esc(b.donts || "")}</div></div>
      </div>
      <h3 class="section-title" style="margin-top:16px">Warna brand</h3>
      <div class="swatches">${colors}</div>
    </div>

    <div class="card" style="margin-top:12px">
      <div class="card-top" style="align-items:center">
        <div>
          <h3 class="section-title" style="margin:0">Aset brand</h3>
          <p class="field-hint" style="margin:4px 0 0">Unduh logo, palet, dan visual pendukung untuk dipakai di konten atau brief desainer.</p>
        </div>
        ${canEdit() ? `<label class="btn btn-secondary btn-sm" style="cursor:pointer">Unggah aset<input type="file" id="assetFile" class="hidden" accept="image/png,image/jpeg,image/webp,image/svg+xml,application/pdf"></label>` : ""}
      </div>
      <div class="asset-grid">
        ${state.assets.map((a) => `<div class="asset-card">
          <div class="asset-thumb">${(a.mime || "").startsWith("image/") || /\.(png|jpe?g|webp|svg)$/i.test(a.url) ? `<img src="${esc(hostUrl(a.url))}" alt="${esc(a.name)}" loading="lazy">` : `<span class="asset-fileext">${esc((a.name.split(".").pop() || "FILE").toUpperCase().slice(0, 4))}</span>`}</div>
          <div class="asset-meta">
            <div class="asset-name">${esc(a.name)}</div>
            <div class="field-hint">${a.builtin ? "Aset bawaan" : `${a.uploadedBy ? esc(a.uploadedBy) + " · " : ""}${a.size ? Math.round(a.size / 1024) + " KB" : "Diunggah"}`}</div>
          </div>
          <div class="asset-actions">
            <a class="btn btn-secondary btn-sm" href="${esc(hostUrl(a.url))}" download="${esc(a.name)}" target="_blank" rel="noopener">Unduh</a>
            ${canEdit() && !a.builtin ? `<button class="btn btn-ghost btn-sm" data-del-asset="${esc(a.id)}">Hapus</button>` : ""}
          </div>
        </div>`).join("")}
      </div>
    </div>

    <h3 class="section-title" style="margin:18px 0 10px">Template format &amp; prompt <span class="field-hint" style="font-weight:500;margin-left:6px">${state.workflows.length} template — salin prompt atau buat konten langsung</span></h3>
    <div class="wf-grid">${state.workflows.map((w) => `
      <article class="card wf-card">
        <div class="card-top">${formatBadge(w.format)}${w.cadence ? `<span class="tag">${esc(w.cadence)}</span>` : ""}</div>
        <h3 class="card-title" style="margin-top:8px">${esc(w.name)}</h3>
        <div class="tags">
          ${w.assignee ? `<span class="tag">PIC: ${esc(w.assignee)}</span>` : ""}
          ${(w.platforms || []).map((p) => `<span class="tag">${esc((PLATFORM_OPTIONS.find(([v]) => v === p) || [p, p])[1])}</span>`).join("")}
        </div>
        <div class="wf-steps">${(w.steps || []).map((st) => `<span class="wf-step">${esc(st)}</span>`).join("")}</div>
        ${w.brief_template ? `<div class="wf-prompt">${esc(w.brief_template)}</div>` : ""}
        ${w.visual_prompt ? `<div class="wf-prompt">${esc(w.visual_prompt)}</div>` : ""}
        <div class="wf-actions">
          ${canEdit() ? `<button class="btn btn-primary btn-sm" data-run-wf="${esc(w.id)}">Buat konten dari template</button>` : ""}
          ${w.visual_prompt ? `<button class="btn btn-secondary btn-sm" data-copy-wf="${esc(w.id)}">Salin prompt</button>` : ""}
          ${canEdit() ? `<button class="btn btn-secondary btn-sm" data-edit-wf="${esc(w.id)}">Edit</button>` : ""}
          ${canEdit() ? `<button class="btn btn-ghost btn-sm" data-del-wf="${esc(w.id)}">Hapus</button>` : ""}
        </div>
        <textarea class="raw hidden" id="wfp-${esc(w.id)}" readonly>${esc([w.visual_prompt, w.animation_prompt, w.audio_prompt, w.caption_prompt].filter(Boolean).join("\n\n"))}</textarea>
      </article>`).join("")}</div>

    <h3 class="section-title" style="margin:18px 0 10px">Pustaka prompt</h3>
    <div class="tab-row">
      ${tabs.map(([id, label]) => `<button class="chip ${state.promptTab === id ? "active" : ""}" data-prompt-tab="${id}">${label}</button>`).join("")}
    </div>
    <div class="prompt-grid">
      ${library.map((p) => `<div class="prompt-card">
        <div class="cat">${esc(p.cat)}</div>
        <h3>${esc(p.title)}</h3>
        <p class="field-hint" style="margin:0">${esc(p.hint)}</p>
        <pre>${esc(p.body)}</pre>
        <div class="prompt-foot"><span class="hint">${wordCount(p.body)} kata</span><button class="btn btn-secondary btn-sm" data-copy-prompt="${esc(p.id)}">Salin</button></div>
        <textarea class="raw hidden" id="${esc(p.id)}" readonly>${esc(p.body)}</textarea>
      </div>`).join("")}
    </div>`;

  $$("#pageContent [data-prompt-tab]").forEach((btn) => btn.addEventListener("click", () => { state.promptTab = btn.dataset.promptTab; renderBrand(); }));
  $$("#pageContent [data-copy-prompt]").forEach((btn) => btn.addEventListener("click", () => copyFromTextarea(btn.dataset.copyPrompt, btn)));
  $$("#pageContent [data-copy-wf]").forEach((btn) => btn.addEventListener("click", () => copyFromTextarea(`wfp-${btn.dataset.copyWf}`, btn)));
  $$("#pageContent [data-edit-wf]").forEach((btn) => btn.addEventListener("click", () => openWorkflowModal(btn.dataset.editWf)));
  $$("#pageContent [data-run-wf]").forEach((btn) => btn.addEventListener("click", async () => {
    try {
      const res = await api(`/api/workflows/${encodeURIComponent(btn.dataset.runWf)}/run`, { method: "POST", body: JSON.stringify({}) });
      toast(`Konten ${res.item.id} dibuat dari template.`);
      await loadAll();
      renderNav();
      renderBrand();
      openDrawer(res.item.id);
    } catch (e) { toast(e.message); }
  }));
  $$("#pageContent [data-del-wf]").forEach((btn) => btn.addEventListener("click", async () => {
    if (!confirm("Hapus template ini?")) return;
    try {
      await api(`/api/workflows/${encodeURIComponent(btn.dataset.delWf)}`, { method: "DELETE" });
      toast("Template dihapus.");
      await loadAll();
      renderBrand();
    } catch (e) { toast(e.message); }
  }));
  const af = $("#assetFile");
  if (af) af.addEventListener("change", async () => {
    const file = af.files && af.files[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { toast("Ukuran file maksimal 4 MB."); af.value = ""; return; }
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(fr.result);
        fr.onerror = () => reject(new Error("Gagal membaca file."));
        fr.readAsDataURL(file);
      });
      await api("/api/assets", { method: "POST", body: JSON.stringify({ name: file.name.replace(/\.[^.]+$/, ""), dataUrl }) });
      toast("Aset diunggah.");
      await loadAll();
      renderBrand();
    } catch (e) { toast(e.message); af.value = ""; }
  });
  $$("#pageContent [data-del-asset]").forEach((btn) => btn.addEventListener("click", async () => {
    if (!confirm("Hapus aset ini?")) return;
    try {
      await api(`/api/assets/${encodeURIComponent(btn.dataset.delAsset)}`, { method: "DELETE" });
      toast("Aset dihapus.");
      await loadAll();
      renderBrand();
    } catch (e) { toast(e.message); }
  }));
}

/* ---------- strategi marketing ---------- */
function renderStrategy() {
  const st = state.strategy || {};
  $("#pageTitle").textContent = "Strategi Marketing";
  $("#pageSub").textContent = "Ringkasan rencana strategis 12 bulan ALUN2: target, funnel, model bisnis, dan aturan komunikasi — jadi acuan saat membuat konten.";
  $("#pageActions").innerHTML = state.user.role === "super_admin" ? `<button class="btn btn-secondary" id="editStrategy">Edit strategi</button>` : "";
  const es = $("#editStrategy");
  if (es) es.addEventListener("click", openStrategyModal);
  $("#pageContent").innerHTML = `
    <div class="stat-grid" style="margin-bottom:12px">
      <div class="stat-card"><div class="stat-label">Target 12 bulan</div><div class="stat-value" style="font-size:22px">${esc(st.target || "—")}</div><div class="stat-meta">Rencana strategis ALUN2</div></div>
      <div class="stat-card" style="grid-column: span 2"><div class="stat-label">KPI utama</div><div class="stat-value" style="font-size:16px;line-height:1.4">${esc(st.kpi || "—")}</div></div>
      <div class="stat-card"><div class="stat-label">Fokus</div><div class="stat-value" style="font-size:15px;line-height:1.3">Low effort,<br>high impact</div><div class="stat-meta">Rakit cepat, tumbuh bareng</div></div>
    </div>
    <div class="two-col">
      <div class="card">
        <h3 class="section-title">Ringkasan</h3>
        <p style="margin:0 0 8px">${esc(st.summary || "")}</p>
        <p class="field-hint" style="margin:0"><b>Audiens:</b> ${esc(st.audience || "")}</p>
      </div>
      <div class="card">
        <h3 class="section-title">Aturan komunikasi</h3>
        <ul class="rule-list">${(st.rules || []).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      </div>
    </div>
    <h3 class="section-title" style="margin:18px 0 10px">Funnel &amp; pintu masuk</h3>
    <div class="funnel-grid">${(st.funnels || []).map((f) => `<div class="card funnel-card">
      <div class="funnel-stage">${esc(f.stage)}</div>
      <h3 class="card-title">${esc(f.label)}</h3>
      <p class="field-hint" style="margin:6px 0 8px">${esc(f.desc)}</p>
      <div class="tags"><span class="tag tag-alt">Format: ${esc(f.format || "")}</span></div>
    </div>`).join("")}</div>
    <h3 class="section-title" style="margin:18px 0 10px">Empat aliran revenue <span class="field-hint" style="font-weight:500;margin-left:6px">proyeksi 2027</span></h3>
    <div class="brand-grid">${(st.revenue || []).map((r) => `<div class="brand-item">
      <div class="k">${esc(r.name)}</div>
      ${r.value ? `<div class="rev-value">${esc(r.value)}</div>` : ""}
      <div class="v">${esc(r.detail)}</div>
    </div>`).join("")}</div>
    ${(st.pricing || []).length ? `<h3 class="section-title" style="margin:18px 0 10px">Harga berlaku <span class="field-hint" style="font-weight:500;margin-left:6px">${esc(st.pricingNote || "")}</span></h3>
    <div class="brand-grid">${st.pricing.map((p) => `<div class="brand-item">
      <div class="k">${esc(p.name)}</div>
      <div class="rev-value" style="font-size:16px">${esc(p.price)}</div>
      <div class="v">${esc(p.terms)}</div>
    </div>`).join("")}</div>` : ""}
    ${st.booking ? `<div class="card" style="margin-top:12px">
      <h3 class="section-title">Booking &amp; konversi</h3>
      <div class="detail-grid">
        <div><div class="k">Sales call / tahun</div><div class="v">${st.booking.salesCallPerYear} (≈ ${st.booking.salesCallPerMonth} per bulan)</div></div>
        <div><div class="k">Konversi</div><div class="v">${esc(st.booking.conversion)}</div></div>
      </div>
      <button class="btn btn-primary btn-sm" id="goPipeline" style="margin-top:10px">Buka laporan pipeline mingguan →</button>
    </div>` : ""}`;
  const gp = document.getElementById("goPipeline");
  if (gp) gp.addEventListener("click", () => setPage("pipeline"));
}

function openStrategyModal() {
  const st = state.strategy || {};
  const bk = st.booking || {};
  const lines = (arr, keys) => (arr || []).map((x) => keys.map((k) => x[k] || "").join(" | ")).join("\n");
  const body = `<div class="form-grid">
    <div class="field full"><label class="field-label">Target 12 bulan</label><input class="input" id="stTarget" value="${esc(st.target || "")}"></div>
    <div class="field full"><label class="field-label">KPI utama</label><textarea class="textarea" id="stKpi" rows="2">${esc(st.kpi || "")}</textarea></div>
    <div class="field full"><label class="field-label">Ringkasan</label><textarea class="textarea" id="stSummary" rows="3">${esc(st.summary || "")}</textarea></div>
    <div class="field full"><label class="field-label">Audiens</label><textarea class="textarea" id="stAudience" rows="2">${esc(st.audience || "")}</textarea></div>
    <div class="field"><label class="field-label">Sales call per tahun</label><input class="input" id="stBkYear" type="number" value="${esc(bk.salesCallPerYear || "")}"></div>
    <div class="field"><label class="field-label">Sales call per bulan</label><input class="input" id="stBkMonth" type="number" value="${esc(bk.salesCallPerMonth || "")}"></div>
    <div class="field full"><label class="field-label">Konversi</label><input class="input" id="stBkConv" value="${esc(bk.conversion || "")}"></div>
    <div class="field full"><label class="field-label">Funnel &amp; pintu masuk <span class="field-hint">satu per baris: tahap | judul | deskripsi | format</span></label><textarea class="textarea" id="stFunnels" rows="4">${esc(lines(st.funnels, ["stage", "label", "desc", "format"]))}</textarea></div>
    <div class="field full"><label class="field-label">Aliran revenue <span class="field-hint">satu per baris: nama | nilai | detail</span></label><textarea class="textarea" id="stRevenue" rows="4">${esc(lines(st.revenue, ["name", "value", "detail"]))}</textarea></div>
    <div class="field full"><label class="field-label">Harga berlaku <span class="field-hint">satu per baris: nama | harga | ketentuan</span></label><textarea class="textarea" id="stPricing" rows="4">${esc(lines(st.pricing, ["name", "price", "terms"]))}</textarea></div>
    <div class="field full"><label class="field-label">Catatan harga</label><input class="input" id="stPricingNote" value="${esc(st.pricingNote || "")}"></div>
    <div class="field full"><label class="field-label">Aturan komunikasi <span class="field-hint">satu per baris</span></label><textarea class="textarea" id="stRules" rows="4">${esc((st.rules || []).join("\n"))}</textarea></div>
  </div>`;
  const parse = (id, keys) => {
    const el = $(id);
    return el.value.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
      const parts = l.split("|").map((x) => x.trim());
      const o = {};
      keys.forEach((k, i) => { o[k] = parts[i] || ""; });
      return o;
    });
  };
  openModal("Edit strategi marketing", "Perubahan langsung tersimpan dan jadi acuan semua konten baru.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="saveStrategy">Simpan strategi</button>`,
    (root) => {
      $("#saveStrategy", root).addEventListener("click", async () => {
        const next = {
          target: $("#stTarget", root).value.trim(),
          kpi: $("#stKpi", root).value.trim(),
          summary: $("#stSummary", root).value.trim(),
          audience: $("#stAudience", root).value.trim(),
          booking: {
            salesCallPerYear: Number($("#stBkYear", root).value) || 0,
            salesCallPerMonth: Number($("#stBkMonth", root).value) || 0,
            conversion: $("#stBkConv", root).value.trim(),
          },
          funnels: parse("#stFunnels", ["stage", "label", "desc", "format"]),
          revenue: parse("#stRevenue", ["name", "value", "detail"]),
          pricing: parse("#stPricing", ["name", "price", "terms"]),
          pricingNote: $("#stPricingNote", root).value.trim(),
          rules: $("#stRules", root).value.split("\n").map((x) => x.trim()).filter(Boolean),
        };
        try {
          const r = await api("/api/strategy", { method: "PUT", body: JSON.stringify({ strategy: next }) });
          state.strategy = r.strategy;
          closeModal();
          toast("Strategi marketing diperbarui.");
          renderStrategy();
        } catch (e) { toast(e.message); }
      });
    });
}

/* ---------- simulasi postingan per format ---------- */
function postSimulationHtml(it) {
  const c = it.content || {};
  const caption = it.caption || it.hook || it.title || "";
  const tags = (it.hashtags || []).join(" ");
  const fmt = it.format || "single";
  let media = "";
  if (fmt === "reel") {
    const sc = (c.reel && c.reel.scenes && c.reel.scenes[0]) || {};
    media = `<div class="sim-media sim-reel"><div class="sim-media-badge">▶ Reel · ${c.durationSec || (c.reel && c.reel.duration) || 35} dtk</div><div class="sim-media-text">${esc(sc.on_screen || it.hook || it.title)}</div></div>`;
  } else if (fmt === "carousel") {
    const sl = (c.slides && c.slides[0]) || {};
    media = `<div class="sim-media sim-carousel"><div class="sim-media-badge">Carousel · 1/${(c.slides || []).length || 1}</div><div class="sim-media-text">${esc(sl.title || it.hook || it.title)}</div></div>`;
  } else if (fmt === "story") {
    const fr = (c.frames && c.frames[0]) || {};
    media = `<div class="sim-media sim-story"><div class="sim-media-badge">Story</div><div class="sim-media-text">${esc(fr.text || it.hook || it.title)}</div></div>`;
  } else if (fmt === "thread") {
    media = `<div class="sim-media sim-thread"><div class="sim-media-badge">Threads · ${(c.threadPosts || []).length || 1} post</div><div class="sim-media-text">${esc((c.threadPosts && c.threadPosts[0]) || it.hook || it.title)}</div></div>`;
  } else if (fmt === "article") {
    const s2 = (c.sections && c.sections[0]) || {};
    media = `<div class="sim-media sim-article"><div class="sim-media-badge">Artikel SEO</div><div class="sim-media-text">${esc(it.title)}</div><div class="sim-media-sub">${esc(s2.h2 || it.hook || "")}</div></div>`;
  } else if (fmt === "ads") {
    media = `<div class="sim-media sim-ads"><div class="sim-media-badge">Iklan · ${esc((it.brief && it.brief.adsObjective) || "Traffic")}</div><div class="sim-media-text">${esc(it.hook || it.title)}</div><div class="sim-media-cta">${esc(it.cta || "Pelajari lebih lanjut")}</div></div>`;
  } else {
    media = `<div class="sim-media sim-single"><div class="sim-media-text">${esc(it.hook || it.title)}</div></div>`;
  }
  const article = fmt === "article";
  return `<div class="sim-wrap">
    <div class="sim-card${article ? " sim-card-article" : ""}">
      <div class="sim-head">
        <span class="sim-avatar">AL</span>
        <div class="sim-who"><b>${article ? "alun2.com" : "alun2"}</b><span class="field-hint">${article ? "Artikel" : fmt === "ads" ? "Bersponsor" : "Indonesia"}</span></div>
        <span class="sim-more">···</span>
      </div>
      ${media}
      ${article ? "" : `<div class="sim-actions"><span>♡</span><span>◯</span><span>↗</span></div>`}
      <div class="sim-caption"><b>${article ? "alun2.com" : "alun2"}</b> ${esc(caption.slice(0, 400))}${tags ? ` <span class="sim-tags">${esc(tags)}</span>` : ""}</div>
    </div>
  </div>`;
}

/* ---------- pipeline mingguan ---------- */
const PIPELINE_CSV_HEADER = ["week", "sales_call", "qualified", "proposal", "closing_saas", "closing_raas", "closing_edukasi", "closing_jual_putus", "closing_total", "value_rp_juta", "pipeline_rp_juta", "notes"];

function isoWeekString(d = new Date()) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function closingTotal(r) {
  const c = r.closing || {};
  return (c.saas || 0) + (c.raas || 0) + (c.edukasi || 0) + (c.jualPutus || 0);
}

function pipelineCsv(rows) {
  const cell = (v) => {
    const t = String(v ?? "");
    return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
  };
  const lines = [PIPELINE_CSV_HEADER.join(",")];
  for (const r of rows) {
    const c = r.closing || {};
    lines.push([r.week, r.salesCall || 0, r.qualified || 0, r.proposal || 0, c.saas || 0, c.raas || 0, c.edukasi || 0, c.jualPutus || 0, closingTotal(r), r.valueRp || 0, r.pipelineRp || 0, cell(r.notes || "")].join(","));
  }
  return lines.join("\n");
}

function downloadPipelineCsv() {
  const csv = pipelineCsv((state.pipeline || []).slice().sort((a, b) => String(a.week).localeCompare(String(b.week))));
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `pipeline-mingguan-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast("CSV pipeline diunduh.");
}

function openPipelineModal(id) {
  const r = id ? (state.pipeline || []).find((x) => x.id === id) : null;
  const c = (r && r.closing) || {};
  const body = `<div class="form-grid">
    <div class="field"><label class="field-label">Minggu (Senin)</label><input class="input" type="week" id="plWeek" value="${esc(r ? r.week : isoWeekString())}"></div>
    <div class="field"><label class="field-label">Sales call</label><input class="input" type="number" min="0" id="plCall" value="${r ? r.salesCall || 0 : 0}"></div>
    <div class="field"><label class="field-label">Qualified</label><input class="input" type="number" min="0" id="plQual" value="${r ? r.qualified || 0 : 0}"></div>
    <div class="field"><label class="field-label">Proposal</label><input class="input" type="number" min="0" id="plProp" value="${r ? r.proposal || 0 : 0}"></div>
    <div class="field"><label class="field-label">Closing SaaS (S)</label><input class="input" type="number" min="0" id="plS" value="${c.saas || 0}"></div>
    <div class="field"><label class="field-label">Closing RaaS (R)</label><input class="input" type="number" min="0" id="plR" value="${c.raas || 0}"></div>
    <div class="field"><label class="field-label">Closing Edukasi (E)</label><input class="input" type="number" min="0" id="plE" value="${c.edukasi || 0}"></div>
    <div class="field"><label class="field-label">Closing Jual putus (J)</label><input class="input" type="number" min="0" id="plJ" value="${c.jualPutus || 0}"></div>
    <div class="field"><label class="field-label">Value closing (Rp jt)</label><input class="input" type="number" min="0" id="plValue" value="${r ? r.valueRp || 0 : 0}"></div>
    <div class="field"><label class="field-label">Pipeline terbuka (Rp jt)</label><input class="input" type="number" min="0" id="plPipe" value="${r ? r.pipelineRp || 0 : 0}"></div>
    <div class="field full"><label class="field-label">Catatan</label><input class="input" id="plNotes" value="${esc(r ? r.notes || "" : "")}" placeholder="Catatan singkat untuk laporan Senin"></div>
  </div>
  <p class="field-hint" style="margin-top:8px">Angka value &amp; pipeline dalam juta rupiah (Rp jt). Closing S/R/E/J = SaaS / RaaS / Edukasi / Jual putus.</p>`;
  openModal(r ? `Ubah pipeline · ${r.week}` : "Tambah data pipeline mingguan", "Rekap untuk laporan pipeline tiap Senin.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="savePl">${r ? "Simpan perubahan" : "Simpan"}</button>`,
    (root) => {
      $("#savePl", root).addEventListener("click", async () => {
        const payload = {
          week: $("#plWeek", root).value,
          salesCall: Number($("#plCall", root).value) || 0,
          qualified: Number($("#plQual", root).value) || 0,
          proposal: Number($("#plProp", root).value) || 0,
          closing: {
            saas: Number($("#plS", root).value) || 0,
            raas: Number($("#plR", root).value) || 0,
            edukasi: Number($("#plE", root).value) || 0,
            jualPutus: Number($("#plJ", root).value) || 0,
          },
          valueRp: Number($("#plValue", root).value) || 0,
          pipelineRp: Number($("#plPipe", root).value) || 0,
          notes: $("#plNotes", root).value.trim(),
        };
        if (!payload.week) return toast("Isi minggunya dulu.");
        try {
          if (r) await api(`/api/pipeline/${r.id}`, { method: "PATCH", body: JSON.stringify(payload) });
          else await api("/api/pipeline", { method: "POST", body: JSON.stringify(payload) });
          closeModal();
          await loadAll();
          renderPipeline();
          toast("Data pipeline tersimpan.");
        } catch (e) { toast(e.message); }
      });
    });
}

function renderPipeline() {
  const rows = (state.pipeline || []).slice().sort((a, b) => String(b.week).localeCompare(String(a.week)));
  const tot = rows.reduce((a, r) => {
    a.call += r.salesCall || 0;
    a.qual += r.qualified || 0;
    a.prop += r.proposal || 0;
    a.close += closingTotal(r);
    a.value += r.valueRp || 0;
    a.pipe += r.pipelineRp || 0;
    return a;
  }, { call: 0, qual: 0, prop: 0, close: 0, value: 0, pipe: 0 });
  const rate = tot.call ? (tot.qual / tot.call) * 100 : 0;

  $("#pageTitle").textContent = "Pipeline Mingguan";
  $("#pageSub").textContent = "Rekap pipeline tiap Senin: sales call, qualified, proposal, closing (S/R/E/J), value Rp, dan pipeline. Ekspor CSV untuk laporan ke Fino.";
  $("#pageActions").innerHTML = `<button class="btn btn-secondary" id="plExport">Unduh CSV</button>${canEdit() ? `<button class="btn btn-primary" id="plAdd" style="margin-left:8px">Tambah data minggu ini</button>` : ""}`;
  const ex = $("#plExport");
  if (ex) ex.addEventListener("click", downloadPipelineCsv);
  const add = $("#plAdd");
  if (add) add.addEventListener("click", () => openPipelineModal(null));

  $("#pageContent").innerHTML = `
    <div class="stat-grid" style="margin-bottom:12px">
      <div class="stat-card"><div class="stat-label">Sales call</div><div class="stat-value">${tot.call}</div><div class="stat-meta">${tot.qual} qualified · ${fmtPercent(rate)}</div></div>
      <div class="stat-card"><div class="stat-label">Proposal</div><div class="stat-value">${tot.prop}</div><div class="stat-meta">dari ${tot.call} sales call</div></div>
      <div class="stat-card"><div class="stat-label">Closing</div><div class="stat-value">${tot.close}</div><div class="stat-meta">S / R / E / J</div></div>
      <div class="stat-card"><div class="stat-label">Value closing</div><div class="stat-value">Rp ${fmtNum(tot.value)} jt</div><div class="stat-meta">Pipeline terbuka Rp ${fmtNum(tot.pipe)} jt</div></div>
    </div>
    ${rows.length ? `<div class="table-wrap"><table class="data-table">
      <thead><tr><th>Minggu</th><th class="num">Sales call</th><th class="num">Qualified</th><th class="num">Proposal</th><th class="num">Closing (S/R/E/J)</th><th class="num">Value (Rp jt)</th><th class="num">Pipeline (Rp jt)</th><th>Catatan</th><th></th></tr></thead>
      <tbody>${rows.map((r) => {
        const c = r.closing || {};
        return `<tr>
          <td><b>${esc(r.week)}</b></td>
          <td class="num">${r.salesCall || 0}</td>
          <td class="num">${r.qualified || 0}</td>
          <td class="num">${r.proposal || 0}</td>
          <td class="num">${c.saas || 0} / ${c.raas || 0} / ${c.edukasi || 0} / ${c.jualPutus || 0}</td>
          <td class="num">${fmtNum(r.valueRp || 0)}</td>
          <td class="num">${fmtNum(r.pipelineRp || 0)}</td>
          <td>${esc(r.notes || "")}</td>
          <td style="white-space:nowrap;text-align:right">${canEdit() ? `<button class="btn btn-secondary btn-sm" data-edit-pl="${esc(r.id)}">Ubah</button> <button class="btn btn-ghost btn-sm" data-del-pl="${esc(r.id)}">Hapus</button>` : ""}</td>
        </tr>`;
      }).join("")}</tbody></table></div>
      <div class="field-hint" style="margin-top:8px">${rows.length} minggu tercatat · total value Rp ${fmtNum(tot.value)} jt · pipeline Rp ${fmtNum(tot.pipe)} jt. CSV kolom: week, sales_call, qualified, proposal, closing_saas, closing_raas, closing_edukasi, closing_jual_putus, closing_total, value_rp_juta, pipeline_rp_juta, notes.</div>`
      : `<div class="empty"><h3>Belum ada data pipeline</h3><p>Tambahkan rekap minggu ini untuk memulai laporan Senin.</p>${canEdit() ? `<button class="btn btn-primary" id="plEmptyAdd">Tambah data minggu ini</button>` : ""}</div>`}`;

  const ea = $("#plEmptyAdd");
  if (ea) ea.addEventListener("click", () => openPipelineModal(null));
  $$("#pageContent [data-edit-pl]").forEach((b) => b.addEventListener("click", () => openPipelineModal(b.dataset.editPl)));
  $$("#pageContent [data-del-pl]").forEach((b) => b.addEventListener("click", async () => {
    if (!confirm("Hapus data pipeline minggu ini?")) return;
    try { await api(`/api/pipeline/${b.dataset.delPl}`, { method: "DELETE" }); await loadAll(); renderPipeline(); toast("Data pipeline dihapus."); } catch (e) { toast(e.message); }
  }));
}

/* ---------- aktivitas ---------- */
function renderActivity() {
  $("#pageTitle").textContent = "Aktivitas";
  $("#pageSub").textContent = "Rekap aktivitas pengguna yang dicatat otomatis oleh sistem.";
  const actors = [...new Set(state.activity.map((a) => a.actor))];
  $("#pageActions").innerHTML = `<select class="select" id="actActor" aria-label="Filter pengguna"><option value="">Semua pengguna</option>${actors.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join("")}</select>`;
  const draw = (actor = "") => {
    const list = state.activity.filter((a) => !actor || a.actor === actor);
    $("#pageContent").innerHTML = list.length
      ? `<div class="field-hint" style="margin-bottom:8px">${list.length} aktivitas tercatat</div>
         <div class="table-wrap"><table class="data-table"><thead><tr><th>Waktu</th><th>Pengguna</th><th>Aksi</th><th>Detail</th></tr></thead><tbody>
         ${list.map((a) => `<tr><td style="white-space:nowrap">${esc(fmtDateTime(a.at))}</td><td><b>${esc(a.actor)}</b></td><td><code>${esc(a.action)}</code></td><td>${esc(a.target)}</td></tr>`).join("")}
         </tbody></table></div>`
      : `<div class="empty"><h3>Belum ada aktivitas</h3><p>Aktivitas pengguna akan tercatat di sini.</p></div>`;
  };
  $("#actActor").addEventListener("change", (e) => draw(e.target.value));
  draw();
}

/* ---------- laporan bug & usulan fitur ---------- */
function openFeedbackModal() {
  const body = `<div class="form-grid" style="grid-template-columns:1fr">
    <div class="field"><label class="field-label">Jenis</label><select class="select" id="fbType" style="width:100%"><option value="bug">Lapor bug</option><option value="fitur">Usul fitur</option></select></div>
    <div class="field"><label class="field-label">Halaman (opsional)</label><input class="input" id="fbPage" value="${esc(state.page || "")}"></div>
    <div class="field"><label class="field-label">Pesan</label><textarea class="textarea" id="fbMsg" placeholder="Ceritakan apa yang terjadi atau fitur yang kamu butuhkan"></textarea></div>
  </div>`;
  openModal("Lapor bug / usul fitur", "Laporan tercatat untuk admin di halaman Laporan.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="fbSend">Kirim</button>`,
    (root) => {
      $("#fbSend", root).addEventListener("click", async () => {
        const message = $("#fbMsg", root).value.trim();
        if (!message) return toast("Tulis dulu pesannya.");
        try {
          await api("/api/feedback", { method: "POST", body: JSON.stringify({ type: $("#fbType", root).value, page: $("#fbPage", root).value.trim(), message }) });
          closeModal();
          toast("Terima kasih, laporan terkirim.");
          await loadAll();
        } catch (e) { toast(e.message); }
      });
    });
}

function renderFeedback() {
  const adm = isAdmin();
  $("#pageTitle").textContent = "Laporan";
  $("#pageSub").textContent = adm ? "Laporan bug dan usulan fitur dari pengguna." : "Laporan bug dan usulan fitur yang kamu kirim.";
  $("#pageActions").innerHTML = `<button class="btn btn-secondary" id="fbNew">Lapor / usul</button>`;
  $("#fbNew").addEventListener("click", openFeedbackModal);
  const list = state.feedback || [];
  $("#pageContent").innerHTML = list.length
    ? `<div class="fb-list">${list.map((f) => `<div class="card fb-card ${f.status === "closed" ? "closed" : ""}">
        <div class="card-top"><span class="format-badge ${f.type === "bug" ? "fmt-story" : "fmt-carousel"}">${f.type === "bug" ? "BUG" : "USULAN"}</span><span class="field-hint">${esc(fmtDateTime(f.at))}</span></div>
        <p style="margin:8px 0 6px;white-space:pre-wrap">${esc(f.message)}</p>
        <div class="field-hint">${esc(f.actor)} · halaman: ${esc(f.page || "—")}${f.status === "closed" ? " · selesai" : ""}</div>
        ${f.status !== "closed" && adm ? `<div style="margin-top:8px"><button class="btn btn-secondary btn-sm" data-close-fb="${esc(f.id)}">Tandai selesai</button></div>` : ""}
      </div>`).join("")}</div>`
    : `<div class="empty"><h3>Belum ada laporan</h3><p>Klik "Lapor / usul" untuk mengirim bug atau usulan fitur.</p></div>`;
  $$("[data-close-fb]").forEach((btn) => btn.addEventListener("click", async () => {
    try {
      await api(`/api/feedback/${btn.dataset.closeFb}`, { method: "PATCH", body: JSON.stringify({ status: "closed" }) });
      await loadAll();
      renderFeedback();
      toast("Laporan ditandai selesai.");
    } catch (e) { toast(e.message); }
  }));
}

/* ---------- koneksi (dipakai di Pengaturan) ---------- */
async function runConnectorCheckInto(sel) {
  const out = $(sel);
  if (!out) return;
  out.innerHTML = `<p class="field-hint">Mengecek koneksi (read-only)…</p>`;
  try {
    const res = await api("/api/connector/check", { method: "POST", body: JSON.stringify({}) });
    const lines = (res.results || []).map((r) => {
      let line = `${r.platform}: ${r.state}`;
      if (r.missing && r.missing.length) line += ` (kurang ${r.missing.join(", ")})`;
      if (r.error) line += ` — ${r.error}`;
      if (r.details && r.details.username) line += ` — @${r.details.username}`;
      if (r.details && r.details.name) line += ` — ${r.details.name}`;
      if (r.notes && r.notes.length) line += ` — ${r.notes.join(" ")}`;
      return line;
    });
    out.innerHTML = `<div class="result-box">${esc(lines.join("\n"))}</div>`;
  } catch (err) {
    out.innerHTML = `<p class="field-hint">${esc(err.message)}</p>`;
  }
}

function connectionSettingsHtml() {
  const fields = state.connectorFields || {};
  return `
    <div class="card" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap">
        <div>
          <h3 class="section-title" style="margin:0">Koneksi akun sosial</h3>
          <p class="field-hint" style="margin:4px 0 0">Nilai disimpan lokal di <code>data/db.json</code> (mode 600) dan hanya dipakai server untuk memanggil connector. Nilai yang sudah tersimpan tidak ditampilkan lagi — isi hanya jika ingin mengganti.</p>
        </div>
        <button class="btn btn-secondary btn-sm" id="connCheckBtn">Cek semua koneksi</button>
      </div>
      <div id="connCheckOut" style="margin-top:10px"></div>
    </div>
    <div class="conn-grid">
      ${PLATFORM_OPTIONS.filter(([v]) => v !== "website").map(([p, label]) => {
        const flds = fields[p] || [];
        const configured = flds.length > 0 && flds.every((f) => f.configured);
        return `<div class="conn-card ${configured ? "on" : ""}">
          <div class="conn-name">${esc(label)}<span class="conn-state ${configured ? "ok" : ""}">${configured ? "tersambung" : "belum lengkap"}</span></div>
          ${flds.map((f) => `<div class="conn-field">
            <label><span>${esc(f.key)}</span><span class="conn-src ${f.source ? "" : "none"}">${f.source === "env" ? `env ${esc(f.tail)}` : f.source === "saved" ? `tersimpan ${esc(f.tail)}` : "belum diisi"}</span></label>
            <span class="pw-wrap"><input type="password" data-conn-input="${esc(f.key)}" data-platform="${esc(p)}" placeholder="${f.configured ? "•••• isi untuk ganti" : "Isi " + esc(f.key)}" autocomplete="off"><button type="button" class="pw-toggle" data-pw-target="${esc(f.key)}" aria-label="Tampilkan nilai">Lihat</button></span>
          </div>`).join("")}
          ${canEdit() ? `<button class="btn btn-secondary btn-sm" data-save-conn="${esc(p)}">Simpan ${esc(label)}</button>` : ""}
        </div>`;
      }).join("")}
    </div>`;
}

function bindConnectionSettings(root) {
  const cb = $("#connCheckBtn", root);
  if (cb) cb.addEventListener("click", () => runConnectorCheckInto("#connCheckOut"));
  $$("[data-save-conn]", root).forEach((btn) => btn.addEventListener("click", async () => {
    const p = btn.dataset.saveConn;
    const values = {};
    $$(`[data-platform="${p}"]`, root).forEach((inp) => {
      const v = inp.value.trim();
      if (v) values[inp.dataset.connInput] = v;
    });
    if (!Object.keys(values).length) return toast("Isi minimal satu kolom.");
    try {
      await api("/api/connector-settings", { method: "POST", body: JSON.stringify({ values }) });
      toast(`${(PLATFORM_OPTIONS.find(([v]) => v === p) || [p, p])[1]} tersimpan.`);
      await loadAll();
      renderPage();
    } catch (e) { toast(e.message); }
  }));
  // password visibility: inputs get ids on demand for the toggle
  $$("input[data-conn-input]", root).forEach((inp) => {
    inp.id = "conn_" + inp.dataset.connInput;
    const t = inp.parentElement && inp.parentElement.querySelector(".pw-toggle");
    if (t) t.dataset.pwTarget = inp.id;
  });
}

/* ---------- review ---------- */
function reviewCardHtml(it) {
  return `
    <article class="review-card" data-id="${esc(it.id)}">
      <div class="review-head">
        <div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${formatBadge(it.format)}${statusPill(it.status)}<span class="field-hint">${esc(it.id)}</span></div>
          <h2 class="review-title">${esc(it.title)}</h2>
        </div>
        <div class="review-actions">
          <input type="date" data-schedule="${esc(it.id)}" aria-label="Tanggal jadwal (opsional)">
          <button class="btn btn-primary btn-sm" data-approve="${esc(it.id)}">Setujui</button>
          <button class="btn btn-danger btn-sm" data-reject="${esc(it.id)}">Tolak</button>
        </div>
      </div>
      <div class="meta-row">
        <span>Pillar: <b>${esc(PILLAR_LABELS[it.pillar] || it.pillar || "—")}</b></span>
        <span>Offer: <b>${esc(OFFER_LABELS[it.offer] || it.offer || "—")}</b></span>
        <span>Platform: <b>${esc((it.platforms || []).join(", ") || "—")}</b></span>
        ${it.collaborators?.length ? `<span>Kolaborator: <b>${esc(it.collaborators.map((id) => userById(id)?.name || id).join(", "))}</b></span>` : ""}
      </div>
      ${it.hook ? `<div class="preview-box"><div class="preview-label">Hook (${wordCount(it.hook)} kata)</div><div style="font-weight:650;font-size:15px">${esc(it.hook)}</div></div>` : ""}
      <div>${renderPreview(it)}</div>
      ${(it.hashtags || []).length ? `<div class="hashtag-row">${it.hashtags.map(esc).join(" ")}</div>` : ""}
      <details><summary class="field-hint" style="cursor:pointer;font-weight:600">Brief & detail produksi</summary><div style="margin-top:10px">${briefGrid(it)}</div></details>
      <details><summary class="field-hint" style="cursor:pointer;font-weight:600">Angka & sumber (${(it.claims || []).length})</summary><div style="margin-top:10px">${claimsList(it.claims)}${sourcesList(it)}</div></details>
    </article>`;
}
function renderReview() {
  const pending = state.items.filter((i) => i.status === "pending_review");
  $("#pageTitle").textContent = "Review";
  $("#pageSub").textContent = "Periksa konten yang menunggu keputusan. Setujui untuk memindahkannya ke antrean siap jadwal, atau tolak dengan alasan singkat.";
  $("#pageActions").innerHTML = `<span class="field-hint" style="align-self:center">${pending.length} item menunggu</span>`;

  $("#pageContent").innerHTML = pending.length
    ? pending.map(reviewCardHtml).join("")
    : `<div class="empty"><h3>Tidak ada yang menunggu review</h3><p>Konten yang disetujui masuk ke Brain Dump dengan status Disetujui. Tambahkan konten baru kapan saja.</p><button class="btn btn-secondary" id="goBrain">Buka Brain Dump</button></div>`;

  $$("#pageContent [data-approve]").forEach((b) => b.addEventListener("click", async () => {
    const id = b.dataset.approve;
    const dateInput = $(`#pageContent [data-schedule="${id}"]`);
    try {
      await api(`/api/items/${id}`, { method: "PATCH", body: JSON.stringify({ status: "approved", scheduledAt: dateInput?.value ? `${dateInput.value}T09:00:00+07:00` : null }) });
      const idx = state.items.findIndex((i) => i.id === id);
      if (idx > -1) state.items[idx].status = "approved";
      toast(`${id} disetujui. Siap dijadwalkan.`);
      await loadAll(); renderNav(); renderPage();
    } catch (e) { toast(e.message); }
  }));
  $$("#pageContent [data-reject]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.reject;
    openRejectModal(id);
  }));
  const gb = $("#goBrain");
  if (gb) gb.addEventListener("click", () => setPage("brain"));
}
function openRejectModal(id) {
  const it = itemById(id);
  const body = `<div class="field"><label class="field-label">Alasan penolakan (opsional)</label><textarea class="textarea" id="rejectReason" placeholder="Contoh: nada kurang pas, angka perlu sumber, hook terlalu umum"></textarea></div>
  <p class="field-hint" style="margin-top:8px">${esc(it?.title || id)} akan ditandai Ditolak dan tetap tersimpan di Brain Dump.</p>`;
  openModal("Tolak konten", "Berikan alasan singkat supaya revisi berikutnya lebih tepat.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-danger" id="confirmReject">Tolak konten</button>`,
    (root) => {
      $("#confirmReject", root).addEventListener("click", async () => {
        try {
          await api(`/api/items/${id}`, { method: "PATCH", body: JSON.stringify({ status: "rejected", rejectReason: $("#rejectReason", root).value.trim() }) });
          closeModal();
          toast(`${id} ditolak.`);
          await loadAll(); renderNav(); renderPage();
        } catch (e) { toast(e.message); }
      });
    });
}

/* ---------- performance ---------- */
function renderPerformance() {
  const rows = state.metrics.slice().sort((a, b) => String(b.week).localeCompare(String(a.week)));
  const totalReach = state.metrics.reduce((a, m) => a + (m.reach || 0), 0);
  const totalImp = state.metrics.reduce((a, m) => a + (m.impressions || 0), 0);
  const totalEng = state.metrics.reduce((a, m) => a + engagementOf(m), 0);
  const totalLeads = state.metrics.reduce((a, m) => a + (m.leads || 0), 0);
  const totalSpend = state.metrics.reduce((a, m) => a + (m.spend || 0), 0);
  const aggEr = totalReach ? (totalEng / totalReach) * 100 : 0;
  const aggCpl = totalLeads ? totalSpend / totalLeads : 0;
  const conn = state.integrations || {};
  const byPlatform = {};
  for (const m of state.metrics) {
    const p = m.platform || "lainnya";
    const row = (byPlatform[p] = byPlatform[p] || { reach: 0, eng: 0, leads: 0, spend: 0 });
    row.reach += m.reach || 0;
    row.eng += engagementOf(m);
    row.leads += m.leads || 0;
    row.spend += m.spend || 0;
  }
  const weeks = {};
  for (const m of state.metrics) {
    const w = String(m.week || "—");
    const row = (weeks[w] = weeks[w] || { reach: 0, eng: 0, leads: 0 });
    row.reach += m.reach || 0;
    row.eng += engagementOf(m);
    row.leads += m.leads || 0;
  }
  const weekRows = Object.entries(weeks).sort((a, b) => String(a[0]).localeCompare(String(b[0])));
  const maxReach = Math.max(1, ...weekRows.map(([, r]) => r.reach));

  $("#pageTitle").textContent = "Performa";
  $("#pageSub").textContent = "Metrik standar marketing per minggu untuk konten yang sudah dipublikasikan. Hubungkan platform atau input manual — keduanya tercatat di grafik yang sama.";
  $("#pageActions").innerHTML = `${canEdit() ? `<button class="btn btn-secondary" id="importMetrics">Impor CSV</button><button class="btn btn-primary" id="addMetric">Tambah data mingguan</button>` : ""}`;
  const am = $("#addMetric");
  if (am) am.addEventListener("click", () => openMetricModal());
  const im = $("#importMetrics");
  if (im) im.addEventListener("click", openMetricImportModal);

  $("#pageContent").innerHTML = `
    <div class="stat-grid">
      <div class="stat-card"><div class="stat-label">Total reach</div><div class="stat-value">${fmtNum(totalReach)}</div><div class="stat-meta">${fmtNum(totalImp)} impressions</div></div>
      <div class="stat-card"><div class="stat-label">Engagements</div><div class="stat-value">${fmtNum(totalEng)}</div><div class="stat-meta">Suka + komentar + share + simpan</div></div>
      <div class="stat-card"><div class="stat-label">Engagement rate</div><div class="stat-value">${fmtPercent(aggEr)}</div><div class="stat-meta">Engagements ÷ reach</div></div>
      <div class="stat-card"><div class="stat-label">Leads</div><div class="stat-value">${fmtNum(totalLeads)}</div><div class="stat-meta">${totalSpend ? `Biaya per lead ${fmtRupiah(aggCpl)}` : "Belum ada spend"}</div></div>
    </div>

    <div class="two-col" style="margin-bottom:12px">
      <div class="card">
        <h3 class="section-title">Tren reach per minggu</h3>
        ${weekRows.length ? `<div class="trend-bars">${weekRows.map(([w, r]) => `<div class="trend-row"><span class="trend-week">${esc(w)}</span><div class="trend-track"><div class="trend-bar" style="width:${Math.round((r.reach / maxReach) * 100)}%"></div></div><span class="trend-val">${fmtNum(r.reach)}</span></div>`).join("")}</div>` : `<p class="field-hint">Belum ada data untuk ditampilkan.</p>`}
      </div>
      <div class="card">
        <h3 class="section-title">Ringkasan per platform</h3>
        ${Object.keys(byPlatform).length
          ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>Platform</th><th class="num">Reach</th><th class="num">Eng.</th><th class="num">ER</th><th class="num">Leads</th><th class="num">Spend</th></tr></thead><tbody>${Object.entries(byPlatform).map(([p, r]) => `<tr><td>${esc(p)}</td><td class="num">${fmtNum(r.reach)}</td><td class="num">${fmtNum(r.eng)}</td><td class="num">${fmtPercent(r.reach ? (r.eng / r.reach) * 100 : 0)}</td><td class="num">${fmtNum(r.leads)}</td><td class="num">${r.spend ? fmtRupiah(r.spend) : "—"}</td></tr>`).join("")}</tbody></table></div>`
          : `<p class="field-hint">Belum ada metrik per platform.</p>`}
      </div>
    </div>

    <div class="two-col">
      <div class="card" style="padding:0;overflow:hidden">
        <div style="padding:18px 20px 0"><h3 class="section-title">Metrik mingguan</h3></div>
        ${rows.length ? `<div class="table-wrap" style="border:0;border-radius:0">
          <table class="data-table">
            <thead><tr><th>Minggu</th><th>Konten</th><th>Platform</th><th class="num">Reach</th><th class="num">Eng.</th><th class="num">ER</th><th class="num">Klik</th><th class="num">Leads</th><th class="num">CPL</th><th></th></tr></thead>
            <tbody>${rows.map((m) => {
              const it = itemById(m.itemId);
              return `<tr>
                <td>${esc(m.week)}</td>
                <td><div class="table-title">${esc(it?.title || m.itemId)}</div><div class="table-sub">${esc(it?.format ? (FORMATS[it.format]?.label || it.format) : "—")}</div></td>
                <td>${esc(m.platform)}</td>
                <td class="num">${fmtNum(m.reach)}</td>
                <td class="num">${fmtNum(engagementOf(m))}</td>
                <td class="num">${fmtPercent(erOf(m))}</td>
                <td class="num">${fmtNum(m.linkClicks)}</td>
                <td class="num">${fmtNum(m.leads)}</td>
                <td class="num">${m.leads ? fmtRupiah(cplOf(m)) : "—"}</td>
                <td>${canEdit() ? `<button class="btn btn-ghost btn-sm" data-del-metric="${esc(m.id)}" title="Hapus">×</button>` : ""}</td>
              </tr>`;
            }).join("")}</tbody>
          </table>
        </div>` : `<div style="padding:20px"><div class="empty" style="padding:24px"><h3>Belum ada data performa</h3><p>Tambahkan data mingguan pertama dari Instagram, Threads, atau LinkedIn.</p>${canEdit() ? `<button class="btn btn-secondary" id="emptyMetric">Tambah data mingguan</button>` : ""}</div></div>`}
      </div>
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="card">
          <h3 class="section-title">Koneksi platform</h3>
          <div style="display:flex;flex-direction:column;gap:10px">
            <div class="integration-card">
              <div><h3><span class="conn-dot ${conn.meta?.connected ? "on" : ""}"></span>Meta (IG / FB / Threads)</h3><p>${conn.meta?.connected ? `Terhubung · ${fmtDate(conn.meta.updatedAt)}` : "Belum terhubung"}</p></div>
              ${isAdmin() ? `<button class="btn btn-secondary btn-sm" data-connect="meta">${conn.meta?.connected ? "Perbarui" : "Connect"}</button>` : ""}
            </div>
            <div class="integration-card">
              <div><h3><span class="conn-dot ${conn.metricool?.connected ? "on" : ""}"></span>Metricool</h3><p>${conn.metricool?.connected ? `Terhubung · ${fmtDate(conn.metricool.updatedAt)}` : "Belum terhubung"}</p></div>
              ${isAdmin() ? `<button class="btn btn-secondary btn-sm" data-connect="metricool">${conn.metricool?.connected ? "Perbarui" : "Connect"}</button>` : ""}
            </div>
          </div>
          <p class="field-hint" style="margin-top:12px">Token disimpan di server (tidak pernah ditampilkan ulang). Sinkronisasi otomatis memerlukan token API yang valid; input manual tetap bisa dipakai kapan saja.</p>
        </div>
        <div class="card">
          <h3 class="section-title">Rumus metrik</h3>
          <div class="detail-grid" style="grid-template-columns:1fr">
            <div><div class="k">Engagement</div><div class="v">Suka + komentar + share + simpan</div></div>
            <div><div class="k">Engagement rate</div><div class="v">Engagement ÷ reach × 100</div></div>
            <div><div class="k">Cost per lead</div><div class="v">Spend ÷ leads</div></div>
          </div>
        </div>
      </div>
    </div>`;

  const em = $("#emptyMetric");
  if (em) em.addEventListener("click", () => openMetricModal());
  $$("#pageContent [data-del-metric]").forEach((b) => b.addEventListener("click", async () => {
    try { await api(`/api/metrics/${b.dataset.delMetric}`, { method: "DELETE" }); await loadAll(); renderPage(); toast("Entri dihapus."); } catch (e) { toast(e.message); }
  }));
  $$("#pageContent [data-connect]").forEach((b) => b.addEventListener("click", () => openConnectModal(b.dataset.connect)));
}
function openConnectModal(provider) {
  const name = provider === "meta" ? "Meta (Instagram / Facebook / Threads)" : "Metricool";
  const body = `<div class="field"><label class="field-label">Access token ${esc(name)}</label><input class="input" id="connToken" type="password" placeholder="Tempel token API" autocomplete="off"></div>
    <p class="field-hint" style="margin-top:8px">Token dikirim ke server dan disimpan di file terproteksi; tidak akan ditampilkan kembali di UI. Untuk produksi, gunakan long-lived token dengan izin baca insight.</p>`;
  openModal(`Connect ${name}`, "Koneksi disimpan di sisi server.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="saveConn">Simpan koneksi</button>`,
    (root) => {
      $("#saveConn", root).addEventListener("click", async () => {
        try {
          await api("/api/integrations", { method: "POST", body: JSON.stringify({ provider, token: $("#connToken", root).value.trim() }) });
          closeModal(); await loadAll(); renderPage(); toast(`${name} terhubung.`);
        } catch (e) { toast(e.message); }
      });
    });
}
function openMetricModal() {
  const published = state.items.filter((i) => i.status === "published");
  const pool = published.length ? published : [];
  const itemOptions = pool.length
    ? pool.map((i) => `<option value="${esc(i.id)}">${esc(i.id)} — ${esc(i.title)}</option>`).join("")
    : `<option value="">Belum ada konten terpublikasi</option>`;
  const today = new Date();
  const week = `${today.getFullYear()}-W${String(Math.ceil(((today - new Date(today.getFullYear(), 0, 1)) / 86400000 + new Date(today.getFullYear(), 0, 1).getDay() + 1) / 7)).padStart(2, "0")}`;
  const body = `<div class="form-grid">
    <div class="field full"><label class="field-label">Konten</label><select class="select" id="mItem" style="width:100%">${itemOptions}</select></div>
    <div class="field"><label class="field-label">Minggu</label><input class="input" id="mWeek" type="week" value="${week}"></div>
    <div class="field"><label class="field-label">Platform</label><select class="select" id="mPlatform" style="width:100%">
      <option value="instagram">Instagram</option><option value="facebook">Facebook</option><option value="linkedin">LinkedIn</option><option value="threads">Threads</option><option value="x">X</option><option value="tiktok">TikTok</option><option value="website">Website</option>
    </select></div>
    ${[["impressions", "Impressions"], ["reach", "Reach"], ["likes", "Suka"], ["comments", "Komentar"], ["shares", "Share"], ["saves", "Simpan"], ["linkClicks", "Klik link"], ["leads", "Leads"], ["spend", "Spend (Rp)"]]
      .map(([k, l]) => `<div class="field"><label class="field-label">${l}</label><input class="input" type="number" min="0" id="m_${k}" value="0"></div>`).join("")}
  </div>
  <p class="field-hint" style="margin-top:8px">Evaluasi performa hanya untuk konten yang sudah dipublikasikan. ER dihitung otomatis dari (suka + komentar + share + simpan) ÷ reach.</p>`;
  openModal("Tambah data mingguan", "Input manual dari platform (standar metrik marketing).", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="saveMetric">Simpan data</button>`,
    (root) => {
      $("#saveMetric", root).addEventListener("click", async () => {
        if (!$("#mItem", root).value) return toast("Publikasikan konten dulu sebelum mengisi performa.");
        const payload = { itemId: $("#mItem", root).value, week: $("#mWeek", root).value, platform: $("#mPlatform", root).value };
        for (const k of ["impressions", "reach", "likes", "comments", "shares", "saves", "linkClicks", "leads", "spend"]) payload[k] = Number($(`#m_${k}`, root).value) || 0;
        try {
          await api("/api/metrics", { method: "POST", body: JSON.stringify(payload) });
          closeModal(); await loadAll(); renderPage(); toast("Data mingguan ditambahkan.");
        } catch (e) { toast(e.message); }
      });
    });
}

/* ---------- prompt studio ---------- */
function buildDynamicPrompts(item) {
  const title = item.title || "topik";
  const hook = item.hook || item.title || "hook";
  const brief = item.brief?.visualBrief || item.content?.visualBrief || "";
  const trade = item.trade || "bisnis jasa lokal";
  const fmt = (FORMATS[item.format] || {}).label || "konten";
  const base = `Buat visual ${fmt} untuk Alun-alun (konsultan adopsi AI B2B Indonesia). Topik: "${title}". Arah: "${hook}". ${brief ? "Brief visual: " + brief + "." : ""}`;
  return [
    {
      title: "Cover / gambar utama",
      text: `${base}\nFormat 9:16 untuk Reel/Story atau 4:5 untuk Carousel. Gaya fotografi editorial natural, cahaya pagi, latar kertas gading dan satu aksen violet (#5A2EEF). Siapkan ruang kosong di atas untuk teks layar. Trade konteks: ${trade}.\nNegative prompt: robot, hologram, otak digital, gradient neon, teks random, stok foto berjabat tangan, emoji.`,
    },
    {
      title: "Storyboard / urutan visual",
      text: `Buat 5 shot list untuk ${fmt} berdurasi 35–45 detik: waktu | shot | aksi | teks di layar maks 7 kata.\nKonteks: ${title}. Hook: "${hook}". Tolak: ${trade}.\nGunakan tangan, layar HP, notebook, dan lingkungan kerja nyata Indonesia. Tanpa wajah yang bisa dikenali.\nTutup dengan CTA di layar.`,
    },
    {
      title: "Kartu teks / slide",
      text: `Rancang 6 slide/card ${fmt} untuk "${title}" dengan aturan tipografi: latar #F7F5FD, tinta #2E047C, aksen #5A2EEF. Slide 1 judul besar; slide 2–5 satu ide per slide maks 22 kata; slide 6 CTA. Tanpa ikon stok, tanpa gradient, tanpa emoji.\nSertakan satu detail operasional: "${item.brief?.keyDetail || item.brief?.keyMessage || hook}".`,
    },
  ];
}
function renderPromptStudio() {
  $("#pageTitle").textContent = "Prompt Studio";
  $("#pageSub").textContent = "Prompt siap pakai untuk visual, konten, riset, dan editing. Salin, ganti variabel dalam kurung siku, jalankan di model pilihanmu.";
  $("#pageActions").innerHTML = `<span class="field-hint" style="align-self:center">${PROMPT_LIBRARY.length} prompt tersimpan</span>`;

  const tabs = [["visual", "Visual"], ["konten", "Konten"], ["riset", "Riset"], ["editor", "Editor"]];
  const library = PROMPT_LIBRARY.filter((p) => p.cat === state.promptTab);
  const itemsWithHook = state.items.filter((i) => i.format !== "article");
  if (!state.promptItemId && itemsWithHook.length) state.promptItemId = itemsWithHook[0].id;
  const selected = itemById(state.promptItemId) || itemsWithHook[0];
  const dynamic = selected ? buildDynamicPrompts(selected) : [];

  $("#pageContent").innerHTML = `
    <div class="card">
      <h3 class="section-title">Prompt visual dari konten</h3>
      <div class="toolbar" style="margin-bottom:12px">
        <select class="select" id="promptItemSelect" style="min-width:280px">
          ${itemsWithHook.map((i) => `<option value="${esc(i.id)}" ${i.id === state.promptItemId ? "selected" : ""}>${esc(i.id)} — ${esc(i.title)}</option>`).join("")}
        </select>
        <span class="field-hint">3 prompt visual dibuat dari judul, hook, trade, dan brief konten.</span>
      </div>
      <div class="prompt-grid">
        ${dynamic.map((p, idx) => `<div class="prompt-card">
          <div class="cat">Visual · dibuat otomatis</div>
          <h3>${esc(p.title)}</h3>
          <pre>${esc(p.text)}</pre>
          <div class="prompt-foot"><span class="hint">${wordCount(p.text)} kata</span><button class="btn btn-secondary btn-sm" data-copy-prompt="dyn-${idx}">Salin</button></div>
          <textarea class="raw hidden" id="dyn-${idx}" readonly>${esc(p.text)}</textarea>
        </div>`).join("")}
      </div>
    </div>
    <div class="tab-row">
      ${tabs.map(([id, label]) => `<button class="chip ${state.promptTab === id ? "active" : ""}" data-prompt-tab="${id}">${label}</button>`).join("")}
    </div>
    <div class="prompt-grid">
      ${library.map((p) => `<div class="prompt-card">
        <div class="cat">${esc(p.cat)}</div>
        <h3>${esc(p.title)}</h3>
        <p class="field-hint" style="margin:0">${esc(p.hint)}</p>
        <pre>${esc(p.body)}</pre>
        <div class="prompt-foot"><span class="hint">${wordCount(p.body)} kata</span><button class="btn btn-secondary btn-sm" data-copy-prompt="${esc(p.id)}">Salin</button></div>
        <textarea class="raw hidden" id="${esc(p.id)}" readonly>${esc(p.body)}</textarea>
      </div>`).join("")}
    </div>`;

  $("#promptItemSelect").addEventListener("change", (e) => {
    state.promptItemId = e.target.value;
    renderPromptStudio();
  });
  $$("#pageContent [data-prompt-tab]").forEach((b) => b.addEventListener("click", () => { state.promptTab = b.dataset.promptTab; renderPromptStudio(); }));
  $$("#pageContent [data-copy-prompt]").forEach((b) => b.addEventListener("click", () => copyFromTextarea(b.dataset.copyPrompt, b)));
}
function copyFromTextarea(id, btn) {
  const el = document.getElementById(id);
  if (!el) return;
  const text = el.value;
  const done = () => { const old = btn.textContent; btn.textContent = "Tersalin"; setTimeout(() => (btn.textContent = old), 1500); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => { el.select(); document.execCommand("copy"); done(); });
  else { el.select(); document.execCommand("copy"); done(); }
}

/* ---------- publish ---------- */
function connectorStatusRows(platforms) {
  if (!platforms || !platforms.length) return `<p class="field-hint">Connector sosial belum tersedia.</p>`;
  return platforms.map((p) => `<div class="integration-card">
    <div><h3>${esc(p.platform)}</h3><p>${esc(p.works_now || "")}</p><p style="margin-top:3px">Env: <code>${esc(p.env || "-")}</code></p></div>
    ${canEdit() ? `<button class="btn btn-secondary btn-sm" data-check-conn="${esc(p.platform)}">Cek koneksi</button>` : ""}
  </div>`).join("");
}
function renderPublish() {
  const ready = state.items.filter((i) => i.status === "approved");
  const published = state.items.filter((i) => i.status === "published");
  const scheduled = state.items.filter((i) => i.status === "scheduled");
  $("#pageTitle").textContent = "Publikasi";
  $("#pageSub").textContent = "Kirim konten yang sudah disetujui ke connector sosial. Uji dry-run dulu, publikasi langsung selalu minta konfirmasi.";
  $("#pageActions").innerHTML = `<span class="field-hint" style="align-self:center">${ready.length} siap tayang · ${published.length} terposting</span>`;

  $("#pageContent").innerHTML = `
    <div class="card">
      <h3 class="section-title">Status platform</h3>
      <div id="connList" class="field-hint">Memuat status connector…</div>
      <p class="field-hint" style="margin-top:10px">Kredensial connector dibaca dari environment atau file <code>alun2-social-connectors/.env</code> di server; tidak pernah ditampilkan di UI.</p>
    </div>
    <div>
      <h3 class="section-title" style="margin-bottom:10px">Siap tayang</h3>
      ${ready.length ? ready.map((it) => `<div class="review-card" style="margin-bottom:12px" data-pub="${esc(it.id)}">
        <div class="review-head">
          <div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${formatBadge(it.format)}${statusPill(it.status)}<span class="field-hint">${esc(it.id)}</span></div>
            <h2 class="review-title">${esc(it.title)}</h2>
          </div>
          <div class="review-actions">
            <button class="btn btn-secondary btn-sm" data-dry="${esc(it.id)}">Uji dry-run</button>
            <button class="btn btn-primary btn-sm" data-live="${esc(it.id)}">Publikasikan</button>
          </div>
        </div>
        <div class="meta-row">
          <span>Platform konten: <b>${esc((it.platforms || []).join(", ") || "pilih manual")}</b></span>
          ${it.scheduledAt ? `<span>Jadwal: <b>${esc(fmtDateTime(it.scheduledAt))}</b></span>` : ""}
        </div>
        <div class="filters" id="pub-platforms-${esc(it.id)}">
          ${["instagram", "facebook", "threads", "x", "tiktok"].map((pf) => `<label class="chip" style="display:inline-flex;gap:5px;align-items:center;cursor:pointer"><input type="checkbox" value="${pf}" ${(it.platforms || []).includes(pf) ? "checked" : ""}> ${pf}</label>`).join("")}
        </div>
      </div>`).join("") : `<div class="empty"><h3>Belum ada konten siap tayang</h3><p>Setujui konten dulu di papan Alur Produksi (kolom Menunggu review) atau dari drawer konten.</p><button class="btn btn-secondary" id="pubGoReview">Buka Alur Produksi</button></div>`}
    </div>
    ${scheduled.length ? `<div style="margin-top:16px"><h3 class="section-title" style="margin-bottom:10px">Terjadwal otomatis</h3>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Konten</th><th>Platform</th><th>Jadwal</th><th>Status</th></tr></thead><tbody>
      ${scheduled.map((it) => `<tr><td><div class="table-title">${esc(it.title)}</div><div class="table-sub">${esc(it.id)}</div></td><td>${esc((it.platforms || []).join(", "))}</td><td style="white-space:nowrap">${esc(fmtDateTime(it.scheduledAt))}</td><td>${it.lastPublishError ? `<span class="form-error" style="margin:0;padding:3px 6px">gagal: ${esc(it.lastPublishError)}</span>` : `<span class="status-pill st-scheduled">Menunggu jadwal</span>`}</td></tr>`).join("")}
      </tbody></table></div>
      <p class="field-hint" style="margin-top:8px">Scheduler berjalan tiap menit: konten terjadwal otomatis diposting saat waktunya tiba.</p></div>` : ""}
    ${published.length ? `<div style="margin-top:16px"><h3 class="section-title" style="margin-bottom:10px">Sudah terposting</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Konten</th><th>Format</th><th>Platform</th><th>Tanggal</th></tr></thead><tbody>${published.map((it) => `<tr><td><div class="table-title">${esc(it.title)}</div><div class="table-sub">${esc(it.id)}</div></td><td>${esc((FORMATS[it.format] || {}).label || it.format)}</td><td>${esc((it.platforms || []).join(", "))}</td><td>${esc(fmtDate(it.publishedAt || it.updatedAt))}</td></tr>`).join("")}</tbody></table></div></div>` : ""}`;

  const pg = $("#pubGoReview");
  if (pg) pg.addEventListener("click", () => setPage("workflows"));
  const connList = $("#connList");
  api("/api/connector-status").then((r) => {
    state.connectorStatus = r;
    if (connList) connList.innerHTML = r.configured ? connectorStatusRows(r.platforms) : `<p class="field-hint">${esc(r.error || "Connector belum siap.")}</p>`;
    bindConnCheck();
  }).catch((e) => { if (connList) connList.textContent = e.message; });
  function bindConnCheck() {
    $$("#pageContent [data-check-conn]").forEach((b) => b.addEventListener("click", async () => {
      b.disabled = true; b.textContent = "Mengecek…";
      try {
        const r = await api("/api/connector/check", { method: "POST", body: JSON.stringify({ platform: b.dataset.checkConn }) });
        openResultModal("Hasil cek koneksi", r);
      } catch (e) { openResultModal("Hasil cek koneksi", { error: e.message }); }
      b.disabled = false; b.textContent = "Cek koneksi";
    }));
  }
  $$("#pageContent [data-dry]").forEach((b) => b.addEventListener("click", () => doPublish(b.dataset.dry, true)));
  $$("#pageContent [data-live]").forEach((b) => b.addEventListener("click", () => doPublish(b.dataset.live, false)));
  function selectedPlatforms(id) {
    return $$(`#pub-platforms-${CSS.escape(id)} input:checked`).map((c) => c.value);
  }
  async function doPublish(id, dryRun) {
    const platforms = selectedPlatforms(id);
    if (!platforms.length) return toast("Pilih minimal satu platform.");
    if (!dryRun) {
      if (!confirm(`Publikasikan ${id} ke ${platforms.join(", ")} sekarang? Tindakan ini langsung memposting ke akun sosial.`)) return;
    }
    try {
      const r = await api("/api/publish", { method: "POST", body: JSON.stringify({ itemId: id, platforms, dryRun, confirm: !dryRun }) });
      openResultModal(dryRun ? `Dry-run ${id}` : `Publikasi ${id}`, r);
      if (!dryRun) { await loadAll(); renderNav(); renderPage(); }
    } catch (e) {
      openResultModal(dryRun ? `Dry-run gagal ${id}` : `Publikasi gagal ${id}`, { error: e.message });
    }
  }
}
function openResultModal(title, data) {
  openModal(title, "Output dari connector.", `<pre style="white-space:pre-wrap;font-family:var(--mono);font-size:12px;background:#f7f5fd;border:1px solid var(--line);border-radius:8px;padding:12px;max-height:420px;overflow:auto">${esc(JSON.stringify(data, null, 2))}</pre>`,
    `<button class="btn btn-primary" data-close>Tutup</button>`);
}

/* ---------- CSV import for metrics ---------- */
function openMetricImportModal() {
  const body = `<div class="field">
    <label class="field-label">Tempel CSV</label>
    <textarea class="textarea" id="csvMetrics" style="min-height:180px;font-family:var(--mono);font-size:12px" placeholder="item_id,platform,week,reach,impressions,likes,comments,shares,saves,clicks,leads,spend
SOC-101,instagram,2026-W53,1200,1500,80,12,5,9,4,2,50000"></textarea>
    <div class="field-hint">Header wajib: item_id, platform, week (atau date). Kolom lain opsional: reach, impressions, likes, comments, shares, saves, clicks, leads, spend.</div>
  </div>`;
  openModal("Impor metrik dari CSV", "Baris akan ditambahkan ke Performa.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="doCsvImport">Impor</button>`,
    (root) => {
      $("#doCsvImport", root).addEventListener("click", async () => {
        try {
          const r = await api("/api/metrics/import", { method: "POST", body: JSON.stringify({ csv: $("#csvMetrics", root).value }) });
          closeModal(); await loadAll(); renderPage(); toast(`${r.imported} baris diimpor${r.skipped.length ? `, ${r.skipped.length} dilewati` : ""}.`);
        } catch (e) { toast(e.message); }
      });
    });
}

/* ---------- users ---------- */
function renderUsers() {
  if (!isAdmin()) { setPage("dashboard"); return; }
  $("#pageTitle").textContent = "Pengguna";
  $("#pageSub").textContent = "Atur siapa saja yang bisa mengakses MarkApp. Setiap peran punya hak akses berbeda.";
  $("#pageActions").innerHTML = `<button class="btn btn-primary" id="addUser">Tambah pengguna</button>`;
  $("#addUser").addEventListener("click", () => openUserModal(null));

  $("#pageContent").innerHTML = `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Nama</th><th>Email</th><th>Peran</th><th>Status</th><th>Dibuat</th><th></th></tr></thead>
        <tbody>
          ${state.users.map((u) => `<tr>
            <td><div style="display:flex;align-items:center;gap:9px"><span class="avatar avatar-sm">${esc(initials(u.name))}</span><span class="table-title">${esc(u.name)}</span></div></td>
            <td>${esc(u.email)}</td>
            <td><span class="status-pill ${u.role === "super_admin" ? "st-approved" : u.role === "admin" ? "st-published" : u.role === "editor" ? "st-idea" : "st-draft"}">${esc(ROLE_LABELS[u.role] || u.role)}</span></td>
            <td>${u.active ? `<span class="status-pill st-approved">Aktif</span>` : `<span class="status-pill st-rejected">Nonaktif</span>`}</td>
            <td>${esc(fmtDate(u.createdAt))}</td>
            <td style="white-space:nowrap;text-align:right">
              <button class="btn btn-secondary btn-sm" data-edit-user="${esc(u.id)}">Ubah</button>
              ${u.id !== state.user.id && state.user.role === "super_admin" ? `<button class="btn btn-danger btn-sm" data-del-user="${esc(u.id)}">Hapus</button>` : ""}
            </td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <div class="card">
      <h3 class="section-title">Hak akses</h3>
      <div class="detail-grid">
        <div><div class="k">Super admin</div><div class="v">Semua akses, termasuk menambah admin, menghapus pengguna, dan menyimpan koneksi platform.</div></div>
        <div><div class="k">Admin</div><div class="v">Mengelola pengguna (editor/viewer), konten, performa, koneksi platform.</div></div>
        <div><div class="k">Editor</div><div class="v">Membuat dan mengubah konten, input data performa. Tidak bisa mengelola pengguna.</div></div>
        <div><div class="k">Lihat saja</div><div class="v">Hanya melihat Brain Dump, Review, dan Performa.</div></div>
      </div>
    </div>`;

  $$("#pageContent [data-edit-user]").forEach((b) => b.addEventListener("click", () => openUserModal(b.dataset.editUser)));
  $$("#pageContent [data-del-user]").forEach((b) => b.addEventListener("click", async () => {
    if (!confirm("Hapus pengguna ini?")) return;
    try { await api(`/api/users/${b.dataset.delUser}`, { method: "DELETE" }); await loadAll(); renderUsers(); toast("Pengguna dihapus."); } catch (e) { toast(e.message); }
  }));
}
function openUserModal(id) {
  const u = id ? userById(id) : null;
  const body = `<div class="form-grid">
    <div class="field full"><label class="field-label">Nama</label><input class="input" id="uName" value="${esc(u?.name || "")}" placeholder="Nama lengkap"></div>
    <div class="field full"><label class="field-label">Email</label><input class="input" id="uEmail" type="email" value="${esc(u?.email || "")}" ${u ? "disabled" : ""} placeholder="nama@alun2.com"></div>
    <div class="field full"><label class="field-label">Nomor WhatsApp (opsional, untuk kirim kredensial)</label><input class="input" id="uPhone" value="${esc(u?.phone || "")}" placeholder="08xxxxxxxxxx"></div>
    <div class="field"><label class="field-label">Peran</label><select class="select" id="uRole" style="width:100%">
      ${Object.entries(ROLE_LABELS).map(([k, l]) => `<option value="${k}" ${u?.role === k ? "selected" : ""} ${(k === "super_admin" || k === "admin") && state.user.role !== "super_admin" ? "disabled" : ""}>${l}</option>`).join("")}
    </select></div>
    <div class="field"><label class="field-label">${u ? "Reset password (opsional)" : "Password (opsional)"}</label><span class="pw-wrap"><input class="input" id="uPass" type="password" placeholder="${u ? "Biarkan kosong" : "Kosongkan untuk dibuat otomatis"}"><button type="button" class="pw-toggle" data-pw-target="uPass">Lihat</button></span></div>
    ${u ? `<div class="field full"><label class="field-label">Status akses</label><select class="select" id="uActive" style="width:100%"><option value="true" ${u.active ? "selected" : ""}>Aktif</option><option value="false" ${!u.active ? "selected" : ""}>Nonaktif</option></select></div>` : ""}
  </div>`;
  openModal(u ? "Ubah pengguna" : "Tambah pengguna", u ? u.email : "Pengguna baru akan bisa login sesuai peran yang dipilih.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="saveUser">${u ? "Simpan perubahan" : "Tambah pengguna"}</button>`,
    (root) => {
      $("#saveUser", root).addEventListener("click", async () => {
        const payload = { name: $("#uName", root).value.trim(), role: $("#uRole", root).value, phone: $("#uPhone", root).value.trim() };
        const pw = $("#uPass", root).value;
        if (pw) payload.password = pw;
        if (u) payload.active = $("#uActive", root).value === "true";
        try {
          if (u) {
            await api(`/api/users/${u.id}`, { method: "PATCH", body: JSON.stringify(payload) });
            closeModal(); await loadAll(); renderUsers(); toast("Pengguna diperbarui.");
          } else {
            const r = await api("/api/users", { method: "POST", body: JSON.stringify({ ...payload, email: $("#uEmail", root).value.trim() }) });
            closeModal(); await loadAll(); renderUsers();
            if (r.credentials) showCredentialsModal(r.credentials, r.user);
            toast("Pengguna ditambahkan — kredensial siap dikirim.");
          }
        } catch (e) { toast(e.message); }
      });
    });
}

/* ---------- kredensial & akun ---------- */
function showCredentialsModal(cred, user) {
  const phone = (user && user.phone) ? String(user.phone).replace(/[^0-9]/g, "").replace(/^0/, "62") : "";
  const waLink = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(cred.message)}` : "";
  const mailLink = `mailto:${encodeURIComponent(cred.email)}?subject=${encodeURIComponent("Akses MarkApp ALUN2")}&body=${encodeURIComponent(cred.message)}`;
  const body = `<div class="field">
    <label class="field-label">Pesan kredensial</label>
    <textarea class="textarea" id="credMsg" rows="7" readonly>${esc(cred.message)}</textarea>
    <div class="field-hint">Kirim pesan ini ke pengguna lewat WhatsApp atau email. Mereka juga bisa atur password sendiri lewat link undangan di dalam pesan.</div>
  </div>
  <div class="cred-actions">
    <button class="btn btn-secondary btn-sm" id="credCopy">Salin pesan</button>
    ${waLink ? `<a class="btn btn-primary btn-sm" href="${esc(waLink)}" target="_blank" rel="noopener">Kirim via WhatsApp</a>` : `<span class="field-hint">Nomor WhatsApp belum diisi — tambahkan lewat Ubah pengguna untuk kirim otomatis.</span>`}
    <a class="btn btn-secondary btn-sm" href="${esc(mailLink)}">Buka email</a>
  </div>
  <div class="cred-meta"><div><b>Email</b> ${esc(cred.email)}</div><div><b>Password sementara</b> <code>${esc(cred.password)}</code></div><div><b>Link undangan</b> <span class="field-hint">${esc(cred.inviteUrl)}</span></div></div>`;
  openModal("Kredensial pengguna", "Kirim ke pengguna baru — mereka bisa langsung ganti kredensial sendiri.", body,
    `<button class="btn btn-primary" data-close>Tutup</button>`,
    (root) => {
      $("#credCopy", root).addEventListener("click", () => {
        const el = $("#credMsg", root);
        el.select();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).then(() => toast("Pesan kredensial disalin."), () => {});
      });
    });
}

function openAccountModal() {
  const u = state.user;
  const body = `<div class="form-grid" style="grid-template-columns:1fr">
    <div class="field"><label class="field-label">Nama</label><input class="input" id="accName" value="${esc(u.name)}"></div>
    <div class="field"><label class="field-label">Email</label><input class="input" id="accEmail" type="email" value="${esc(u.email)}"></div>
    <div class="field"><label class="field-label">Password saat ini</label><span class="pw-wrap"><input class="input" type="password" id="accCur" autocomplete="current-password"><button type="button" class="pw-toggle" data-pw-target="accCur">Lihat</button></span></div>
    <div class="field"><label class="field-label">Password baru (opsional)</label><span class="pw-wrap"><input class="input" type="password" id="accNew" placeholder="Minimal 8 karakter" autocomplete="new-password"><button type="button" class="pw-toggle" data-pw-target="accNew">Lihat</button></span></div>
    <div class="field-hint">Peran: ${esc(ROLE_LABELS[u.role] || u.role)}. Kamu bisa ubah nama, email, dan password sendiri kapan saja.</div>
  </div>`;
  openModal("Akun saya", "Kredensial dan preferensi akunmu.", body,
    `<button class="btn btn-ghost" id="accLogout">Keluar</button><span style="flex:1"></span><button class="btn btn-secondary" data-close>Tutup</button><button class="btn btn-primary" id="accSave">Simpan</button>`,
    (root) => {
      $("#accSave", root).addEventListener("click", async () => {
        try {
          const name = $("#accName", root).value.trim();
          const email = $("#accEmail", root).value.trim();
          const cur = $("#accCur", root).value;
          const nw = $("#accNew", root).value;
          if (name !== u.name || email !== u.email) {
            const r = await api("/api/me", { method: "PATCH", body: JSON.stringify({ name, email }) });
            state.user = r.user;
            toast("Profil diperbarui.");
          }
          if (nw) {
            if (!cur) return toast("Isi password saat ini untuk mengganti password.");
            await api("/api/me/password", { method: "POST", body: JSON.stringify({ currentPassword: cur, newPassword: nw }) });
            toast("Password diperbarui.");
          }
          closeModal();
          await loadAll();
          renderNav();
          renderSidebarUser();
          renderPage();
        } catch (e) { toast(e.message); }
      });
      $("#accLogout", root).addEventListener("click", async () => {
        try { await api("/api/logout", { method: "POST" }); } catch { /* ignore */ }
        setApiToken("");
        state.user = null;
        closeModal();
        showAuth("login");
      });
    });
}

/* ---------- settings ---------- */
function renderSettings() {
  $("#pageTitle").textContent = "Pengaturan";
  $("#pageSub").textContent = "Preferensi publikasi, koneksi akun sosial, integrasi performa, dan akunmu.";
  $("#pageActions").innerHTML = "";
  const u = state.user;
  const origin = location.origin;
  const snippet = `<script src="${origin}/track.js" data-endpoint="${origin}" data-site="alun-alun" defer></script>`;
  const filled = Object.values(state.connectorFields || {}).flat().filter((f) => f.configured).length;

  $("#pageContent").innerHTML = `
    <div id="connBox"></div>
    <div class="two-col" style="margin-top:12px">
      <div class="card">
        <h3 class="section-title">Integrasi performa</h3>
        <p class="field-hint" style="margin:0 0 10px">Tarikan otomatis dari API platform memakai kredensial di Koneksi akun sosial di atas. Untuk website, pasang snippet pelacakan di semua halaman.</p>
        <div class="integration-card" style="margin-bottom:8px"><div><h3>API sosial (Meta, Threads, X, TikTok)</h3><p>${filled} kredensial terisi. Setelah token diisi, klik "Cek semua koneksi".</p></div></div>
        <div class="integration-card"><div><h3>Website tracking</h3><p>${state.websiteStats ? `${state.websiteStats.total} kunjungan tercatat (${state.websiteStats.last7} dalam 7 hari)` : "Belum ada data"}</p></div></div>
        <div class="field" style="margin-top:10px">
          <label class="field-label">Snippet untuk website ALUN2</label>
          <textarea class="textarea" id="trackSnippet" rows="2" readonly style="font-family:var(--mono);font-size:11px">${esc(snippet)}</textarea>
          <div class="field-hint">Tempel sebelum &lt;/body&gt;. Kunjungan dengan parameter <code>utm_content=SOC-101</code> akan tercatat ke konten terkait.</div>
          <button class="btn btn-secondary btn-sm" id="copySnippet" style="margin-top:6px">Salin snippet</button>
        </div>
      </div>
      <div class="card">
        <h3 class="section-title">Akun</h3>
        <div class="detail-grid">
          <div><div class="k">Nama</div><div class="v">${esc(u.name)}</div></div>
          <div><div class="k">Email</div><div class="v">${esc(u.email)}</div></div>
          <div><div class="k">Peran</div><div class="v">${esc(ROLE_LABELS[u.role] || u.role)}</div></div>
        </div>
        <h3 class="section-title" style="margin-top:14px">Ganti password</h3>
        <div class="form-grid" style="grid-template-columns:1fr">
          <div class="field"><label class="field-label">Password saat ini</label><span class="pw-wrap"><input class="input" type="password" id="curPass"><button type="button" class="pw-toggle" data-pw-target="curPass">Lihat</button></span></div>
          <div class="field"><label class="field-label">Password baru</label><span class="pw-wrap"><input class="input" type="password" id="newPass" placeholder="Minimal 8 karakter"><button type="button" class="pw-toggle" data-pw-target="newPass">Lihat</button></span></div>
          <div><button class="btn btn-primary" id="savePass">Simpan password</button></div>
        </div>
      </div>
    </div>
    <div class="card" style="margin-top:12px">
      <h3 class="section-title">Preferensi publikasi</h3>
      <p class="field-hint" style="margin:0">Publikasi selalu mulai dengan mode uji (dry-run) di halaman Publikasi; publikasi langsung butuh konfirmasi dan hanya untuk konten berstatus Disetujui. Kredensial platform diatur di Koneksi akun sosial di atas.</p>
    </div>
    <div class="card" style="margin-top:12px">
      <div class="card-top" style="align-items:center">
        <div>
          <h3 class="section-title" style="margin:0">Integrasi MCP — Selly / FunnelOS</h3>
          <p class="field-hint" style="margin:4px 0 0">Percakapan dan konten dari FunnelOS bisa membaca daftar konten, metrik, dan menautkan leads ke konten lewat <code>utm_content</code>.</p>
        </div>
      </div>
      <div class="detail-grid" style="margin-top:10px">
        <div><div class="k">Endpoint MCP</div><div class="v"><code>${esc((state.mcp && state.mcp.endpoint) || `${origin}/api/mcp`)}</code></div></div>
        <div><div class="k">Status token</div><div class="v">${state.mcp && state.mcp.hasToken ? `Aktif (berakhiran ${esc(state.mcp.tokenTail)})` : "Belum ada token"}</div></div>
      </div>
      <div class="field" style="margin-top:10px">
        <label class="field-label">Konfigurasi klien MCP</label>
        <textarea class="textarea" id="mcpSnippet" rows="7" readonly style="font-family:var(--mono);font-size:11px">${esc(mcpSnippet())}</textarea>
        <div class="field-hint">Kirim endpoint dan token ini ke Selly. Setiap link yang dipakai di konten memakai <code>utm_content=content-&lt;ID&gt;</code> supaya leads dari FunnelOS bisa ditelusuri ke kontennya.</div>
        <div class="cred-actions" style="margin-top:8px">
          <button class="btn btn-secondary btn-sm" id="copyMcp">Salin konfigurasi</button>
          ${state.user.role === "super_admin" ? `<button class="btn btn-primary btn-sm" id="rotateMcpToken">${state.mcp && state.mcp.hasToken ? "Ganti token" : "Buat token"}</button>` : ""}
        </div>
        ${state.mcpTokenShown ? `<div class="cred-meta" style="margin-top:8px"><div><b>Token baru (salin sekarang, tidak ditampilkan lagi)</b> <code>${esc(state.mcpTokenShown)}</code></div></div>` : ""}
      </div>
      <div class="mcp-tools">
        ${((state.mcp && state.mcp.tools) || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
      </div>
      <p class="field-hint" style="margin:8px 0 0">Tools: <code>content_list</code> daftar konten, <code>content_get</code> detail konten, <code>content_by_utm</code> cari konten dari <code>utm_content</code>, <code>content_create</code> buat ide baru dari FunnelOS, <code>content_update</code> ubah status/permalink, <code>content_metrics</code> performa, <code>content_utm</code> semua kode UTM, <code>pipeline_list</code> pipeline mingguan, <code>brand_get</code> guideline brand.</p>
    </div>
    <div class="card" style="margin-top:12px">
      <h3 class="section-title">Tentang ruang kerja ini</h3>
      <p class="field-hint" style="margin:0">MarkApp menyimpan konten, status produksi, brand guideline, kolaborator, laporan, dan metrik mingguan di server ini.</p>
    </div>`;

  const connBox = $("#connBox");
  if (connBox) {
    connBox.innerHTML = connectionSettingsHtml();
    bindConnectionSettings(connBox);
  }
  const cs = $("#copySnippet");
  if (cs) cs.addEventListener("click", () => {
    const el = $("#trackSnippet");
    el.select();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).then(() => toast("Snippet disalin."), () => {});
  });
  $("#savePass").addEventListener("click", async () => {
    try {
      await api("/api/me/password", { method: "POST", body: JSON.stringify({ currentPassword: $("#curPass").value, newPassword: $("#newPass").value }) });
      $("#curPass").value = "";
      $("#newPass").value = "";
      toast("Password diperbarui.");
    } catch (e) { toast(e.message); }
  });
  const cm = $("#copyMcp");
  if (cm) cm.addEventListener("click", () => {
    const el = $("#mcpSnippet");
    el.select();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).then(() => toast("Konfigurasi MCP disalin."), () => {});
  });
  const rm = $("#rotateMcpToken");
  if (rm) rm.addEventListener("click", async () => {
    if (state.mcp && state.mcp.hasToken && !confirm("Token lama akan berhenti bekerja. Lanjut ganti token?")) return;
    try {
      const r = await api("/api/mcp-token", { method: "POST" });
      state.mcpTokenShown = r.token;
      state.mcp = { ...(state.mcp || {}), endpoint: r.endpoint, hasToken: true, tokenTail: "…" + r.token.slice(-4) };
      toast("Token MCP baru dibuat.");
      renderSettings();
    } catch (e) { toast(e.message); }
  });
}

function mcpSnippet() {
  const m = state.mcp || {};
  const endpoint = m.endpoint || `${location.origin}/api/mcp`;
  const token = state.mcpTokenShown || "<TOKEN_MCP>";
  return JSON.stringify({
    mcpServers: {
      markapp: {
        type: "http",
        url: endpoint,
        headers: { Authorization: `Bearer ${token}` },
      },
    },
  }, null, 2);
}

/* ---------- item modal ---------- */
function toLocalInput(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

let itemModalFormat = "reel";
function openItemModal(id) {
  const it = id ? itemById(id) : null;
  const f = it?.format || "reel";
  itemModalFormat = f;
  const b = it?.brief || {};
  const social = f !== "article";
  const users = state.users.filter((u) => u.active);
  const suggestions = HASHTAG_SUGGESTIONS[it?.pillar || "otomatisasi"] || [];
  const body = `
    <form id="itemForm">
      <div class="form-grid">
        <div class="field full"><label class="field-label">Judul internal *</label><input class="input" id="fTitle" required value="${esc(it?.title || "")}" placeholder="Contoh: 5 otomatisasi klinik gigi"></div>
        <div class="field"><label class="field-label">Format konten *</label><select class="select" id="fFormat" style="width:100%">
          ${Object.entries(FORMATS).map(([k, v]) => `<option value="${k}" ${f === k ? "selected" : ""}>${v.label}</option>`).join("")}
        </select></div>
        <div class="field"><label class="field-label">Status</label><select class="select" id="fStatus" style="width:100%">
          ${["idea", "draft", "pending_review", "approved"].map((k) => `<option value="${k}" ${(it?.status || "draft") === k ? "selected" : ""}>${STATUS_LABELS[k]}</option>`).join("")}
        </select></div>
        <div class="field"><label class="field-label">Pillar</label><select class="select" id="fPillar" style="width:100%">
          ${Object.entries(PILLAR_LABELS).map(([k, l]) => `<option value="${k}" ${(it?.pillar || "otomatisasi") === k ? "selected" : ""}>${l}</option>`).join("")}
        </select></div>
        <div class="field"><label class="field-label">Offer</label><select class="select" id="fOffer" style="width:100%">
          ${Object.entries(OFFER_LABELS).map(([k, l]) => `<option value="${k}" ${(it?.offer || "raas") === k ? "selected" : ""}>${l}</option>`).join("")}
        </select></div>
        <div class="field full">
          <label class="field-label">Hook / topik utama <span id="hookCount" class="field-hint"></span></label>
          <input class="input" id="fHook" value="${esc(it?.hook || "")}" placeholder="Maksimal 12 kata untuk format sosial">
          <div class="field-hint">Tulis janji atau konteks paling konkret. Untuk Reel/Thread/Story/Carousel, hook maksimal 12 kata.</div>
        </div>
        <div class="field full">
          <label class="field-label">Caption / isi</label>
          <textarea class="textarea" id="fCaption" placeholder="Tulis caption siap posting atau ringkasan isi artikel">${esc(it?.caption || "")}</textarea>
        </div>
        <div class="field full">
          <label class="field-label">Hashtag (opsional)</label>
          <input class="input" id="fHashtags" value="${esc((it?.hashtags || []).join(" "))}" placeholder="#AIuntukBisnis #OtomatisasiBisnis">
          <div class="filters" style="margin-top:5px">${suggestions.map((h) => `<button type="button" class="chip" data-suggest-hashtag="${esc(h)}">+ ${esc(h)}</button>`).join("")}</div>
          <div class="field-hint">Hanya dipakai bila relevan. Maksimal 6, pisahkan dengan spasi.</div>
        </div>
        <div class="field full">
          <label class="field-label">Tag (opsional, pisahkan dengan koma)</label>
          <input class="input" id="fTags" value="${esc((it?.tags || []).join(", "))}" placeholder="kampanye, prioritas, q1">
          <div class="field-hint">Bebas, bisa lebih dari satu tag untuk memudahkan pencarian.</div>
        </div>
        <div class="field full">
          <label class="field-label">Kolaborator (opsional)</label>
          <div class="filters">
            ${users.map((u) => `<label class="chip" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer"><input type="checkbox" class="collab-check" value="${esc(u.id)}" ${(it?.collaborators || []).includes(u.id) ? "checked" : ""}> ${esc(u.name)}</label>`).join("") || `<span class="field-hint">Belum ada pengguna lain.</span>`}
          </div>
        </div>
        <div class="field full"><label class="field-label">Tujuan konten</label><input class="input" id="fObjective" value="${esc(b.objective || "")}" placeholder="Contoh: menarik pemilik klinik untuk minta daftar periksa"></div>
        <div class="field"><label class="field-label">Audiens</label><input class="input" id="fAudience" value="${esc(b.audience || "Pemilik usaha & tim in-house (min. omzet Rp 300 juta/bulan)")}"></div>
        <div class="field"><label class="field-label">Konteks</label><input class="input" id="fContext" value="${esc(b.context || "")}" placeholder="Situasi / momen yang melatarbelakangi"></div>
        <div class="field"><label class="field-label">Goals</label><input class="input" id="fGoals" value="${esc(b.goals || "")}" placeholder="Contoh: 30 komentar, 15 leads"></div>
        <div class="field"><label class="field-label">Target / metrik</label><input class="input" id="fTarget" value="${esc(b.target || "")}" placeholder="Contoh: 10.000 reach, 2% ER"></div>
        <div class="field"><label class="field-label">CTA</label><input class="input" id="fCta" value="${esc(it?.cta || b.cta || "")}" placeholder="Komentar 'GIGI' / kirim pesan 'HASIL'"></div>
        <div class="field full"><label class="field-label">Pesan utama</label><input class="input" id="fKeyMessage" value="${esc(b.keyMessage || "")}" placeholder="Satu kalimat yang harus diingat audiens"></div>
        <div class="field full"><label class="field-label">Detail yang paling sering dilewat</label><input class="input" id="fKeyDetail" value="${esc(b.keyDetail || "")}" placeholder="Satu detail operasional yang membedakan"></div>
        <div class="field full"><label class="field-label">Brief visual</label><textarea class="textarea" id="fVisual" placeholder="Arahan visual singkat untuk tim produksi">${esc(b.visualBrief || "")}</textarea></div>
        <div class="field full"><label class="field-label">Prompt visual (opsional)</label><textarea class="textarea" id="fPromptVisual" rows="2" placeholder="Prompt gambar/video siap tempel ke generator">${esc(b.promptVisual || "")}</textarea></div>
        <div class="field full"><label class="field-label">Prompt animasi (opsional)</label><textarea class="textarea" id="fPromptAnimation" rows="2" placeholder="Arahan gerak, cut, transisi">${esc(b.promptAnimation || "")}</textarea></div>
        <div class="field full"><label class="field-label">Prompt audio / sound (opsional)</label><textarea class="textarea" id="fPromptAudio" rows="2" placeholder="Narasi, tempo, musik latar">${esc(b.promptAudio || "")}</textarea></div>
        <div class="field full"><label class="field-label">Prompt caption (opsional)</label><textarea class="textarea" id="fPromptCaption" rows="2" placeholder="Arahan gaya caption">${esc(b.promptCaption || "")}</textarea></div>
        <div class="field full" id="formatSpecific"></div>
        <div class="field"><label class="field-label">Link konten terpublikasi (permalink)</label><input class="input" id="fPermalink" value="${esc(it?.permalink || "")}" placeholder="https://instagram.com/p/..."></div>
        <div class="field"><label class="field-label">Thumbnail konten (URL)</label>
          <div style="display:flex;gap:6px"><input class="input" id="fThumb" value="${esc(it?.thumbnailUrl || "")}" placeholder="https://..."><button type="button" class="btn btn-secondary btn-sm" id="fThumbFetch">Ambil dari link</button></div>
        </div>
        <div class="field full"><label class="field-label">Sumber / trend (opsional, satu per baris: Label | URL)</label><textarea class="textarea" id="fSources" placeholder="Kompas Tekno | https://...">${esc((it?.sources || []).map((s) => `${s.label} | ${s.url}`).join("\n"))}</textarea></div>
        <div class="field full"><label class="field-label">Catatan internal</label><textarea class="textarea" id="fNotes" placeholder="Catatan untuk tim">${esc(b.notes || "")}</textarea></div>
      </div>
    </form>`;

  openModal(it ? `Ubah konten · ${it.id}` : "Tambah konten", "Isi brief sesuai format. Field bertanda * wajib.", body,
    `<button class="btn btn-secondary" data-close>Batal</button><button class="btn btn-primary" id="saveItem">${it ? "Simpan perubahan" : "Simpan ke Brain Dump"}</button>`,
    (root) => {
      const renderFormatFields = () => {
        const fmt = $("#fFormat", root).value;
        itemModalFormat = fmt;
        const c = it?.content || {};
        let html = "";
        if (fmt === "reel") {
          html = `<div class="form-grid" style="padding:0"><div class="field"><label class="field-label">Durasi (detik)</label><input class="input" type="number" id="fDuration" min="15" max="75" value="${c.durationSec || 35}"></div><div class="field"><label class="field-label">Struktur reel</label><input class="input" id="fFormatNote" value="${esc(b.formatNotes || "")}" placeholder="Hook 3 dtk → masalah → solusi → CTA"></div></div>`;
        } else if (fmt === "carousel") {
          html = `<div class="field"><label class="field-label">Jumlah slide</label><input class="input" type="number" id="fSlideCount" min="3" max="12" value="${(c.slides || []).length || 6}"></div>`;
        } else if (fmt === "story") {
          html = `<div class="field"><label class="field-label">Tipe story</label><select class="select" id="fStoryType" style="width:100%">${[["daily-update", "Update harian"], ["poll", "Polling"], ["question", "Pertanyaan"]].map(([k, l]) => `<option value="${k}" ${(c.storyType || "daily-update") === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>`;
        } else if (fmt === "thread") {
          html = `<div class="field"><label class="field-label">Pertanyaan diskusi</label><input class="input" id="fDiscussion" value="${esc(c.discussionPrompt || "")}" placeholder="Pertanyaan penutup untuk memancing reply"></div>`;
        } else if (fmt === "ads") {
          html = `<div class="form-grid" style="padding:0"><div class="field"><label class="field-label">Tujuan iklan</label><input class="input" id="fAdsObjective" value="${esc(b.adsObjective || "")}" placeholder="Traffic / Leads / Engagement"></div><div class="field"><label class="field-label">Budget (Rp)</label><input class="input" type="number" id="fAdsBudget" min="0" value="${Number(b.adsBudget) || 0}"></div></div>`;
        } else {
          html = `<div class="form-grid" style="padding:0"><div class="field"><label class="field-label">Keyword utama</label><input class="input" id="fKeyword" value="${esc(b.primaryKeyword || "")}" placeholder="otomatisasi AI untuk bisnis jasa lokal"></div><div class="field"><label class="field-label">Slug</label><input class="input" id="fSlug" value="${esc(b.slug || "")}" placeholder="otomatisasi-ai-bisnis-jasa-lokal"></div><div class="field full"><label class="field-label">Meta description</label><input class="input" id="fMeta" value="${esc(b.metaDescription || "")}" placeholder="110–165 karakter"></div></div>`;
        }
        $("#formatSpecific", root).innerHTML = `<div class="setup-note" style="margin-bottom:10px"><b>Panduan ${esc(FORMATS[fmt].label)}:</b> ${esc(FORMAT_GUIDE[fmt])}</div>${html}`;
      };
      renderFormatFields();
      const updateHookCount = () => {
        const n = wordCount($("#fHook", root).value);
        const el = $("#hookCount", root);
        el.textContent = `${n} kata` + (n > 12 ? " · lebih dari 12 kata" : "");
        el.style.color = n > 12 ? "var(--warn)" : "var(--muted)";
      };
      $("#fHook", root).addEventListener("input", updateHookCount);
      updateHookCount();
      $("#fFormat", root).addEventListener("change", renderFormatFields);
      const tf = $("#fThumbFetch", root);
      if (tf) tf.addEventListener("click", async () => {
        const link = $("#fPermalink", root).value.trim();
        if (!link) return toast("Isi link konten terpublikasi dulu.");
        tf.disabled = true; tf.textContent = "Mengambil…";
        try {
          const r = await api(`/api/link-preview?url=${encodeURIComponent(link)}`);
          if (r.image) $("#fThumb", root).value = r.image;
          if (r.title && !$("#fTitle", root).value.trim()) $("#fTitle", root).value = r.title;
          toast(r.image ? "Thumbnail diambil dari link." : "Link tidak punya gambar og:image.");
        } catch (e) { toast(e.message); }
        tf.disabled = false; tf.textContent = "Ambil dari link";
      });
      $$("[data-suggest-hashtag]", root).forEach((chip) => chip.addEventListener("click", () => {
        const input = $("#fHashtags", root);
        const cur = input.value.trim();
        if (!cur.split(/\s+/).includes(chip.dataset.suggestHashtag)) input.value = (cur ? cur + " " : "") + chip.dataset.suggestHashtag;
      }));

      $("#saveItem", root).addEventListener("click", async () => {
        const fmt = $("#fFormat", root).value;
        const title = $("#fTitle", root).value.trim();
        if (!title) return toast("Judul wajib diisi.");
        const hashtags = $("#fHashtags", root).value.split(/\s+/).map((x) => x.trim()).filter(Boolean);
        if (hashtags.length > 6) return toast("Hashtag maksimal 6.");
        const tags = $("#fTags", root).value.split(",").map((x) => x.trim()).filter(Boolean);
        const sources = $("#fSources", root).value.split("\n").map((line) => line.trim()).filter(Boolean).map((line) => {
          const [label, ...rest] = line.split("|");
          return { label: (label || "").trim(), url: rest.join("|").trim() };
        }).filter((s) => s.url);
        const collaborators = $$(".collab-check", root).filter((c) => c.checked).map((c) => c.value);
        const content = { ...(it?.content || {}) };
        if (fmt === "reel") {
          content.durationSec = Number($("#fDuration", root)?.value) || 35;
        } else if (fmt === "story") {
          content.storyType = $("#fStoryType", root)?.value || "daily-update";
        } else if (fmt === "thread") {
          content.discussionPrompt = $("#fDiscussion", root)?.value || "";
        }
        const payload = {
          title,
          format: fmt,
          status: $("#fStatus", root).value,
          pillar: $("#fPillar", root).value,
          offer: $("#fOffer", root).value,
          hook: $("#fHook", root).value.trim(),
          caption: $("#fCaption", root).value,
          hashtags,
          tags,
          permalink: $("#fPermalink", root).value.trim(),
          thumbnailUrl: $("#fThumb", root).value.trim(),
          collaborators,
          cta: $("#fCta", root).value.trim(),
          sources,
          content,
          brief: {
            ...(it?.brief || {}),
            objective: $("#fObjective", root).value.trim(),
            audience: $("#fAudience", root).value.trim(),
            context: $("#fContext", root).value.trim(),
            goals: $("#fGoals", root).value.trim(),
            target: $("#fTarget", root).value.trim(),
            adsObjective: $("#fAdsObjective", root)?.value?.trim() || b.adsObjective || "",
            adsBudget: Number($("#fAdsBudget", root)?.value) || 0,
            keyMessage: $("#fKeyMessage", root).value.trim(),
            keyDetail: $("#fKeyDetail", root).value.trim(),
            cta: $("#fCta", root).value.trim(),
            visualBrief: $("#fVisual", root).value.trim(),
            promptVisual: $("#fPromptVisual", root).value.trim(),
            promptAnimation: $("#fPromptAnimation", root).value.trim(),
            promptAudio: $("#fPromptAudio", root).value.trim(),
            promptCaption: $("#fPromptCaption", root).value.trim(),
            notes: $("#fNotes", root).value.trim(),
            formatNotes: $("#fFormatNote", root)?.value?.trim() || b.formatNotes || "",
            primaryKeyword: $("#fKeyword", root)?.value?.trim() || b.primaryKeyword || "",
            metaDescription: $("#fMeta", root)?.value?.trim() || b.metaDescription || "",
            slug: $("#fSlug", root)?.value?.trim() || b.slug || "",
          },
        };
        try {
          if (it) await api(`/api/items/${it.id}`, { method: "PATCH", body: JSON.stringify(payload) });
          else await api("/api/items", { method: "POST", body: JSON.stringify(payload) });
          closeModal();
          await loadAll();
          renderNav();
          renderPage();
          toast(it ? "Konten diperbarui." : "Konten ditambahkan ke Brain Dump.");
        } catch (e) { toast(e.message); }
      });
    });
}

/* ---------- drawer ---------- */
function openDrawer(id) {
  const it = itemById(id);
  if (!it) return;
  const collaborators = (it.collaborators || []).map((uid) => userById(uid)).filter(Boolean);
  const body = `
    <div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${formatBadge(it.format)}${statusPill(it.status)}<span class="field-hint">${esc(it.id)}</span></div>
      <h2 style="margin:8px 0 0;font-size:20px;line-height:1.25;letter-spacing:-0.015em">${esc(it.title)}</h2>
    </div>
    <div class="meta-row">
      <span>Pillar: <b>${esc(PILLAR_LABELS[it.pillar] || it.pillar || "—")}</b></span>
      <span>Offer: <b>${esc(OFFER_LABELS[it.offer] || it.offer || "—")}</b></span>
      <span>Platform: <b>${esc((it.platforms || []).join(", ") || "—")}</b></span>
      <span>Diperbarui: <b>${esc(fmtDate(it.updatedAt || it.createdAt))}</b></span>
      ${it.scheduledAt ? `<span>Jadwal: <b>${esc(fmtDateTime(it.scheduledAt))}</b></span>` : ""}
      ${it.publishedAt ? `<span>Terposting: <b>${esc(fmtDateTime(it.publishedAt))}</b></span>` : ""}
      ${(it.tags || []).length ? `<span>Tag: <b>${esc(it.tags.join(", "))}</b></span>` : ""}
      ${it.permalink ? `<span>Link: <a href="${esc(it.permalink)}" target="_blank" rel="noopener">buka konten</a></span>` : ""}
    </div>
    ${it.lastPublishError ? `<div class="form-error">Percobaan auto-publish terakhir gagal: ${esc(it.lastPublishError)}</div>` : ""}
    ${it.hook ? `<div class="preview-box"><div class="preview-label">Hook (${wordCount(it.hook)} kata)</div><div style="font-weight:650;font-size:15px">${esc(it.hook)}</div></div>` : ""}
    <h3>Pratinjau ${esc((FORMATS[it.format] || {}).label || "Konten")}</h3>
    ${renderPreview(it)}
    ${(it.hashtags || []).length ? `<div class="hashtag-row">${it.hashtags.map(esc).join(" ")}</div>` : ""}
    <h3>Simulasi postingan</h3>
    ${postSimulationHtml(it)}
    <h3>Brief</h3>
    ${briefGrid(it) || `<p class="field-hint">Belum ada brief.</p>`}
    ${promptSection(it)}
    ${collaborators.length ? `<div><h3>Kolaborator</h3><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">${collaborators.map((u) => `<span class="tag" style="display:inline-flex;align-items:center;gap:5px"><span class="avatar avatar-sm">${esc(initials(u.name))}</span>${esc(u.name)}</span>`).join("")}</div></div>` : ""}
    <div><h3>Angka & sumber</h3>${claimsList(it.claims)}${sourcesList(it)}</div>
    ${it.rejectReason ? `<div class="form-error">Alasan ditolak: ${esc(it.rejectReason)}</div>` : ""}
    ${(it.status === "approved" || it.status === "scheduled") ? `<div class="schedule-box">
      <div class="preview-label">Penjadwalan otomatis</div>
      <div class="field-hint" style="margin:4px 0 6px">Saat waktunya tiba, sistem otomatis memposting konten ini memakai kredensial platform di Pengaturan → Koneksi akun sosial.</div>
      <div class="schedule-row"><input type="datetime-local" class="input" id="drawerSched" value="${it.scheduledAt ? toLocalInput(it.scheduledAt) : ""}"><button class="btn btn-primary btn-sm" id="drawerSchedule">${it.status === "scheduled" ? "Perbarui jadwal" : "Jadwalkan"}</button></div>
    </div>` : ""}
    <div class="review-actions" style="margin-top:4px">
      ${canEdit() ? `<button class="btn btn-primary btn-sm" id="drawerEdit">Ubah konten</button>` : ""}
      ${canEdit() && it.status === "pending_review" ? `<button class="btn btn-secondary btn-sm" id="drawerApprove">Setujui</button><button class="btn btn-danger btn-sm" id="drawerReject">Tolak</button>` : ""}
      ${isAdmin() ? `<button class="btn btn-ghost btn-sm" id="drawerDelete">Hapus</button>` : ""}
    </div>`;
  closeDrawer();
  $("#drawerRoot").innerHTML = `<div class="drawer-backdrop" id="drawerBackdrop"></div><aside class="drawer" role="dialog" aria-label="Detail konten">
    <div class="drawer-head"><div class="field-hint">Detail konten</div><button class="icon-x" id="drawerClose" aria-label="Tutup"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button></div>
    <div class="drawer-body">${body}</div></aside>`;
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerBackdrop").addEventListener("click", closeDrawer);
  $$("#drawerRoot [data-copy-text]").forEach((b) => b.addEventListener("click", () => {
    const text = decodeURIComponent(b.dataset.copyText || "");
    const done = () => { const old = b.textContent; b.textContent = "Tersalin"; setTimeout(() => { b.textContent = old; }, 1200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => {});
  }));
  const de = $("#drawerEdit");
  if (de) de.addEventListener("click", () => { const id = it.id; closeDrawer(); openItemModal(id); });
  const sc = $("#drawerSchedule");
  if (sc) sc.addEventListener("click", async () => {
    const v = $("#drawerSched").value;
    if (!v) return toast("Pilih tanggal & jam dulu.");
    try {
      await api(`/api/items/${it.id}`, { method: "PATCH", body: JSON.stringify({ status: "scheduled", scheduledAt: new Date(v).toISOString() }) });
      closeDrawer();
      await loadAll();
      renderNav();
      renderPage();
      toast(`${it.id} dijadwalkan ${fmtDateTime(new Date(v).toISOString())}.`);
    } catch (e) { toast(e.message); }
  });
  const da = $("#drawerApprove");
  if (da) da.addEventListener("click", async () => { try { await api(`/api/items/${it.id}`, { method: "PATCH", body: JSON.stringify({ status: "approved" }) }); closeDrawer(); await loadAll(); renderNav(); renderPage(); toast(`${it.id} disetujui.`); } catch (e) { toast(e.message); } });
  const dr = $("#drawerReject");
  if (dr) dr.addEventListener("click", () => { const id = it.id; closeDrawer(); openRejectModal(id); });
  const dd = $("#drawerDelete");
  if (dd) dd.addEventListener("click", async () => { if (!confirm("Hapus konten ini?")) return; try { await api(`/api/items/${it.id}`, { method: "DELETE" }); closeDrawer(); await loadAll(); renderNav(); renderPage(); toast("Konten dihapus."); } catch (e) { toast(e.message); } });
}
function closeDrawer() { $("#drawerRoot").innerHTML = ""; }

/* ---------- modal ---------- */
function openModal(title, sub, bodyHtml, footHtml, mount) {
  $("#modalRoot").innerHTML = `<div class="modal-backdrop" id="modalBackdrop"><div class="modal" role="dialog" aria-modal="true">
    <div class="modal-head"><div><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div><button class="icon-x" data-close aria-label="Tutup"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button></div>
    <div class="modal-body">${bodyHtml}</div>
    <div class="modal-foot">${footHtml || ""}</div>
  </div></div>`;
  const root = $("#modalRoot .modal");
  $$("[data-close]", root).forEach((b) => b.addEventListener("click", closeModal));
  $("#modalBackdrop").addEventListener("click", (e) => { if (e.target.id === "modalBackdrop") closeModal(); });
  if (mount) mount(root);
}
function closeModal() { $("#modalRoot").innerHTML = ""; }

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeModal(); closeDrawer(); }
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-pw-target]");
  if (!btn) return;
  const inp = document.getElementById(btn.dataset.pwTarget);
  if (!inp) return;
  const show = inp.type === "password";
  inp.type = show ? "text" : "password";
  btn.textContent = show ? "Sembunyikan" : "Lihat";
  btn.setAttribute("aria-label", show ? "Sembunyikan password" : "Tampilkan password");
});

document.addEventListener("DOMContentLoaded", () => {
  const fb = document.getElementById("feedbackBtn");
  if (fb) fb.addEventListener("click", () => openFeedbackModal());
});

boot();
