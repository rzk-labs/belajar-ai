/* ============================================================
   MATERI BELAJAR AI  —  satu-satunya file yang perlu diisi.
   Syntaro: untuk menambah materi dari video, tambahkan objek baru
   ke array MATERI di bawah (format sama dengan yang ada).
   GAYA BAHASA (wajib ikuti): kalimat pendek, pakai analogi sehari-hari,
   istilah Inggris dijelaskan saat pertama muncul, poin pertama = "Intinya".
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
    judul: "1. Apa itu AI? (dari nol)",
    ringkas: "Kenalan dengan AI, ML, dan LLM tanpa istilah ribet.",
    sumber: "Silabus acuan: microsoft/generative-ai-for-beginners (MIT), ditulis ulang.",
    isi: [
      "💡 <b>Intinya:</b> AI itu program komputer yang bisa 'belajar' dari contoh, lalu dipakai untuk menjawab atau membuat sesuatu.",
      "<b>AI (Artificial Intelligence)</b> = kecerdasan buatan. Komputer yang bisa melakukan hal yang biasanya butuh otak manusia, seperti mengenali foto, menerjemahkan, atau menulis.",
      "<b>Machine Learning / ML</b> = cara AI belajar. Bukan diajari aturan satu per satu, tapi diberi <b>banyak contoh</b>. Mirip anak belajar mengenali kucing: dikasih lihat banyak foto kucing, lama-lama paham sendiri.",
      "<b>LLM (Large Language Model)</b> = 'model bahasa besar'. Ini AI yang sudah membaca teks dalam jumlah raksasa, jadi jago menulis dan ngobrol. ChatGPT, Claude, dan Gemini adalah LLM.",
      "Cara kerja LLM yang paling sederhana: <b>menebak kata berikutnya</b>, seperti fitur 'saran kata' di keyboard HP, tapi jauh lebih pintar.",
      "Urutannya dari yang paling luas: AI → ML → LLM. LLM adalah bagian dari ML, ML adalah bagian dari AI."
    ],
    kuis: [
      { t: "ML (Machine Learning) itu belajar dengan cara apa?", o: ["Dikasih banyak contoh data", "Dikasih buku aturan tebal", "Menunggu diperbaiki manusia tiap hari", "Meniru layar komputer"], j: 0, p: "ML belajar dari banyak contoh, seperti anak belajar mengenali kucing dari banyak foto." },
      { t: "Apa yang dilakukan LLM, intinya?", o: ["Mencari di internet", "Menebak kata berikutnya", "Menyimpan file", "Menggambar"], j: 1, p: "LLM menyusun jawaban dengan menebak kata demi kata, seperti saran kata di keyboard." },
      { t: "Mana yang cakupannya paling luas?", o: ["LLM", "ML", "AI", "ChatGPT"], j: 2, p: "AI adalah payung terbesar. ML dan LLM ada di dalamnya." }
    ]
  },
  {
    id: "cara-kerja-llm",
    judul: "2. Cara kerja chatbot AI (token, ingatan, kreativitas)",
    ringkas: "Kenapa AI bisa lupa, dan kenapa jawabannya bisa beda-beda.",
    isi: [
      "💡 <b>Intinya:</b> AI membaca potongan kecil teks, punya batas ingatan, dan jawabannya bisa diatur dari 'aman' sampai 'kreatif'.",
      "<b>Token</b> = potongan kecil teks, kira-kira ¾ kata. AI membaca dan menulis per token, bukan per huruf. Biaya dan batas pemakaian AI juga dihitung dari token.",
      "<b>Context window</b> = 'meja kerja' AI. Hanya teks yang muat di meja itu yang bisa dilihat AI. Kalau obrolan terlalu panjang, bagian awal jatuh dari meja dan AI jadi lupa.",
      "<b>Temperature</b> = tombol kreativitas. Rendah: jawaban stabil dan mirip-mirip (cocok untuk data/fakta). Tinggi: jawaban lebih bervariasi (cocok untuk ide dan caption).",
      "AI <b>tidak membuka kamus fakta</b>. Ia menyusun kalimat yang kedengarannya paling masuk akal. Karena itu jawabannya tetap perlu dicek.",
      "<b>Training</b> = masa belajar AI (mahal, dilakukan di pabrik AI). <b>Inference</b> = saat kamu bertanya dan AI menjawab. Kamu selalu ada di tahap inference."
    ],
    kuis: [
      { t: "Context window itu apa?", o: ["Jumlah bahasa yang dikuasai AI", "Batas teks yang bisa 'dilihat' AI sekaligus", "Kecepatan internet", "Ukuran layar"], j: 1, p: "Seperti meja kerja: kalau penuh, teks paling lama jatuh dan AI lupa." },
      { t: "Kamu butuh jawaban yang stabil dan faktual. Temperature sebaiknya ...", o: ["Tinggi", "Rendah", "Tidak ngaruh", "Dimatikan"], j: 1, p: "Rendah = lebih konsisten. Tinggi = lebih kreatif tapi lebih acak." },
      { t: "Saat kamu mengetik pertanyaan ke ChatGPT, tahap itu namanya ...", o: ["Training", "Inference", "Coding", "Download"], j: 1, p: "Training = belajar. Inference = memakai AI yang sudah jadi." }
    ]
  },
  {
    id: "prompting",
    judul: "3. Cara bertanya ke AI yang benar (prompt)",
    ringkas: "Rumus mudah supaya jawaban AI pas dengan maumu.",
    isi: [
      "💡 <b>Intinya:</b> semakin jelas permintaanmu, semakin bagus jawaban AI. Anggap AI sebagai asisten baru yang pintar tapi belum kenal kamu.",
      "<b>Prompt</b> = kalimat perintah atau pertanyaan yang kamu tulis ke AI.",
      "Pakai 5 unsur ini (singkatan <b>P-K-T-F-C</b>):",
      "1️⃣ <b>Peran</b> — AI jadi siapa? <i>'Kamu adalah copywriter Instagram.'</i>",
      "2️⃣ <b>Konteks</b> — latar belakangnya. <i>'Untuk brand tas wanita, target anak muda.'</i>",
      "3️⃣ <b>Tugas</b> — suruh apa? <i>'Buatkan 3 caption.'</i>",
      "4️⃣ <b>Format</b> — hasilnya berbentuk apa? <i>'Maksimal 30 kata, tambah 3 hashtag.'</i>",
      "5️⃣ <b>Contoh</b> — tunjukkan gaya yang kamu suka. <i>'Contoh gayanya: Siap jalan hari ini!'</i> (memberi contoh disebut <b>few-shot</b>).",
      "Hasil kurang pas? Jangan hanya kirim ulang. <b>Perbaiki promptnya</b>: tambah konteks atau format yang kurang.",
      "Tugas besar? Pecah jadi langkah kecil. Atau tambahkan 'jelaskan langkah demi langkah'."
    ],
    kuis: [
      { t: "Untuk apa kita menulis 'Format' di prompt?", o: ["Menentukan bentuk hasilnya (poin, tabel, jumlah kata)", "Mengganti AI-nya", "Membuat AI lebih cepat", "Menghapus konteks"], j: 0, p: "Format memberi tahu AI bentuk jawaban yang kamu mau." },
      { t: "Memberi 1–2 contoh hasil yang kamu suka disebut ...", o: ["Zero-shot", "Few-shot", "Fine-tuning", "Cache"], j: 1, p: "Few-shot = beri beberapa contoh supaya AI meniru gayanya." },
      { t: "Jawaban AI kurang pas. Langkah terbaik?", o: ["Kirim ulang persis sama", "Perjelas konteks atau format di prompt", "Ganti HP", "Berhenti pakai AI"], j: 1, p: "Perbaiki prompt-nya, jangan hanya mengulang." }
    ],
    praktik: {
      judul: "Latihan menulis prompt",
      perintah: "Coba tulis prompt untuk: 'minta AI membuat caption Instagram untuk produk tas'. Usahakan ada 5 unsur: peran, konteks, tugas, format, dan contoh. Lalu tekan 'Nilai prompt'.",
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
    judul: "4. Kapan AI bisa salah (dan cara mengatasinya)",
    ringkas: "AI itu asisten draf, bukan hakim kebenaran.",
    isi: [
      "💡 <b>Intinya:</b> AI bisa salah tapi terdengar sangat yakin. Kamu tetap yang memutuskan di akhir.",
      "<b>Halusinasi</b> = AI mengarang fakta, angka, atau sumber yang sebenarnya tidak ada, dengan gaya meyakinkan. Contoh: menyebut judul buku yang tidak pernah terbit.",
      "<b>Cara mengurangi halusinasi:</b> (1) tempel data aslinya di chat, lalu minta AI menjawab <i>hanya dari data itu</i>; (2) minta sumbernya; (3) cek ulang hal penting.",
      "<b>Bias</b> = kecenderungan berat sebelah. AI belajar dari tulisan manusia, jadi bisa ikut membawa prasangka yang ada di sana.",
      "<b>Privasi:</b> jangan tempel password, kode rahasia, atau data pribadi pelanggan ke AI publik.",
      "Pegangan gampang: <b>AI = asisten yang bikin draf. Kamu = penentu akhir.</b>"
    ],
    kuis: [
      { t: "Halusinasi pada AI artinya ...", o: ["AI jadi lambat", "AI mengarang info salah dengan yakin", "AI menolak menjawab", "Layar berkedip"], j: 1, p: "Jawaban salah yang terdengar meyakinkan." },
      { t: "Cara paling ampuh agar AI tidak ngarang soal data bisnismu?", o: ["Bertanya dengan huruf besar", "Tempel data aslinya, lalu minta jawab dari data itu", "Menanyakan berkali-kali", "Matikan internet"], j: 1, p: "AI jadi punya bahan nyata, tidak perlu menebak." },
      { t: "Mana yang AMAN ditempel ke AI publik?", o: ["Password email", "Teks artikel yang sudah publik", "Kode rahasia API", "KTP pelanggan"], j: 1, p: "Hanya data yang tidak sensitif." }
    ]
  },
  {
    id: "agen-tools",
    judul: "5. AI yang bisa 'bekerja' sendiri (agen & tools)",
    ringkas: "Dari sekadar ngobrol menjadi bisa mengerjakan tugas.",
    isi: [
      "💡 <b>Intinya:</b> chatbot biasa hanya menjawab. <b>Agen AI</b> bisa menjalankan langkah-langkah sampai tugas selesai, pakai 'alat' yang diberikan.",
      "<b>Tool (alat)</b> = kemampuan tambahan untuk AI, misalnya cari di web, baca file, atau cek stok. AI sendiri yang memutuskan kapan memakainya.",
      "<b>Agen</b> = AI yang mengulang: <i>pikir → pakai alat → lihat hasil → lanjut</i>, sampai tugas beres. Seperti karyawan yang tidak perlu disuruh tiap langkah.",
      "<b>RAG</b> = AI membuka dokumen yang relevan dulu, baru menjawab dari dokumen itu. Seperti ujian open-book: jawabannya lebih akurat.",
      "<b>MCP</b> = 'colokan standar' untuk menyambungkan AI ke aplikasi atau data, misalnya ERP atau Gmail.",
      "<b>Aturan aman:</b> beri AI akses <b>seperlunya saja</b>, dan untuk aksi berisiko (hapus data, kirim email, bayar) tetap <b>minta persetujuan manusia</b> dulu."
    ],
    kuis: [
      { t: "Apa bedanya agen AI dengan chatbot biasa?", o: ["Agen lebih lucu", "Agen bisa pakai alat dan mengulang langkah sampai tugas selesai", "Agen tidak butuh data", "Agen selalu offline"], j: 1, p: "Agen = AI + alat + pengulangan langkah." },
      { t: "RAG itu artinya ...", o: ["AI buka dokumen relevan dulu, lalu menjawab dari situ", "Melatih ulang AI dari nol", "Menghapus memori AI", "Menggandakan token"], j: 0, p: "Seperti ujian open-book, jawaban lebih akurat." },
      { t: "Aturan aman memberi akses ke agen AI?", o: ["Beri semua akses supaya cepat", "Akses seperlunya, aksi berisiko minta persetujuan manusia", "Tanpa batas", "Hanya malam hari"], j: 1, p: "Beri akses sekecil mungkin dan tetap awasi aksi penting." }
    ]
  }
];
