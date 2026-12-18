// Catalog, company profile & storefront configuration for Rakit Dapur
// Loaded via classic <script defer> so the storefront works offline (file://) and over HTTP.

window.RAKIT_DAPUR_DATA = {
  brand: {
    name: "Rakit Dapur",
    tagline: "Rakit Dapur Impianmu, Dari Nol Sampai Matang.",
    heroImage: "0ae675553eb06c346e14f642e90800a1.jpg",
    freeShippingThreshold: 250000,
    bundleDiscountRate: 0.15,
    whatsappNumber: "6281234567890",
    email: "halo@rakitdapur.id",
    phoneDisplay: "+62 812-3456-7890",
    address: "Jl. Kemang Raya No. 48B, Jakarta Selatan 12730 (Gudang Distribusi Jakarta & Surabaya)",
    hours: "Senin – Sabtu, 08.30 – 20.00 WIB",
    socials: [
      { name: "Instagram", handle: "@rakitdapur.id", url: "https://instagram.com/rakitdapur.id", icon: "instagram" },
      { name: "TikTok", handle: "@rakitdapur", url: "https://tiktok.com/@rakitdapur", icon: "tiktok" },
      { name: "YouTube", handle: "Rakit Dapur Studio", url: "https://youtube.com/@rakitdapur", icon: "youtube" },
      { name: "WhatsApp", handle: "CS Rakit Dapur", url: "https://wa.me/6281234567890", icon: "whatsapp" }
    ]
  },
  authorAccount: {
    name: "Dwik (Author)",
    email: "author@rakitdapur.id",
    username: "author",
    pin: "rakitdapur2026"
  },
  company: {
    aboutTitle: "Membantu Setiap Rumah Merakit Dapur yang Nyaman, Awet, dan Estetik",
    aboutLead:
      "Rakit Dapur berdiri sejak 2023 di Jakarta sebagai studio kurasi peralatan masak modern yang memadukan ketahanan fungsi dapur Nusantara dengan kehangatan desain estetik.",
    aboutBody: [
      "Kami percaya dapur yang rapi dan nyaman tidak harus mahal. Setiap produk di Rakit Dapur melewati kurasi ketebalan material, uji coba pemanasan kompor gas maupun induksi, serta standar keamanan food-grade bebas PFOA.",
      "Selain panci dan wajan unggulan, kami juga menyediakan aksesori pelindung dan spare-part (seperti pelindung panci, heat diffuser induksi, dan sarung silikon) agar perlengkapan dapur pelanggan tetap awet bertahun-tahun tanpa cepat diganti."
    ],
    vision:
      "Menjadi destinasi perlengkapan dapur pilihan nomor satu di Indonesia yang menghadirkan produk fungsional, aman, estetik, dan mudah dirawat bagi setiap keluarga maupun generasi muda.",
    missions: [
      "Menghadirkan peralatan masak dan alat saji food-grade berkualitas tinggi dengan harga langsung dari studio kurasi.",
      "Menyediakan ekosistem aksesori & spare-part pelengkap agar umur pakai peralatan masak pelanggan lebih panjang dan berkelanjutan.",
      "Memberikan pengalaman belanja yang transparan, aman (garansi tukar baru 7 hari), responsif lewat Live Chat & WhatsApp, serta pengiriman cepat ke seluruh Indonesia."
    ]
  },
  promoCodes: {
    RAKITBARU: {
      type: "percent",
      value: 0.1,
      label: "Diskon Member Baru 10%"
    },
    HEMAT25: {
      type: "fixed",
      value: 25000,
      minSubtotal: 200000,
      label: "Potongan Rp25.000 (min. belanja Rp200rb)"
    },
    DAPURESTETIK: {
      type: "percent",
      value: 0.12,
      label: "Promo Koleksi Estetik 12%"
    }
  },
  categories: [
    {
      id: "all",
      name: "Semua Produk",
      shortName: "Semua",
      description: "Seluruh 15 koleksi peralatan masak, alat persiapan, dan aksesori dapur pilihan."
    },
    {
      id: "cookware",
      name: "Panci & Wajan Favorit",
      shortName: "Panci & Wajan",
      description: "Wok, milk pan, panci sup granite, ketel siul, dan wajan sarapan antilengket favorit dapur Indonesia."
    },
    {
      id: "prep",
      name: "Alat Persiapan & Estetik",
      shortName: "Alat Persiapan",
      description: "Sentuhan kayu jati & bambu alami yang mempercantik meja makan dan menjaga permukaan panci."
    },
    {
      id: "accessories",
      name: "Aksesori & Spare-Part",
      shortName: "Aksesori & Spare-Part",
      description: "Pelindung panci, heat diffuser induksi, saringan minyak, jepitan silikon, dan pelindung panas harian."
    }
  ],
  products: [
    // --- KATEGORI 1: COOKWARE (5 PRODUK) ---
    {
      id: "deep-wok-30",
      sku: "RD-CW-001",
      name: "Deep Wok 30 cm Gagang Kayu",
      category: "cookware",
      categoryLabel: "Panci & Wajan",
      price: 269000,
      originalPrice: 349000,
      rating: 4.9,
      reviewCount: 418,
      soldCount: 1240,
      stock: 19,
      badge: "Terlaris",
      shortDesc: "Wajan cekung 30 cm antilengket dengan gagang kayu ergonomis anti-panas untuk tumisan dan gorengan harian.",
      description:
        "Dirancang khusus untuk kebutuhan masak harian keluarga Indonesia. Bentuk cekung dalam (deep wok) mencegah minyak atau bumbu tumpah saat menumis cepat, sementara lapisan antilengket food-grade membuat masakan matang merata dengan sedikit minyak.",
      specs: {
        Material: "Aluminium Alloy Tebal + Lapisan Marble Antilengket",
        Diameter: "30 cm (Kedalaman 9,5 cm)",
        Gagang: "Kayu Solid Ergonomis Tahan Panas",
        Kompor: "Gas, Listrik, Keramik (Gunakan Heat Diffuser untuk Induksi)"
      },
      variants: [
        { name: "Hitam Matte 30 cm", color: "#22211F", imageIndex: 0 },
        { name: "Hitam Matte + Tutup", color: "#4A4640", imageIndex: 1 }
      ],
      images: [
        "Panci & Wajan Favorit Pasar Lokal/deep wook/Deep Wok 30 cm 1.jpg",
        "Panci & Wajan Favorit Pasar Lokal/deep wook/Deep Wok 30 cm 2.jpg"
      ]
    },
    {
      id: "ketel-stainless-kayu",
      sku: "RD-CW-002",
      name: "Ketel Siul Stainless Gagang Kayu",
      category: "cookware",
      categoryLabel: "Panci & Wajan",
      price: 229000,
      originalPrice: 289000,
      rating: 4.9,
      reviewCount: 312,
      soldCount: 890,
      stock: 24,
      badge: "Pilihan Editor",
      shortDesc: "Teko pemanas air berkapasitas besar 2,5 L dengan aksen kayu natural & peluit otomatis saat mendidih.",
      description:
        "Memadukan bodi stainless steel berlapis ivory matte yang elegan dengan gagang dan kenop bermotif kayu hangat. Dilengkapi mekanisme siul otomatis ketika air mendidih serta alas tebal yang cepat menghantarkan panas.",
      specs: {
        Material: "Food-Grade Stainless Steel 304",
        Kapasitas: "2.5 Liter",
        Fitur: "Peluit Otomatis & Tutup Anti-Tumpah",
        Kompor: "Kompor Gas, Induksi, Listrik & Halogen"
      },
      variants: [
        { name: "Ivory Cream / Kayu", color: "#EAE3D2", imageIndex: 0 },
        { name: "Sudut Detail Gagang", color: "#C9A87C", imageIndex: 1 },
        { name: "Tampak Samping", color: "#D7CFC0", imageIndex: 2 }
      ],
      images: [
        "Panci & Wajan Favorit Pasar Lokal/Ketel Stainless Gagang Kayu/Ketel Stainless Gagang Kayu 1.jpg",
        "Panci & Wajan Favorit Pasar Lokal/Ketel Stainless Gagang Kayu/Ketel Stainless Gagang Kayu 2.jpg",
        "Panci & Wajan Favorit Pasar Lokal/Ketel Stainless Gagang Kayu/Ketel Stainless Gagang Kayu 3.jpg",
        "Panci & Wajan Favorit Pasar Lokal/Ketel Stainless Gagang Kayu/Ketel Stainless Gagang Kayu 4.jpg",
        "Panci & Wajan Favorit Pasar Lokal/Ketel Stainless Gagang Kayu/Ketel Stainless Gagang Kayu 5.jpg"
      ]
    },
    {
      id: "milk-pan-16",
      sku: "RD-CW-003",
      name: "Milk Pan & Panci Mie 16 cm",
      category: "cookware",
      categoryLabel: "Panci & Wajan",
      price: 149000,
      originalPrice: 195000,
      rating: 4.8,
      reviewCount: 526,
      soldCount: 1680,
      stock: 34,
      badge: "Favorit Anak Kost",
      shortDesc: "Panci serbaguna 16 cm lengkap dengan tutup kaca tempered untuk rebus mie, susu, MPASI, dan saus.",
      description:
        "Ukuran ringkas 16 cm yang pas untuk porsi 1–2 orang, membuat mie instan, menghangatkan susu, atau menyiapkan MPASI si kecil. Tutup kaca bening memudahkan memantau masakan tanpa membuka uap panas.",
      specs: {
        Material: "Die-Cast Aluminium Antilengket + Tutup Kaca Tempered",
        Diameter: "16 cm",
        Gagang: "Kayu Walnut dengan Kait Gantung Kuningan",
        Kompor: "Gas, Listrik, Keramik"
      },
      variants: [
        { name: "Hitam + Tutup Kaca", color: "#262523", imageIndex: 0 },
        { name: "Putih Granite 16 cm", color: "#EAE5DC", imageIndex: 1 }
      ],
      images: [
        "Panci & Wajan Favorit Pasar Lokal/Milk Pan  Panci Mie 16 cm/Panci Mie 16 cm 1.jpg",
        "Panci & Wajan Favorit Pasar Lokal/Milk Pan  Panci Mie 16 cm/Panci Mie 16 cm 2.jpg"
      ]
    },
    {
      id: "panci-sup-granite-18",
      sku: "RD-CW-004",
      name: "Panci Sup Granite Cream 18 cm",
      category: "cookware",
      categoryLabel: "Panci & Wajan",
      price: 189000,
      originalPrice: 245000,
      rating: 4.9,
      reviewCount: 214,
      soldCount: 740,
      stock: 16,
      badge: "Baru",
      shortDesc: "Panci kuah & sup berlapiskan batu granite cream dengan bodi bulat dalam serta tutup kaca gagang kayu.",
      description:
        "Didesain dengan lekuk bodi bulat mendalam untuk memasak soto, sayur sop, kaldu, atau semur porsi keluarga kecil. Lapisan granite keramik cream bebas PFOA mudah dibersihkan dan tahan goresan ringan.",
      specs: {
        Material: "Ceramic Granite Coating + Tutup Kaca Tempered",
        Diameter: "18 cm (Kapasitas 2.2 L)",
        Gagang: "Ergonomis Motif Kayu Anti-Panas",
        Kompor: "Gas, Induksi, Listrik & Keramik"
      },
      variants: [
        { name: "Cream Speckled 18 cm", color: "#EAE3D5", imageIndex: 0 },
        { name: "Ivory Milk Edition", color: "#F3EFE8", imageIndex: 1 }
      ],
      images: [
        "Panci & Wajan Favorit Pasar Lokal/Milk Pan  Panci Mie 16 cm/e2c0244830744fca5a7282c08c2621a5.jpg",
        "Panci & Wajan Favorit Pasar Lokal/Milk Pan  Panci Mie 16 cm/Panci Mie 16 cm 2.jpg"
      ]
    },
    {
      id: "wajan-telur-4-lubang",
      sku: "RD-CW-005",
      name: "Wajan Telur & Sarapan 4 Lubang",
      category: "cookware",
      categoryLabel: "Panci & Wajan",
      price: 119000,
      originalPrice: 159000,
      rating: 4.8,
      reviewCount: 641,
      soldCount: 2150,
      stock: 42,
      badge: "Terlaris",
      shortDesc: "Masak 4 menu sarapan sekaligus dalam sekali goreng—telur mata sapi, burger patty, hingga pancake rapi.",
      description:
        "Hemat waktu pagi hari dengan 4 kompartemen presisi berlapis batu maifan antilengket. Bebas PFOA, super mudah dibersihkan cukup sekali usap tisu dapur, dan tersedia dalam pilihan warna hitam granite maupun putih cream estetik.",
      specs: {
        Material: "Lapisan Maifan Stone Antilengket (Bebas PFOA)",
        Ukuran: "19 x 19 cm (4 Sekat)",
        Gagang: "Bakelite Motif Kayu Anti-Panas",
        Kompor: "Gas, Listrik & Induksi"
      },
      variants: [
        { name: "Granite Hitam (4 Bulat)", color: "#3A3A3A", imageIndex: 0 },
        { name: "Cream Putih (Grill + 2 Bulat)", color: "#F1ECE1", imageIndex: 2 }
      ],
      images: [
        "Panci & Wajan Favorit Pasar Lokal/Wajan Telur  Breakfast Pan 4 Lubang/Wajan Telur 4 Lubang hitam 1.jpg",
        "Panci & Wajan Favorit Pasar Lokal/Wajan Telur  Breakfast Pan 4 Lubang/Wajan Telur 4 Lubang 2.jpg",
        "Panci & Wajan Favorit Pasar Lokal/Wajan Telur  Breakfast Pan 4 Lubang/Wajan Telur 4 Lubang putih 3.jpg",
        "Panci & Wajan Favorit Pasar Lokal/Wajan Telur  Breakfast Pan 4 Lubang/Wajan Telur 4 Lubang 4.jpg"
      ]
    },

    // --- KATEGORI 2: PREP & ESTETIK (5 PRODUK) ---
    {
      id: "centong-sendok-kayu",
      sku: "RD-PR-001",
      name: "Centong Nasi & Sendok Sup Kayu",
      category: "prep",
      categoryLabel: "Alat Persiapan",
      price: 59000,
      originalPrice: 79000,
      rating: 4.9,
      reviewCount: 284,
      soldCount: 950,
      stock: 50,
      badge: "Ramah Panci",
      shortDesc: "Sendok sup dan centong nasi kayu halus food-grade yang aman menjaga lapisan antilengket tetap awet.",
      description:
        "Dipoles halus tanpa pernis kimia berbahaya sehingga aman kontak dengan kuah panas dan tidak menggores teflon maupun wok kesayanganmu. Serat kayu alami menghadirkan kehangatan estetik saat memasak maupun menyajikan.",
      specs: {
        Material: "Kayu Beech / Nanmu Alami Food-Grade",
        Finishing: "Natural Beeswax Polish",
        Isi: "Pilihan Sendok Sup / Set Centong & Sup",
        Perawatan: "Cuci manual & keringkan dengan lap bersih"
      },
      variants: [
        { name: "Sendok Sup Kayu", color: "#B88456", imageIndex: 0 },
        { name: "Set Centong & Sup", color: "#9C6B43", imageIndex: 1 },
        { name: "Sendok Saji Panjang", color: "#C99A6B", imageIndex: 2 }
      ],
      images: [
        "Alat Persiapan & Aksesori Estetik/Centong Nasi & Sendok Sup Kayu/Sendok Sup Kayu 1.jpg",
        "Alat Persiapan & Aksesori Estetik/Centong Nasi & Sendok Sup Kayu/Centong Nasi & Sendok Sup Kayu 2.jpg",
        "Alat Persiapan & Aksesori Estetik/Centong Nasi & Sendok Sup Kayu/Centong Nasi & Sendok Sup Kayu 3.jpg",
        "Alat Persiapan & Aksesori Estetik/Centong Nasi & Sendok Sup Kayu/Centong Nasi & Sendok Sup Kayu 4.jpg"
      ]
    },
    {
      id: "set-alat-makan-travel",
      sku: "RD-PR-002",
      name: "Set Alat Makan Kayu & Bambu Travel",
      category: "prep",
      categoryLabel: "Alat Persiapan",
      price: 49000,
      originalPrice: 69000,
      rating: 4.8,
      reviewCount: 197,
      soldCount: 730,
      stock: 38,
      badge: "Estetik",
      shortDesc: "Set sendok, garpu, dan kotak penyimpanan kayu estetik untuk bekal kantor, piknik, maupun hampers.",
      description:
        "Ringan, higienis, dan bebas plastik sekali pakai. Setiap potongan dibentuk presisi dengan tepi membulat yang nyaman di bibir, lengkap dengan kotak penyimpan praktis untuk dibawa ke mana saja.",
      specs: {
        Material: "Kayu Jati & Bambu Pilihan",
        IsiSet: "Sendok, Garpu, Sumpit & Kotak/Wadah Travel",
        Berat: "145 gram (Ringan dibawa)",
        Keunggulan: "Reusable & Bebas BPA"
      },
      variants: [
        { name: "Kayu Gelap (Walnut Tone)", color: "#6E472B", imageIndex: 0 },
        { name: "Bambu Natural", color: "#D4B483", imageIndex: 1 },
        { name: "Set Lengkap + Kotak", color: "#8C5E3C", imageIndex: 2 }
      ],
      images: [
        "Alat Persiapan & Aksesori Estetik/Set Alat Makan KayuBambu Travel (dengan Kotak)/gambar vertikal Set Alat Makan Kayu aestetik 1.jpg",
        "Alat Persiapan & Aksesori Estetik/Set Alat Makan KayuBambu Travel (dengan Kotak)/gambar vertikal Set Alat Makan Kayu aestetik 2.jpg",
        "Alat Persiapan & Aksesori Estetik/Set Alat Makan KayuBambu Travel (dengan Kotak)/gambar vertikal Set Alat Makan Kayu aestetik 3.jpg",
        "Alat Persiapan & Aksesori Estetik/Set Alat Makan KayuBambu Travel (dengan Kotak)/gambar vertikal Set Alat Makan Kayu aestetik 4.jpg",
        "Alat Persiapan & Aksesori Estetik/Set Alat Makan KayuBambu Travel (dengan Kotak)/gambar vertikal Set Alat Makan Kayu aestetik 5.jpg"
      ]
    },
    {
      id: "tatakan-panci-jati",
      sku: "RD-PR-003",
      name: "Tatakan Panci Kayu Jati Solid (Trivet)",
      category: "prep",
      categoryLabel: "Alat Persiapan",
      price: 69000,
      originalPrice: 95000,
      rating: 5.0,
      reviewCount: 239,
      soldCount: 810,
      stock: 29,
      badge: "Kayu Jati Asli",
      shortDesc: "Alas panci tebal berbahan kayu jati solid untuk melindungi meja makan dari panas sekaligus mempercantik sajian.",
      description:
        "Terbuat dari potongan kayu jati tua dengan ketebalan 2 cm yang kokoh menahan panas panci atau wajan langsung dari kompor. Bisa sekaligus difungsikan sebagai papan saji keju, roti, atau foto makanan estetik.",
      specs: {
        Material: "100% Kayu Jati Solid Perhutani",
        Diameter: "20 cm (Tebal 2 cm)",
        Ketahanan: "Tahan panas hingga 220°C",
        Finishing: "Food-Grade Mineral Oil"
      },
      variants: [
        { name: "Bulat Klasik 20 cm", color: "#B88454", imageIndex: 0 },
        { name: "Natural Grain", color: "#9E6D43", imageIndex: 1 },
        { name: "Model Silang / Kotak", color: "#7B5230", imageIndex: 3 }
      ],
      images: [
        "Alat Persiapan & Aksesori Estetik/Tatakan Panci Kayu Jati (Trivet)/74641e02ce46db65024983857656d685.jpg",
        "Alat Persiapan & Aksesori Estetik/Tatakan Panci Kayu Jati (Trivet)/Tatakan Panci Kayu Jati (Trivet) 2.jpg",
        "Alat Persiapan & Aksesori Estetik/Tatakan Panci Kayu Jati (Trivet)/Tatakan Panci Kayu Jati (Trivet) 3.jpg",
        "Alat Persiapan & Aksesori Estetik/Tatakan Panci Kayu Jati (Trivet)/Tatakan Panci Kayu Jati (Trivet) 4.jpg",
        "Alat Persiapan & Aksesori Estetik/Tatakan Panci Kayu Jati (Trivet)/Tatakan Panci Kayu Jati (Trivet) 5.jpg",
        "Alat Persiapan & Aksesori Estetik/Tatakan Panci Kayu Jati (Trivet)/Tatakan Panci Kayu Jati (Trivet) 6.jpg"
      ]
    },
    {
      id: "spatula-kayu-tumis",
      sku: "RD-PR-004",
      name: "Spatula Sodet Kayu Jati Tumis",
      category: "prep",
      categoryLabel: "Alat Persiapan",
      price: 39000,
      originalPrice: 55000,
      rating: 4.9,
      reviewCount: 318,
      soldCount: 1120,
      stock: 46,
      badge: "Anti Gores",
      shortDesc: "Sodet tumis berujung tipis rata dari kayu jati pilihan yang lincah membalik masakan tanpa menggores wajan.",
      description:
        "Ujung sodet diraut tipis ergonomis agar mudah menyelip di bawah telur dadar, ikan goreng, maupun tumisan sayur di dalam Deep Wok. Dilengkapi lubang gantung di bagian pangkal gagang.",
      specs: {
        Material: "Kayu Jati / Akasia Solid Food-Grade",
        Panjang: "33 cm",
        Fitur: "Ujung Tipis Rata & Lubang Gantung",
        Kompatibilitas: "Aman untuk Teflon, Granite, Marble & Cast Iron"
      },
      variants: [
        { name: "Sodet Datar 33 cm", color: "#A47449", imageIndex: 0 },
        { name: "Set Sodet + Centong", color: "#875C36", imageIndex: 1 }
      ],
      images: [
        "Alat Persiapan & Aksesori Estetik/Centong Nasi & Sendok Sup Kayu/spatula 5.jpg",
        "Alat Persiapan & Aksesori Estetik/Centong Nasi & Sendok Sup Kayu/Centong Nasi & Sendok Sup Kayu 4.jpg"
      ]
    },
    {
      id: "talenan-kayu-jati",
      sku: "RD-PR-005",
      name: "Talenan Kayu Jati Premium (Tebal 2,5 cm)",
      category: "prep",
      categoryLabel: "Alat Persiapan",
      price: 115000,
      originalPrice: 149000,
      rating: 4.9,
      reviewCount: 164,
      soldCount: 540,
      stock: 21,
      badge: "Baru",
      shortDesc: "Talenan persegi panjang berbahan kayu jati solid yang kokoh, tidak mudah melengkung, dan menjaga ketajaman pisau.",
      description:
        "Permukaan kayu jati padat meminimalkan bekas sayatan pisau sehingga lebih higienis dan bebas serpihan plastik. Sudut membulat halus dengan lubang gantung memudahkan penyimpanan dan bisa dipakai sebagai papan saji.",
      specs: {
        Material: "100% Kayu Jati Solid Utuh (Tanpa Sambungan)",
        Ukuran: "35 x 22 x 2,5 cm",
        Finishing: "Food-Grade Beeswax & Mineral Oil",
        Keunggulan: "Menjaga Mata Pisau Tetap Tajam"
      },
      variants: [
        { name: "Natural Teak 35x22 cm", color: "#A66E3E", imageIndex: 0 }
      ],
      images: [
        "Alat Persiapan & Aksesori Estetik/Talenan Kayu Jati Premium/Talenan Kayu Jati 1.jpg",
        "Alat Persiapan & Aksesori Estetik/Tatakan Panci Kayu Jati (Trivet)/Tatakan Panci Kayu Jati (Trivet) 2.jpg"
      ]
    },

    // --- KATEGORI 3: AKSESORI & SPARE-PART (5 PRODUK) ---
    {
      id: "alas-pelindung-panci",
      sku: "RD-AK-001",
      name: "Alas Pelindung Panci (Set 3 Pcs)",
      category: "accessories",
      categoryLabel: "Aksesori & Spare-Part",
      price: 35000,
      originalPrice: 49000,
      rating: 4.9,
      reviewCount: 410,
      soldCount: 1920,
      stock: 65,
      badge: "Wajib Punya",
      shortDesc: "Pelindung felt tebal anti-gores saat menumpuk wajan dan panci di lemari agar lapisan antilengket tetap mulus.",
      description:
        "Jangan biarkan wajan antilengketmu tergores akibat ditumpuk! Satu set berisi 3 ukuran berbeda berbahan felt lembut dan tebal yang menyerap kelembapan sekaligus menjaga permukaan panci tetap kinclong.",
      specs: {
        Material: "Premium Polyester Felt Tebal (Anti-Slip)",
        Isi: "3 Pcs (Small 26 cm, Medium 35 cm, Large 38 cm)",
        Fungsi: "Mencegah goresan saat panci/piring ditumpuk",
        Perawatan: "Bisa dicuci & digunakan berulang"
      },
      variants: [
        { name: "Warna Mix Ceria", color: "#E06D3B", imageIndex: 0 },
        { name: "Coklat Hangat", color: "#8B5E3C", imageIndex: 1 },
        { name: "Hitam Minimalis", color: "#2A2A2A", imageIndex: 2 },
        { name: "Merah Terracotta", color: "#C0392B", imageIndex: 3 },
        { name: "Motif Rajut Cream", color: "#D9CBB8", imageIndex: 4 }
      ],
      images: [
        "Aksesori & Spare-Part Pemicu Repeat Order/Alas Pelindung Panci (Pan Protector, Set 3 pcs)/Alas Pelindung Panci berwarna.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Alas Pelindung Panci (Pan Protector, Set 3 pcs)/Alas Pelindung Panci coklat.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Alas Pelindung Panci (Pan Protector, Set 3 pcs)/Alas Pelindung Panci hitam.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Alas Pelindung Panci (Pan Protector, Set 3 pcs)/Alas Pelindung Panci merah.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Alas Pelindung Panci (Pan Protector, Set 3 pcs)/Alas Pelindung Panci rajut.jpg"
      ]
    },
    {
      id: "pelat-adapter-induksi",
      sku: "RD-AK-002",
      name: "Pelat Adapter Kompor Induksi (Heat Diffuser)",
      category: "accessories",
      categoryLabel: "Aksesori & Spare-Part",
      price: 129000,
      originalPrice: 169000,
      rating: 4.8,
      reviewCount: 175,
      soldCount: 620,
      stock: 22,
      badge: "Solusi Induksi",
      shortDesc: "Ubah panci aluminium, keramik, atau moka pot biasa agar bisa dipakai di kompor induksi dan meratakan panas.",
      description:
        "Punya panci favorit yang belum support kompor induksi? Pelat konduktor 3 lapis (stainless-aluminium-stainless) ini menyalurkan panas merata ke seluruh dasar panci serta dilengkapi gagang lepas-pasang yang aman.",
      specs: {
        Material: "3-Ply Stainless Steel + Aluminium Core",
        Diameter: "24 cm",
        Kelengkapan: "1 Pelat Diffuser + 1 Gagang Lepas-Pasang",
        Kompatibilitas: "Kompor Induksi, Gas (meratakan api), Listrik"
      },
      variants: [
        { name: "24 cm + Gagang", color: "#B8BCC0", imageIndex: 0 },
        { name: "Tampak Penggunaan", color: "#7E848A", imageIndex: 1 }
      ],
      images: [
        "Aksesori & Spare-Part Pemicu Repeat Order/Pelat Adapter Kompor Induksi (Heat Diffuser)/Pelat Adapter Kompor Induksi (Heat Diffuser) 1.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Pelat Adapter Kompor Induksi (Heat Diffuser)/Pelat Adapter Kompor Induksi (Heat Diffuser) 2.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Pelat Adapter Kompor Induksi (Heat Diffuser)/Pelat Adapter Kompor Induksi (Heat Diffuser) 3.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Pelat Adapter Kompor Induksi (Heat Diffuser)/Pelat Adapter Kompor Induksi (Heat Diffuser) 4.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Pelat Adapter Kompor Induksi (Heat Diffuser)/Pelat Adapter Kompor Induksi (Heat Diffuser) 5.jpg"
      ]
    },
    {
      id: "saringan-anti-cipratan",
      sku: "RD-AK-003",
      name: "Saringan Anti Cipratan Minyak (Splatter Screen)",
      category: "accessories",
      categoryLabel: "Aksesori & Spare-Part",
      price: 75000,
      originalPrice: 99000,
      rating: 4.9,
      reviewCount: 298,
      soldCount: 1110,
      stock: 41,
      badge: "Dapur Bersih",
      shortDesc: "Jaring halus stainless steel penahan letupan minyak goreng tanpa memerangkap uap air—gorengan tetap garing.",
      description:
        "Goreng ikan, ayam, atau tumis sambal kini bebas cipratan minyak ke tangan dan kompor. Jaring mikro stainless steel menjaga uap air tetap keluar sehingga makanan tetap renyah dan kompor tetap bersih.",
      specs: {
        Material: "Fine Mesh Stainless Steel 304",
        Ukuran: "Set / Pilihan 25 cm, 29 cm, 33 cm",
        Fitur: "Kaki Penyangga Lipat & Gagang Anti-Panas",
        Multifungsi: "Bisa juga dipakai sebagai tirisan kukusan / saringan"
      },
      variants: [
        { name: "Set 3 Ukuran (25/29/33cm)", color: "#A2A7AB", imageIndex: 0 },
        { name: "Single 29 cm", color: "#767B80", imageIndex: 1 }
      ],
      images: [
        "Aksesori & Spare-Part Pemicu Repeat Order/Saringan Anti Cipratan Minyak (Splatter Screen)/Saringan Anti Cipratan Minyak 1.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Saringan Anti Cipratan Minyak (Splatter Screen)/Saringan Anti Cipratan Minyak 2.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Saringan Anti Cipratan Minyak (Splatter Screen)/Saringan Anti Cipratan Minyak 3.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Saringan Anti Cipratan Minyak (Splatter Screen)/Saringan Anti Cipratan Minyak 4.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Saringan Anti Cipratan Minyak (Splatter Screen)/Saringan Anti Cipratan Minyak 5.jpg"
      ]
    },
    {
      id: "sarung-gagang-silikon",
      sku: "RD-AK-004",
      name: "Sarung Pelindung Panas Silikon Dapur",
      category: "accessories",
      categoryLabel: "Aksesori & Spare-Part",
      price: 45000,
      originalPrice: 65000,
      rating: 4.8,
      reviewCount: 356,
      soldCount: 1470,
      stock: 58,
      badge: "Anti Panas",
      shortDesc: "Pelindung tangan & gagang panci berbahan silikon tekstur anti-slip tahan panas hingga 230°C.",
      description:
        "Lindungi telapak tangan saat mengangkat wajan besi cor, loyang oven, maupun gagang panci stainless panas. Permukaan silikon berpola waffle memberi cengkeraman kuat dan sangat mudah dibilas setelah memasak.",
      specs: {
        Material: "Food-Grade Silicone + Lapisan Katun Lembut",
        Ketahanan: "Tahan Panas hingga 230°C",
        Tekstur: "Anti-Slip Honeycomb Grip",
        Varian: "Sage Green, Hitam, Abu-abu, Cream & Putih"
      },
      variants: [
        { name: "Sage / Putih", color: "#8BA38F", imageIndex: 0 },
        { name: "Hitam Charcoal", color: "#262626", imageIndex: 1 },
        { name: "Abu-abu Stone", color: "#8E9296", imageIndex: 2 },
        { name: "Cream Hangat", color: "#E6DAC8", imageIndex: 3 },
        { name: "Putih Bersih", color: "#F5F5F2", imageIndex: 4 }
      ],
      images: [
        "Aksesori & Spare-Part Pemicu Repeat Order/Sarung Gagang Silikon Tahan Panas/Sarung Gagang Silikon Tahan Panas 1.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Sarung Gagang Silikon Tahan Panas/Sarung Gagang Silikon Tahan Panas hitam 2.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Sarung Gagang Silikon Tahan Panas/Sarung Gagang Silikon Tahan Panas abu-abu 3.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Sarung Gagang Silikon Tahan Panas/Sarung Gagang Silikon Tahan Panas cream 4.jpg",
        "Aksesori & Spare-Part Pemicu Repeat Order/Sarung Gagang Silikon Tahan Panas/Sarung Gagang Silikon Tahan Panas putih  5.jpg"
      ]
    },
    {
      id: "jepitan-kuas-silikon",
      sku: "RD-AK-005",
      name: "Jepitan Masak & Kuas Silikon Tahan Panas",
      category: "accessories",
      categoryLabel: "Aksesori & Spare-Part",
      price: 55000,
      originalPrice: 75000,
      rating: 4.9,
      reviewCount: 142,
      soldCount: 490,
      stock: 33,
      badge: "Baru",
      shortDesc: "Set penjepit makanan ujung silikon anti-gores dan kuas oles mentega/saus tahan panas hingga 230°C.",
      description:
        "Kombinasi wajib untuk memanggang, menggoreng, dan menyajikan makanan tanpa khawatir merusak lapisan antilengket. Dilengkapi mekanisme kunci tarik (pull-lock) pada gagang stainless serta kuas silikon higienis yang tidak rontok.",
      specs: {
        Material: "Food-Grade Silicone + Brushed Stainless Steel",
        Ketahanan: "Tahan Panas hingga 230°C",
        Kelengkapan: "1 Jepitan Masak 27 cm + 1 Kuas Oles Silikon",
        Warna: "Sage Green & Cream"
      },
      variants: [
        { name: "Set Sage & Cream", color: "#8BA38F", imageIndex: 0 }
      ],
      images: [
        "Aksesori & Spare-Part Pemicu Repeat Order/Jepitan & Kuas Silikon Tahan Panas/Jepitan Silikon 1.jpg"
      ]
    }
  ],
  testimonials: [
    {
      name: "Nadia Pratama",
      city: "Jakarta Selatan",
      item: "Ketel Siul Stainless + Tatakan Jati",
      rating: 5,
      quote: "Warnanya beneran ivory kalem persis seperti foto! Dapur minimalis saya langsung kelihatan rapi dan hangat. Pengemasan bubble wrap tebal banget."
    },
    {
      name: "Raka Mahendra",
      city: "Bandung",
      item: "Paket Rakit Dapur (Deep Wok + Centong + Alas)",
      rating: 5,
      quote: "Fitur Paket Rakit Dapur membantu banget pas baru pindah kontrakan. Ambil Deep Wok 30 cm plus alas pelindung panci langsung dapat diskon 15%."
    },
    {
      name: "Siti Rahmawati",
      city: "Surabaya",
      item: "Wajan Telur 4 Lubang & Saringan Minyak",
      rating: 5,
      quote: "Sarapan anak-anak sekarang super cepat, sekali nyala api langsung jadi 4 telur & sosis. Saringan cipratannya juga bikin dinding kompor tetap bersih!"
    }
  ],
  faqs: [
    {
      q: "Apakah produk panci & wajan Rakit Dapur bisa untuk kompor induksi?",
      a: "Ketel Siul Stainless, Panci Sup Granite 18 cm, dan Wajan Telur 4 Lubang kompatibel langsung dengan kompor induksi. Untuk Deep Wok 30 cm dan Milk Pan 16 cm, Anda bisa memadukannya dengan Pelat Adapter Kompor Induksi (Heat Diffuser) dari katalog kami."
    },
    {
      q: "Bagaimana cara kerja diskon Paket Rakit Dapur 15%?",
      a: "Di halaman 'Paket Hemat', pilih masing-masing 1 produk dari Panci & Wajan, Alat Persiapan, dan Aksesori. Sistem otomatis menghitung diskon bundel 15% dan memasukkannya ke keranjang dalam satu klik."
    },
    {
      q: "Apakah ada gratis ongkir dan garansi pengiriman?",
      a: "Ya! Gratis ongkir berlaku otomatis untuk total belanja minimal Rp250.000 ke seluruh Pulau Jawa & subsidi ongkir luar Jawa. Semua paket dilapisi bubble wrap tebal dengan garansi ganti baru jika penyok/pecah saat diterima (sertakan video unboxing)."
    },
    {
      q: "Bagaimana alur pembayaran dan konfirmasi pesanannya?",
      a: "Setelah isi data pengiriman dan memilih kurir, Anda memilih metode bayar (QRIS Instan, Virtual Account BCA/Mandiri, atau COD). Sistem langsung menampilkan instruksi/kode bayar beserta nomor pesanan yang dapat dilacak di menu Pesanan Saya maupun dikonfirmasi ke WhatsApp."
    }
  ]
};
