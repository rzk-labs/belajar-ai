"use strict";
/* Skor per topik (0-100): baca 30 + kuis(terbaik) 50 + praktik 20.
   Topik tanpa praktik: baca 40 + kuis 60.
   Desain ramah ADHD: satu hal per layar (kartu kecil, 1 soal/layar), progres jelas,
   umpan balik langsung, tanpa animasi. */
const BASE = "belajar-ai-v1";            // progres tamu (data lama tetap aman)
const AKUN = BASE + ":akun", SESI = BASE + ":sesi";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

let user = localStorage.getItem(SESI) || null;
const key = () => (user ? BASE + ":u:" + user : BASE);
function readAkun() { try { const a = JSON.parse(localStorage.getItem(AKUN)); if (a && typeof a === "object") return a; } catch (e) {} return {}; }
function load() {
  try { const d = JSON.parse(localStorage.getItem(key())); if (d && typeof d === "object") return d; } catch (e) {}
  return {};
}
let state = load();
const save = () => localStorage.setItem(key(), JSON.stringify(state));
async function sha(t) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
const st = (id) => (state[id] = state[id] || { baca: false, kuis: 0, praktik: false });

function skor(m) {
  const s = st(m.id);
  const adaPraktik = !!m.praktik;
  const wBaca = adaPraktik ? 30 : 40, wKuis = adaPraktik ? 50 : 60, wPrak = adaPraktik ? 20 : 0;
  return Math.round((s.baca ? wBaca : 0) + (Math.max(0, Math.min(1, s.kuis)) * wKuis) + (s.praktik ? wPrak : 0));
}
function total() {
  const a = window.MATERI || [];
  return a.length ? Math.round(a.reduce((x, m) => x + skor(m), 0) / a.length) : 0;
}
function level(p) {
  return p >= 85 ? "Mahir" : p >= 60 ? "Menengah" : p >= 30 ? "Dasar" : "Pemula";
}
function menit(m) {
  const kata = m.isi.join(" ").replace(/<[^>]+>/g, "").split(/\s+/).length;
  return Math.max(2, Math.ceil(kata / 150 + (m.kuis ? m.kuis.length * 0.5 : 0) + (m.praktik ? 2 : 0)));
}

let aktif = null;
let ui = {};   // status sementara per topik (kartu keberapa, soal keberapa) — tidak disimpan
function U(m) {
  if (!ui[m.id]) {
    const s = st(m.id);
    const tab = !s.baca ? "baca" : (m.kuis && m.kuis.length && s.kuis < 0.99) ? "kuis" : (m.praktik && !s.praktik) ? "praktik" : "baca";
    ui[m.id] = { tab, i: 0, semua: false, q: 0, benar: 0, jawab: null, tamat: false };
  }
  return ui[m.id];
}

function renderDaftar() {
  $("#daftar").innerHTML = window.MATERI.map((m) => {
    const p = skor(m);
    const badge = p >= 85 ? "✅ Selesai" : p > 0 ? p + "%" : "Belum mulai";
    return `<button class="item ${m.id === aktif ? "on" : ""} ${p >= 85 ? "done" : ""}" data-id="${esc(m.id)}">
      <div class="row"><span class="nm">${esc(m.judul)}</span><span class="pct">${badge}</span></div><div class="bar"><i style="width:${p}%"></i></div></button>`;
  }).join("");
  const next = window.MATERI.find((m) => skor(m) < 85);
  if (next) {
    const mulai = total() === 0;
    $("#daftar").insertAdjacentHTML("afterbegin", `<button class="cta" data-id="${esc(next.id)}">▶ ${mulai ? "Mulai" : "Lanjut"}: ${esc(next.judul)}<small>⏱️ ±${menit(next)} menit</small></button>`);
  }
  $("#daftar").querySelectorAll("button").forEach((b) => (b.onclick = () => { aktif = b.dataset.id; render(); window.scrollTo(0, 0); }));
  const t = total();
  $("#ring").style.setProperty("--p", t);
  $("#ringTxt").textContent = t + "%";
  $("#level").textContent = level(t);
}

