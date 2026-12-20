/**
 * FINAL CONFIG — Semua teks, lagu, tanggal lahir, & data bisa diedit di sini.
 */
window.BIRTHDAY_CONFIG = {
  fullName: "Istik Faziah",
  nickname: "Istik",
  birthDate: "21 Desember 2006",
  birthShort: "21 / 12 / 2006",
  ageToday: 20, // 2026 - 2006 = 20 tahun
  dateLabel: "21 Desember 2026",
  kostDuration: "1,5 tahun sekost bareng",
  senderName: "Kinanti Rai Utami", // Ganti namamu di sini kalau mau
  pageTitle: "Happy 20th Birthday, Istik Faziah!",

  // Lagu: Happy Birthday (Piano Version) di folder assets
  music: {
    enabled: true,
    customAudioSrc: "assets/Happy Birthday (Piano Version).mp3",
    labelCustom: "Happy Birthday (Piano)",
    labelDefault: "Soft Music",
  },

  // Opening Gate
  opening: {
    eyebrow: "21 . 12 . 2026 · special drop",
    title: "Hai, Istik Faziah!",
    subtitle: "Pake earphone atau gedein volume dikit yaa, terus scroll pelan-pelan sampe paling bawah.",
    buttonText: "Are you ready?",
    hint: "lagu bakal auto play pas kamu klik ♪",
  },

  // 2 foto asli dari folder proyek
  heroPhoto: "ca897584-505a-4649-b307-71870693a7b0.jpeg",
  idCardPhoto: "670297948_18099738017053489_6895673619222858369_n.jpg",
  photoNotes: [
    {
      src: "ca897584-505a-4649-b307-71870693a7b0.jpeg",
      caption: "Birthday girl energy!",
      note: "Semoga hari ini jadi hari yang menyenangkan dan penuh hal baik buat kamu.",
    },
    {
      src: "670297948_18099738017053489_6895673619222858369_n.jpg",
      caption: "ID Card · Istik Faziah",
      note: "Foto kedua dari ig maaf ya soalnya hp aku lagi ucak. Next birthday aku bikin pake foto kita ber 2 yaa!",
    },
  ],

  // ID Card lucu
  idCard: {
    code: "NO. 21122006",
    fields: [
      { label: "Name", value: "Istik Faziah" },
      { label: "DOB", value: "21 / 12 / 2006 (20th)" },
      { label: "Status", value: "Bestie kost · 1,5 thn" },
      { label: "Fav Color", value: "Pink obviously" },
      { label: "Flower", value: "Pink Lily" },
    ],
    signature: "Istik F.",
  },

  // Kalender Desember 2026 (21 Desember ditandai!)
  calendar: {
    monthName: "Desember",
    year: 2026,
    highlightDay: 21,
    badge: "save the date",
    noteTitle: "21 Desember — Hari Istik!",
    noteText: "Resmi masuk chapter 20 nih. Dari 21 Desember 2006 sampe hari ini, terima kasih udah lahir & bikin kost jadi seru banget.",
  },

  // About Her (santai ala Gen Z)
  about: {
    title: "About Her",
    rows: [
      { label: "Full Name", value: "Istik Faziah (alias Istik)" },
      { label: "Birthday", value: "21 Desember 2006 — welcome to 20!" },
      { label: "Sekost Bareng", value: "1,5 tahun (± 547 hari survive bareng di kost)" },
      { label: "Vibe", value: "Kalem di luar, ketawanya nular banget di dalem" },
      { label: "Fav Aesthetic", value: "Pinky grils" },
      { label: "Core Memory", value: "Anak ilkom anti miskom & saling ngingetin makan" },
    ],
  },

  // Timeline 01-04 (gaya santai)
  journey: {
    title: "Our Lore",
    badge: "1,5 thn sekost",
    intro: "Nggak kerasa tau-tau udah 1,5 tahun aja kita berbagi atap yang sama. Recap dikit biar lucu:",
    items: [
      {
        num: "01.",
        title: "Awal Kenal",
        meta: "era masih jaim tipis-tipis",
        text: "Awalnya masih seperlunya doang, senyum-sapa sopan karena sama-sama masih adaptasi di kost.",
      },
      {
        num: "02.",
        title: "Mulai Nyambung",
        meta: "era hafal jam rawan laper",
        text: "Lama-lama malah klop banget. Udah mulai yapping ngalor-ngidul, curhat capek, sampe bahas hal nggak penting.",
      },
      {
        num: "03.",
        title: "Safe Space",
        meta: "1,5 tahun jalan",
        text: "Udah bukan cuma temen sekost biasa sih. Kamu tuh yang bikin suasana kost kerasa nyaman banget buat pulang.",
      },
      {
        num: "04.",
        title: "Level 20!",
        meta: "21 desember 2026",
        text: "Hari ini resmi punya kamu. Slow down bentar, senyum dikit, terus enjoy the day ya!",
      },
    ],
  },

  // 6 Little Notes dengan ikon stiker lucu (bukan icon polos)
  notesGrid: {
    tag: "tap to open",
    badge: "6 Little Stickers",
    items: [
      {
        image: "assets/1.png",
        sticker: "ribbon",
        label: "Note 01",
        title: "Enak diajak yapping",
        text: "Mau topik serius atau random nggak jelas, ngobrol sama kamu tuh selalu ngalir aja.",
      },
      {
        image: "assets/2.png",
        sticker: "cloud",
        label: "Note 02",
        title: "Zero drama",
        text: "Kamu tipe yang adem banget, nggak ribet, tapi pedulinya tuh selalu kerasa tulus.",
      },
      {
        image: "assets/3.png",
        sticker: "bunny",
        label: "Note 03",
        title: "Kuat banget plis",
        text: "Kadang keliatan santai aja padahal mungkin lagi capek juga. Keren banget udah sejauh ini!",
      },
      {
        image: "assets/4.png",
        sticker: "sparkle",
        label: "Note 04",
        title: "Ketawamu nular",
        text: "Hal receh di kost aja langsung jadi komedi banget kalo kamu udah mulai ketawa duluan.",
      },
      {
        image: "assets/5.png",
        sticker: "strawberry",
        label: "Note 05",
        title: "Rezeki anak kost",
        text: "Jujurly dapet temen sekost yang cocok selama 1,5 tahun itu blessing banget sih.",
      },
      {
        image: "assets/6.png",
        sticker: "bow",
        label: "Note 06",
        title: "Semoga makin lancar",
        text: "Di umur 20 ini semoga semua rencana, kuliah, dan hari-harimu makin dimudahkan.",
      },
    ],
  },

  // Mini check-in santai
  checkIn: {
    question: "Jujurly, umur 19 kemarin rasanya gimana?",
    options: [
      {
        label: "Capek dikit tapi survive",
        reply: "Valid banget sih. Makasih udah bertahan sejauh ini ya! Semoga umur 20 jauh lebih chill, tidurnya cukup, dan nggak harus mikul semuanya sendirian.",
      },
      {
        label: "Seru banget sih",
        reply: "Asik, ikut seneng dengernya! Semoga di umur 20 plot twist-nya makin seru lagi, dan kita masih sering ketawa bareng hal receh di kost.",
      },
      {
        label: "Rollercoaster banget",
        reply: "Sama banget kok, emang lagi fase tumbuh aja. Yang penting kamu nggak nyerah dan itu udah worth to celebrate banget hari ini!",
      },
    ],
  },

  // Photobox kamera sendiri (bisa preview & retake per foto!)
  photobox: {
    title: "Photobox",
    stripTitle: "Istik Faziah",
    stripSubtitle: "20th birthday · 21.12.2026",
    countdownSeconds: 3,
    defaultMode: "strip3",
  },

  // Tiup lilin paling bawah
  candles: {
    title: "Make a Wish",
    count: 5,
    promptMic: "Aktifkan Mic & Tiup",
    promptListening: "Lagi dengerin... tiup pelan ke arah mic ya!",
  },

  // Surat yang muncul SETELAH lilin padam (bahasa santai Gen Z, tetap tulus & ngena)
  message: {
    heading: "Happy 20th, Istik!",
    paragraphs: [
      "Nggak kerasa ya udah 1,5 tahun kita sekost bareng, eh tau-tau kamu udah masuk 20 aja. Dari yang awalnya masih saling sapa tipis-tipis, sekarang udah jadi temen yapping yang bikin kost kerasa jauh lebih hidup.",
      "Aku jarang banget ngomong gini langsung sih, tapi makasih banget ya udah jadi temen kost yang enak, nggak ribet, dan selalu apa adanya. Punya temen kayak kamu di kost tuh jujur bikin hari-hari biasa jadi nggak sepi.",
      "Di umur 20 ini, doa aku simpel tapi serius: semoga kamu sehat terus, rezekinya ngalir lancar, semua yang lagi kamu usahain dimudahkan satu-satu, dan dikelilingi orang-orang yang beneran tulus sama kamu.",
      "Kalo nanti lagi ada hari yang bikin mumet atau capek, jangan dipendem terus ya. Jangan keseringan telat makan, jangan begadang terus juga (plis). At least inget aja, masih ada satu orang di kost yang selalu support dan doain kamu.",
      "Selamat ulang tahun yang ke-20 ya, Istik Faziah! Enjoy your day, treat yourself yang enak, dan semoga chapter baru ini penuh hal baik buat kamu.",
    ],
    closing: "Cheers to 20,",
    signature: "Teman kostmu",
  },
};