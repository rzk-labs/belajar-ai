"use strict";
/* Skor per topik (0-100): baca 30 + kuis(terbaik) 50 + praktik 20.
   Topik tanpa praktik: baca 40 + kuis 60. */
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

let aktif = null;

function renderDaftar() {
  $("#daftar").innerHTML = window.MATERI.map((m) => {
    const p = skor(m);
    return `<button class="item ${m.id === aktif ? "on" : ""}" data-id="${esc(m.id)}">
      ${esc(m.judul)}<span class="pct">${p}%</span><div class="bar"><i style="width:${p}%"></i></div></button>`;
  }).join("");
  $("#daftar").querySelectorAll("button").forEach((b) => (b.onclick = () => { aktif = b.dataset.id; render(); }));
  const t = total();
  $("#ring").style.setProperty("--p", t);
  $("#ringTxt").textContent = t + "%";
  $("#level").textContent = level(t);
}

function renderKonten() {
  const m = window.MATERI.find((x) => x.id === aktif);
  if (!m) { $("#konten").innerHTML = '<p class="note">Pilih topik di kiri untuk mulai. Urutan: baca → kuis → praktik.</p>'; return; }
  const s = st(m.id);
  let h = `<h2>${esc(m.judul)}</h2><p>${esc(m.ringkas || "")}</p>`;
  if (m.sumber) h += `<p class="src">Sumber: ${esc(m.sumber)}</p>`;
  h += "<ul>" + m.isi.map((x) => `<li>${x}</li>`).join("") + "</ul>"; // isi = materi tepercaya milik sendiri
  h += `<button id="baca" ${s.baca ? "disabled" : ""}>${s.baca ? "✅ Sudah dibaca" : "Tandai sudah dibaca"}</button>`;
  if (m.kuis && m.kuis.length) {
    h += `<h3>Kuis <small>(skor terbaik: ${Math.round(s.kuis * 100)}%)</small></h3><div id="kuis">` +
      m.kuis.map((q, i) => `<div class="q"><b>${i + 1}. ${esc(q.t)}</b>` +
        q.o.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("") +
        `<div class="fb" id="fb${i}"></div></div>`).join("") +
      `<button id="cek">Periksa jawaban</button> <span id="hasil"></span></div>`;
  }
  if (m.praktik) {
    h += `<h3>🛠️ ${esc(m.praktik.judul)} ${s.praktik ? "✅" : ""}</h3><p>${esc(m.praktik.perintah)}</p>
      <textarea id="prompt" placeholder="Tulis prompt kamu di sini..."></textarea>
      <button id="nilai">Nilai prompt</button><div class="chips" id="chips"></div><p id="prakHasil"></p>`;
  }
  $("#konten").innerHTML = h;

  $("#baca").onclick = () => { s.baca = true; save(); render(); };
  if ($("#cek")) $("#cek").onclick = () => {
    let benar = 0;
    m.kuis.forEach((q, i) => {
      const v = document.querySelector(`input[name=q${i}]:checked`);
      const ok = v && Number(v.value) === q.j;
      if (ok) benar++;
      $("#fb" + i).innerHTML = ok ? `<span class="ok">Benar.</span> ${esc(q.p)}` : `<span class="no">${v ? "Kurang tepat." : "Belum dijawab."}</span> ${esc(q.p)}`;
    });
    const r = benar / m.kuis.length;
    if (r > s.kuis) s.kuis = r;
    save();
    $("#hasil").textContent = `Skor: ${benar}/${m.kuis.length}`;
    renderDaftar();
  };
  if ($("#nilai")) $("#nilai").onclick = () => {
    const teks = $("#prompt").value.toLowerCase();
    const hasil = m.praktik.cek.map((c) => ({ n: c.nama, ok: new RegExp(c.regex, "i").test(teks) }));
    $("#chips").innerHTML = hasil.map((x) => `<span class="${x.ok ? "y" : ""}">${x.ok ? "✓" : "✗"} ${esc(x.n)}</span>`).join("");
    const n = hasil.filter((x) => x.ok).length;
    const lulus = teks.trim().length >= 30 && n >= Math.ceil(hasil.length * 0.8);
    $("#prakHasil").innerHTML = lulus ? '<span class="ok">Lulus! Prompt kamu lengkap.</span>' : `Baru ${n}/${hasil.length} unsur. Lengkapi yang ✗ (min. 80% dan 30 huruf).`;
    if (lulus && !s.praktik) { s.praktik = true; save(); renderDaftar(); }
  };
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
      state = {}; save(); aktif = null; render();
    };
  };
}
function setUser(u) {
  user = u;
  if (u) localStorage.setItem(SESI, u); else localStorage.removeItem(SESI);
  state = load(); aktif = null; render();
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

function render() { renderAkun(); renderDaftar(); renderKonten(); }
render();