function renderKonten() {
  const m = window.MATERI.find((x) => x.id === aktif);
  if (!m) { $("#konten").innerHTML = '<p class="note">Pilih satu topik dari daftar untuk mulai. Cukup 1 topik dulu, ±5 menit.</p>'; return; }
  const s = st(m.id), u = U(m);
  const adaKuis = !!(m.kuis && m.kuis.length);
  const tabs = [["baca", "📖 Baca", s.baca]];
  if (adaKuis) tabs.push(["kuis", "✏️ Kuis", s.kuis >= 0.99]);
  if (m.praktik) tabs.push(["praktik", "🛠️ Praktik", s.praktik]);
  const idx = window.MATERI.indexOf(m), sel = window.MATERI[idx + 1];
  let h = `<button class="back ghost" id="kembali">← Semua topik</button><h2>${esc(m.judul)}</h2>
    <p class="mut">⏱️ ±${menit(m)} menit · ${esc(m.ringkas || "")}</p>`;
  if (skor(m) >= 85) h += `<div class="win">🎉 Mantap! Topik ini sudah kamu kuasai.</div>`;
  h += `<div class="tabs">` + tabs.map((t) => `<button class="tab ${u.tab === t[0] ? "on" : ""} ${t[2] ? "ok" : ""}" data-tab="${t[0]}">${t[2] ? "✅ " : ""}${t[1]}</button>`).join("") + `</div>`;
  h += `<div id="isiTab"></div>`;
  if (m.sumber) h += `<p class="src">Sumber: ${esc(m.sumber)}</p>`;
  h += `<div class="nav2">${sel ? `<button class="ghost" id="lanjutKe">Topik berikutnya →</button>` : ""}<button class="ghost" id="kembali2">← Semua topik</button></div>`;
  $("#konten").innerHTML = h;

  const balik = () => { aktif = null; render(); window.scrollTo(0, 0); };
  $("#kembali").onclick = balik; $("#kembali2").onclick = balik;
  if ($("#lanjutKe")) $("#lanjutKe").onclick = () => { aktif = sel.id; render(); window.scrollTo(0, 0); };
  $("#konten").querySelectorAll(".tab").forEach((b) => (b.onclick = () => { u.tab = b.dataset.tab; renderKonten(); }));
  const keTabBerikut = () => {
    u.tab = (adaKuis && s.kuis < 0.99 && u.tab === "baca") ? "kuis" : (m.praktik && !s.praktik) ? "praktik" : u.tab;
  };

  const box = $("#isiTab");
  if (u.tab === "baca") {
    const n = m.isi.length;
    if (u.semua) {
      box.innerHTML = "<ul class='semua'>" + m.isi.map((x) => `<li>${x}</li>`).join("") + "</ul>" +
        `<div class="aksi"><button id="tandai" ${s.baca ? "disabled" : ""}>${s.baca ? "✅ Sudah dibaca" : "Tandai sudah dibaca"}</button></div><button class="link" id="satu">Kembali ke kartu satu-satu</button>`;
      $("#satu").onclick = () => { u.semua = false; renderKonten(); };
      $("#tandai").onclick = () => { s.baca = true; save(); keTabBerikut(); render(); };
    } else {
      const i = Math.min(u.i, n - 1);
      box.innerHTML = `<div class="step">Kartu ${i + 1} dari ${n}</div><div class="bar big"><i style="width:${((i + 1) / n) * 100}%"></i></div>
        <div class="kartu">${m.isi[i]}</div>
        <div class="aksi">${i > 0 ? '<button class="ghost" id="prev">← Balik</button>' : ""}<button id="next">${i < n - 1 ? "Lanjut →" : "Selesai baca ✅"}</button></div>
        <button class="link" id="semua">Lihat semua sekaligus</button>`;
      if ($("#prev")) $("#prev").onclick = () => { u.i = i - 1; renderKonten(); };
      $("#semua").onclick = () => { u.semua = true; renderKonten(); };
      $("#next").onclick = () => {
        if (i < n - 1) { u.i = i + 1; renderKonten(); return; }
        s.baca = true; save(); u.i = 0; keTabBerikut(); render(); window.scrollTo(0, 0);
      };
    }
  } else if (u.tab === "kuis") {
    const n = m.kuis.length;
    if (u.tamat) {
      const sempurna = u.benar === n;
      box.innerHTML = `<div class="hasilBox"><div class="skorBesar">${u.benar} / ${n}</div>
        <p>${sempurna ? "🎉 Sempurna! Kamu paham bagian ini." : u.benar > 0 ? "👍 Bagus! Yang salah tadi justru bagian belajarnya." : "💪 Tidak apa-apa. Baca ulang kartunya, lalu coba lagi."}</p></div>
        <div class="aksi"><button class="ghost" id="ulang">Coba lagi</button><button id="lanjutTab">${m.praktik && !s.praktik ? "Lanjut ke Praktik →" : sel ? "Topik berikutnya →" : "Selesai"}</button></div>`;
      $("#ulang").onclick = () => { Object.assign(u, { q: 0, benar: 0, jawab: null, tamat: false }); renderKonten(); };
      $("#lanjutTab").onclick = () => {
        if (m.praktik && !s.praktik) { u.tab = "praktik"; renderKonten(); }
        else if (sel) { aktif = sel.id; render(); window.scrollTo(0, 0); }
        else { aktif = null; render(); window.scrollTo(0, 0); }
      };
    } else {
      const q = m.kuis[u.q], dijawab = u.jawab !== null;
      box.innerHTML = `<div class="step">Soal ${u.q + 1} dari ${n}</div><div class="bar big"><i style="width:${(u.q / n) * 100}%"></i></div>
        <div class="kartu"><b>${esc(q.t)}</b></div>
        <div class="opsi">${q.o.map((o, j) => `<button class="opt ${dijawab ? (j === q.j ? "benar" : j === u.jawab ? "salah" : "") : ""}" data-j="${j}" ${dijawab ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
        ${dijawab ? `<div class="fb ${u.jawab === q.j ? "ok" : "no"}">${u.jawab === q.j ? "✅ Benar!" : "❌ Belum tepat."} ${esc(q.p)}</div>
        <div class="aksi"><button id="lanjutSoal">${u.q < n - 1 ? "Soal berikutnya →" : "Lihat hasil"}</button></div>` : ""}`;
      box.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
        u.jawab = Number(b.dataset.j); if (u.jawab === q.j) u.benar++; renderKonten();
      }));
      if ($("#lanjutSoal")) $("#lanjutSoal").onclick = () => {
        if (u.q < n - 1) { u.q++; u.jawab = null; renderKonten(); return; }
        u.tamat = true;
        const r = u.benar / n; if (r > s.kuis) { s.kuis = r; save(); }
        render();
      };
    }
  } else if (u.tab === "praktik") {
    box.innerHTML = `<div class="kartu"><b>${esc(m.praktik.judul)}</b><br>${esc(m.praktik.perintah)}</div>
      <textarea id="prompt" placeholder="Tulis prompt kamu di sini... (tidak ada jawaban salah, ini latihan)"></textarea>
      <div class="aksi"><button id="nilai">Nilai prompt</button></div><div class="chips" id="chips"></div><p id="prakHasil"></p>`;
    $("#nilai").onclick = () => {
      const teks = $("#prompt").value.toLowerCase();
      const hasil = m.praktik.cek.map((c) => ({ n: c.nama, ok: new RegExp(c.regex, "i").test(teks) }));
      $("#chips").innerHTML = hasil.map((x) => `<span class="${x.ok ? "y" : ""}">${x.ok ? "✓" : "✗"} ${esc(x.n)}</span>`).join("");
      const n = hasil.filter((x) => x.ok).length;
      const lulus = teks.trim().length >= 30 && n >= Math.ceil(hasil.length * 0.8);
      $("#prakHasil").innerHTML = lulus ? '<span class="ok">🎉 Lulus! Prompt kamu lengkap.</span>' : `Baru ${n} dari ${hasil.length} unsur. Tambahkan yang bertanda ✗ ya (butuh minimal 80% dan 30 huruf).`;
      if (lulus && !s.praktik) { s.praktik = true; save(); renderDaftar(); }
    };
  }
}

function renderAkun() {
  $("#akun").innerHTML = user
    ? `<span class="who">👤 ${esc(user)}</span> <button class="ghost" id="keluar">Keluar</button>`
    : `<button id="masuk">Log in</button>`;
  if ($("#masuk")) $("#masuk").onclick = () => { $("#panelLogin").hidden = false; $("#lgPesan").textContent = ""; $("#lgNama").focus(); };
  if ($("#keluar")) $("#keluar").onclick = () => setUser(null);
  // Reset hanya tersedia setelah login, dan butuh ketik RESET.
  $("#resetArea").innerHTML = user ? '<button id="reset" class="ghost">Reset progres</button>' : "";
  if ($("#reset")) $("#reset").onclick = () => {
    $("#resetArea").innerHTML = '<input id="rsKetik" placeholder="ketik RESET" size="10"> <button id="rsOk" class="ghost">Hapus</button> <button id="rsBatal" class="ghost">Batal</button>';
    $("#rsBatal").onclick = renderAkun;
    $("#rsOk").onclick = () => {
      if ($("#rsKetik").value !== "RESET") { $("#rsKetik").value = ""; $("#rsKetik").placeholder = "harus persis: RESET"; return; }
      state = {}; ui = {}; save(); aktif = null; render();
    };
  };
}
function setUser(u) {
  user = u;
  if (u) localStorage.setItem(SESI, u); else localStorage.removeItem(SESI);
  state = load(); ui = {}; aktif = null; render();
}
$("#lgBatal").onclick = () => { $("#panelLogin").hidden = true; };
$("#lgOk").onclick = async () => {
  const nama = $("#lgNama").value.trim().toLowerCase(), pin = $("#lgPin").value;
  const gagal = (t) => { $("#lgPesan").textContent = t; };
  if (!/^[a-z0-9][a-z0-9 ._-]{1,19}$/.test(nama)) return gagal("Nama 2-20 karakter: huruf/angka/spasi/.-_");
  if (!/^\d{4,8}$/.test(pin)) return gagal("PIN harus 4-8 angka.");
  if (!window.crypto || !crypto.subtle) return gagal("Browser tidak mendukung login (butuh https).");
  const akun = readAkun(), h = await sha(nama + ":" + pin);
  if (akun[nama]) { if (akun[nama] !== h) return gagal("PIN salah."); }
  else {
    akun[nama] = h; localStorage.setItem(AKUN, JSON.stringify(akun));
    if (!localStorage.getItem(BASE + ":u:" + nama)) { const g = localStorage.getItem(BASE); if (g) localStorage.setItem(BASE + ":u:" + nama, g); } // akun baru mewarisi progres tamu
  }
  $("#lgNama").value = ""; $("#lgPin").value = ""; $("#panelLogin").hidden = true;
  setUser(nama);
};

function render() { $("main").classList.toggle("baca", !!aktif); renderAkun(); renderDaftar(); renderKonten(); }
render();
