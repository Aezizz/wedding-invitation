/**
 * TEMPLATE CONFIGURATION - WEDDING DATA
 * ----------------------------------------------------
 * File ini adalah pusat konfigurasi seluruh konten website undangan.
 * Anda dapat mengganti nama mempelai, tanggal acara, lokasi Google Maps,
 * nomor rekening, foto galeri, hingga musik latar hanya dari file ini.
 */

export const weddingData = {
  // Informasi Mempelai Pria & Wanita
  couple: {
    title: "The Wedding of",
    groom: {
      shortName: "Rama",
      fullName: "Rama Rizqullah Fahrizal, S.T, M.M",
      title: "Putra Pertama dari",
      fatherName: "Bapak dr. Yarra Rendy Fahrizal MARS.",
      motherName: "Ibu dr. Irma Kurniati M.biomed",
      turutMengundang: "Sumedi sekeluarga",
      instagram: "galaxyeyes16",
      photo: "/images/FotoPrewed_8.webp",
      bio: "Seorang pengembara teknologi yang akhirnya menemukan pelabuhan terakhirnya di hati sang bidadari.",
    },
    bride: {
      shortName: "Apsari",
      fullName: "Apsari Dita Indah Rahayu, S.T.",
      title: "Putri pertama dari",
      fatherName: "Bapak Sutopo (alm)",
      motherName: "Ibu Endang Murniyati, M. Pd",
      turutMengundang: "Sumedi sekeluarga",
      instagram: "apsarid",
      photo: "/images/FotoPrewed_4.webp",
      bio: "Pecinta seni dan kesederhanaan yang percaya bahwa cinta sejati selalu menemukan jalannya pulang.",
    },
  },

  // Foto Utama & Cover
  media: {
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    heroVideo: "/videos/hero.mp4",
    heroVideoPoster: "/video-poster.webp",
    bgPattern: "/images/bg1.webp",
    musicUrl: "/audio/ardhito-pramono-17-to-70.mp3",
    musicTitle: "Ardhito Pramono - 17 to 70",
  },

  // Ayat / Kutipan Cinta Pembuka
  quote: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    text: "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    source: "QS. Ar-Rum: 21",
  },

  // Agenda Acara (Akad & Resepsi)
  events: {
    targetCountdown: "2026-12-20T08:00:00+07:00", // Format ISO
    akad: {
      number: "01",
      title: "Akad Nikah",
      dayName: "Minggu",
      dateNumber: "20",
      monthYear: "Desember 2026",
      dateFormatted: "20 Desember 2026",
      time: "08.00 - 10.00",
      venue: "Masjid Baiturrahman",
      address:
        "Jl. Bella Casa Residence, Tirtajaya, Kec. Sukmajaya, Kota Depok, Jawa Barat 16412",
      mapsUrl: "https://maps.app.goo.gl/jdomYHgHJUTFQqxaA",
      note: "Note : Khusus Keluarga",
      calendarLink:
        "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Akad+Nikah+Resky+%26+Hana&dates=20261220T010000Z/20261220T030000Z&details=Pernikahan+Resky+%26+Hana&location=Masjid+Agung+Baiturrahman",
    },
    resepsi: {
      number: "02",
      title: "Resepsi Pernikahan",
      dayName: "Minggu",
      dateNumber: "20",
      monthYear: "Desember 2026",
      dateFormatted: "20 Desember 2026",
      time: "11.00 - 16.00 WIB",
      venue: "Gedung Kencana Ballroom",
      address: "Jl. Jend. Sudirman Kav. 45, Semanggi, Jakarta Selatan",
      mapsUrl: "https://maps.google.com/?q=Gedung+Kencana+Ballroom",
      calendarLink:
        "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Resepsi+Pernikahan+Resky+%26+Hana&dates=20261220T040000Z/20261220T090000Z&details=Resepsi+Pernikahan+Resky+%26+Hana&location=Gedung+Kencana+Ballroom",
    },
  },

  // Perjalanan Kisah Cinta (Love Story)
  story: [
    {
      year: "2021",
      title: "A Beginning We Never Expected",
      description:
        "Tahun 2021 menjadi awal dari cerita kami. Dipertemukan melalui pekerjaan, saat bersama-sama mengurus kehalalan perusahaan kami dulu, kami memulai semuanya sebagai dua orang yang menjalani tanggung jawab yang berbeda tetapi dengan satu tujuan. Tak pernah terbayangkan bahwa dari sebuah urusan pekerjaan, akan tumbuh cerita yang begitu berarti.",
    },
    {
      year: "2022",
      title: "A Date to Remember",
      description:
        "Seiring waktu, pertemuan dan percakapan sederhana membuat kami semakin mengenal satu sama lain. Hingga pada 12 November 2022, kami memutuskan untuk memulai perjalanan bersama, bukan lagi sekadar sebagai rekan, melainkan sebagai dua hati yang saling memilih.",
    },
    {
      year: "2026",
      title: "Our Forever Begins",
      description:
        "Hari demi hari kami lalui dengan cerita, tawa, doa, dan proses untuk saling memahami. Perjalanan ini mengajarkan kami bahwa cinta bukan hanya tentang menemukan seseorang, tetapi tentang memilih untuk tetap bersama dan bertumbuh dalam setiap keadaan.",
    },
    {
      year: "",
      title: "Next Journey Of Love",
      description:
        " Kini, dengan penuh rasa syukur, kami siap melangkah ke babak baru. Mengikat janji, menyatukan dua perjalanan, dan menjadikan pertemuan yang dahulu begitu sederhana sebagai awal dari selamanya.",
    },
  ],

  // Galeri Foto Prewedding (Mendukung Single Portrait & Duo Landscape Stack)
  gallery: [
    {
      type: "single",
      url: "/images/FotoPrewed_1.webp",
      caption: "Cinta Dalam Keheningan",
    },
    {
      type: "single",
      url: "/images/FotoPrewed_2.webp",
      caption: "Langkah Pertama",
    },
    {
      type: "single",
      url: "/images/FotoPrewed_4.webp",
      caption: "Menatap Masa Depan",
    },
    {
      type: "duo",
      photos: [
        {
          url: "/images/FotoPrewed_5.webp",
          caption: "Satu Detak Jantung",
        },
        {
          url: "/images/FotoPrewed_3.webp",
          caption: "Tawa dan Peluk",
        },
      ],
    },
    {
      type: "single",
      url: "/images/FotoPrewed_6.webp",
      caption: "Menuju Pelaminan",
    },
  ],

  // Rekening Bank & Kirim Kado Fisik
  gift: {
    shippingAddress: {
      recipient: "Hana Tulip / Resky Oakwood",
      phone: "+62 812-3456-7890",
      address:
        "Cluster Asri Indah Blok B3 No. 12, Jl. Kenanga Raya, Bintaro Sektor 9, Tangerang Selatan 15229",
      notes: "Mohon konfirmasi via WhatsApp sebelum pengiriman kurir.",
    },
    directAccounts: [
      {
        bankName: "BCA",
        accountNumber: "8410293812",
        accountHolder: "Resky Oakwood",
        logo: "🏦",
      },
      {
        bankName: "Mandiri",
        accountNumber: "1370019283019",
        accountHolder: "Hana Tulip",
        logo: "🏛️",
      },
    ],
  },
};
