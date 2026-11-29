/* ============================================================
   MATERI BELAJAR AI  —  satu-satunya file yang perlu diisi.
   Syntaro: untuk menambah materi dari video, tambahkan objek baru
   ke array MATERI di bawah (format sama dengan yang ada).
   Field:
     id        unik, huruf kecil-tanpa-spasi
     judul     judul topik
     ringkas   1 kalimat
     sumber    (opsional) asal materi, mis. "Video: <judul/URL>"
     isi       array paragraf/poin (boleh <b>..</b>)
     kuis      array { t: pertanyaan, o: [opsi], j: indeks jawaban benar, p: penjelasan }
     praktik   (opsional) { judul, perintah, cek: [ {nama, regex} ] }
               -> latihan menulis prompt; tiap cek = unsur yang harus muncul
   ============================================================ */
window.MATERI = [
  {
    id: "dasar-ai",
    judul: "1. Apa itu AI, Machine Learning, LLM",
    ringkas: "Peta besar: AI → ML → Deep Learning → LLM.",
    sumber: "Silabus acuan: microsoft/generative-ai-for-beginners (MIT), ditulis ulang.",
    isi: [
      "<b>AI</b> = program yang meniru kemampuan 'cerdas' manusia (mengenali, memutuskan, menulis).",
      "<b>Machine Learning (ML)</b> = AI yang <b>belajar dari contoh data</b>, bukan diprogram aturan satu per satu.",
      "<b>Deep Learning</b> = ML memakai jaringan saraf tiruan berlapis-lapis.",
      "<b>LLM (Large Language Model)</b> = model deep learning yang dilatih dari teks sangat banyak untuk <b>menebak kata berikutnya</b>. ChatGPT, Claude, Gemini adalah LLM.",
      "Urutan lingkup: AI ⊃ ML ⊃ Deep Learning ⊃ LLM."
    ],
    kuis: [
      { t: "Apa beda utama ML dengan program biasa?", o: ["ML lebih cepat", "ML belajar pola dari data contoh", "ML tidak butuh komputer", "ML selalu benar"], j: 1, p: "ML menemukan aturan sendiri dari data." },
      { t: "LLM pada dasarnya dilatih untuk ...", o: ["menggambar", "menebak kata/token berikutnya", "menyimpan database", "mencari di internet"], j: 1, p: "Inti LLM: prediksi token berikutnya." },
      { t: "Mana yang paling luas cakupannya?", o: ["LLM", "Deep Learning", "AI", "ML"], j: 2, p: "AI adalah payung terbesar." }
    ]
  },
  {
    id: "cara-kerja-llm",
    judul: "2. Cara kerja LLM: token, konteks, temperature",
    ringkas: "Kenapa jawaban AI bisa berbeda-beda dan bisa 'lupa'.",
    isi: [
      "<b>Token</b> = potongan teks (±¾ kata). Model membaca dan menulis dalam token, bukan huruf.",
      "<b>Context window</b> = 'ingatan kerja' model: batas jumlah token yang bisa dilihat sekaligus. Lewat batas → bagian awal terlupa.",
      "<b>Temperature</b> = tingkat acak. Rendah = konsisten/aman; tinggi = kreatif/bervariasi.",
      "Model <b>tidak mencari fakta</b>; ia menyusun teks yang paling mungkin. Itu sebabnya perlu dicek.",
      "<b>Training vs inference</b>: training = belajar (mahal, sekali); inference = dipakai menjawab (tiap kamu bertanya)."
    ],
    kuis: [
      { t: "Context window adalah ...", o: ["jumlah bahasa yang dikuasai", "batas teks yang bisa dilihat model sekaligus", "kecepatan internet", "ukuran layar"], j: 1, p: "Ini batas 'ingatan kerja' model." },
      { t: "Ingin jawaban konsisten dan faktual. Temperature sebaiknya ...", o: ["tinggi", "rendah", "tidak berpengaruh", "negatif"], j: 1, p: "Rendah = lebih deterministik." },
      { t: "Saat kamu mengirim pertanyaan ke ChatGPT, proses itu disebut ...", o: ["training", "inference", "labeling", "compiling"], j: 1, p: "Memakai model yang sudah jadi = inference." }
    ]
  },
  {
    id: "prompting",
    judul: "3. Prompting: cara bertanya yang bagus",
    ringkas: "Rumus prompt: Peran + Konteks + Tugas + Format + Contoh.",
    isi: [
      "Prompt yang jelas = hasil lebih baik. Rumus mudah diingat: <b>P-K-T-F-C</b>.",
      "<b>Peran</b>: 'Kamu adalah editor senior...'",
      "<b>Konteks</b>: latar, audiens, tujuan.",
      "<b>Tugas</b>: perintah spesifik (tulis, ringkas, bandingkan).",
      "<b>Format</b>: bentuk keluaran (tabel, 5 poin, maks 100 kata).",
      "<b>Contoh</b>: tunjukkan 1–2 contoh hasil yang diinginkan (few-shot).",
      "Tips: pecah tugas besar jadi langkah; minta model 'berpikir langkah demi langkah'; revisi prompt, bukan hanya mengulang."
    ],
    kuis: [
      { t: "Apa fungsi 'Format' dalam prompt?", o: ["menentukan bentuk keluaran", "mengganti model", "menghapus konteks", "mempercepat jawaban"], j: 0, p: "Format mengarahkan bentuk hasil." },
      { t: "Memberi 1–2 contoh hasil ideal disebut ...", o: ["zero-shot", "few-shot", "fine-tuning", "caching"], j: 1, p: "Few-shot prompting." },
      { t: "Hasil kurang pas. Langkah terbaik?", o: ["Ulangi persis sama", "Perjelas konteks/format di prompt", "Ganti komputer", "Menyerah"], j: 1, p: "Perbaiki prompt, jangan hanya mengulang." }
    ],
    praktik: {
      judul: "Lab Prompt",
      perintah: "Tulis prompt untuk: 'minta AI membuat caption Instagram tentang produk tas'. Usahakan memuat peran, konteks, tugas, format, dan contoh.",
      cek: [
        { nama: "Peran", regex: "(kamu adalah|anda adalah|bertindaklah|sebagai (seorang )?)" },
        { nama: "Konteks", regex: "(target|audiens|untuk (pembeli|pelanggan|anak muda|ibu)|tujuan|konteks|brand|merek)" },
        { nama: "Tugas", regex: "(buat|tulis|buatkan|susun|rangkum)" },
        { nama: "Format", regex: "(maks|maksimal|poin|tabel|kata|kalimat|format|hashtag)" },
        { nama: "Contoh", regex: "(contoh|misalnya|seperti ini|gaya)" }
      ]
    }
  },
  {
    id: "batasan",
    judul: "4. Batasan: halusinasi, bias, privasi",
    ringkas: "Kapan AI boleh dipercaya, kapan harus dicek.",
    isi: [
      "<b>Halusinasi</b> = model mengarang fakta/angka/sumber dengan percaya diri.",
      "Cara kurangi: minta sumber, tempel data aslinya di prompt (grounding), cek silang.",
      "<b>Bias</b>: model mewarisi bias dari data latihnya.",
      "<b>Privasi</b>: jangan tempel password, token, data pelanggan sensitif ke layanan publik.",
      "Aturan praktis: AI = <b>asisten draf</b>, kamu = <b>penentu akhir</b>."
    ],
    kuis: [
      { t: "Halusinasi adalah ...", o: ["model lambat", "model mengarang info yang salah dengan yakin", "model menolak menjawab", "layar berkedip"], j: 1, p: "Informasi salah tapi terdengar meyakinkan." },
      { t: "Cara paling efektif mengurangi halusinasi untuk data bisnis?", o: ["Tanya lebih keras", "Tempel data asli di prompt lalu minta jawab dari data itu", "Pakai huruf kapital", "Matikan internet"], j: 1, p: "Grounding pada data nyata." },
      { t: "Mana yang BOLEH ditempel ke AI publik?", o: ["Password email", "Teks artikel publik", "Token API", "KTP pelanggan"], j: 1, p: "Hanya data non-sensitif." }
    ]
  },
  {
    id: "agen-tools",
    judul: "5. Agen & tools: AI yang bisa bekerja",
    ringkas: "LLM + alat (tools) + loop = agen.",
    isi: [
      "<b>Tool / function calling</b>: model diberi alat (cari web, baca file, kirim email) dan memutuskan kapan memakainya.",
      "<b>Agen</b> = LLM yang berulang: pikir → pakai tool → lihat hasil → lanjut sampai tugas selesai.",
      "<b>RAG</b> (Retrieval-Augmented Generation) = ambil dokumen relevan dulu, lalu LLM menjawab berdasarkan dokumen itu.",
      "<b>MCP</b> = standar menyambungkan AI ke aplikasi/data (mis. ERP, Gmail).",
      "Prinsip aman: beri akses <b>seminimal perlu</b>, aksi berisiko minta persetujuan manusia."
    ],
    kuis: [
      { t: "Agen AI berbeda dari chatbot biasa karena ...", o: ["lebih lucu", "bisa memakai tools dan mengulang langkah sampai selesai", "tanpa data", "selalu offline"], j: 1, p: "Agen = LLM + tools + loop." },
      { t: "RAG berarti ...", o: ["ambil dokumen relevan lalu jawab dari dokumen itu", "melatih ulang model", "menghapus memori", "menggandakan token"], j: 0, p: "Retrieval-Augmented Generation." },
      { t: "Prinsip akses aman untuk agen?", o: ["Beri semua akses", "Akses seminimal perlu + persetujuan untuk aksi berisiko", "Tanpa batas", "Hanya malam hari"], j: 1, p: "Least privilege + human approval." }
    ]
  }
];
