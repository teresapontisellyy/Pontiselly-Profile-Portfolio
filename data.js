// =====================================================
//  EDIT DATA KAMU DI SINI SAJA
//  Semua isi website diambil dari file ini.
//  Kosongkan ("") atau hapus bagian yang tidak dipakai.
// =====================================================

const CV = {
  nama: "Pontiselly",
  peran: "Statistics Graduate · Risk Management & Data Analysis",
  lokasi: "Indonesia",
  ringkasan:
    "BRILiaN Future Leader (Risk Management) at Bank Rakyat Indonesia. I turn data into clear reports, dashboards, and decisions.",

  // Foto profil: taruh file di folder assets/, lalu tulis path-nya, misalnya "assets/foto.jpg".
  // Kosongkan "" kalau tidak pakai foto (akan tampil inisial nama).
  foto: "assets/foto.jpg",

  // CV PDF untuk tombol "Download CV"
  cvPdf: "assets/CV-Pontiselly.pdf",

  kontak: {
    email: "teresapontisellyy@gmail.com",
    github: "",
    linkedin: "https://www.linkedin.com/in/teresa-pontiselly",
    whatsapp: "", // isi "6281259224336" kalau mau nomor WhatsApp tampil di website
  },

  tentang: [
    "I'm a Statistics graduate from Institut Teknologi Sepuluh Nopember (ITS) Surabaya, currently in the BRILiaN Future Leader Program (BFLP) Batch 14 for Risk Management at PT Bank Rakyat Indonesia (Persero) Tbk.",
    "Before that, I spent a year and a half in trade marketing at PT Akasha Wira International Tbk, planning loyalty programs, analysing sales data, and building production forecasts. I'm experienced in inputting, visualising, and analysing data with various statistical methods, using Excel, R, Python, SQL, Minitab, and SPSS.",
    "I'm a fast learner who adapts easily and enjoys communicating with new people, with a strong interest in risk management and trade marketing.",
  ],

  skill: [
    { kategori: "Software & tools", item: ["Excel", "Word", "PowerPoint", "Access", "Power BI", "Google Data Studio"] },
    { kategori: "Data & statistics", item: ["R", "Python", "SQL", "Minitab", "SPSS"] },
    { kategori: "Industry knowledge", item: ["Statistics", "Risk Management", "Data Analysis", "Data Visualization", "Trade Marketing (FMCG)"] },
    { kategori: "Soft skills", item: ["Public Relations", "Teamwork", "Communication"] },
  ],

  // kategori dipakai untuk tombol filter (All / Infographic / Dashboard / Analysis)
  project: [
    {
      kategori: "Infographic",
      judul: "Big Data Exploration in the 5.0 Era",
      deskripsi: "Infographic on the implications, dynamics, and protection strategies of big data in the 5.0 era. Team of 2; 2nd winner of the infographic competition at National Statistics Challenge (NSC) 2023, Universitas Brawijaya.",
      teknologi: ["Infographic", "Data Visualization"],
      demo: "https://drive.google.com/drive/folders/1cwhP8fFHrGUjQ3T0g00TkaQA90yFucyq?usp=sharing",
      kode: "",
      gambar: "assets/project/big-data.jpg",
    },
    {
      kategori: "Infographic",
      judul: "Tuberculosis: Killing the Modern Age",
      deskripsi: "Infographic raising awareness of the dangers of tuberculosis. Team of 3; finalist of the infographic competition at Satria Data 2023, Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi.",
      teknologi: ["Infographic", "Public Health"],
      demo: "https://drive.google.com/file/d/1xuuMEBOl1qxbuRU3AYHggdvjwjW6EjiZ/view?usp=drive_link",
      kode: "",
      gambar: "assets/project/tuberculosis.jpg",
    },
    {
      kategori: "Infographic",
      judul: "COVID-19 Vaccination Program in Indonesia",
      deskripsi: "Infographic on how Indonesia's vaccination program was distributed, its challenges, and suggestions for the parties involved.",
      teknologi: ["Infographic", "Public Health"],
      demo: "https://drive.google.com/file/d/15JT6MWkD8gMh4hWobNKhIMpDHRzrbchQ/view?usp=drive_link",
      kode: "",
      gambar: "assets/project/covid-vaccination.jpg",
    },
    {
      kategori: "Dashboard",
      judul: "Lab Specialization Dashboard",
      deskripsi: "Interactive dashboard showing the lab specialization of ITS Statistics students (class of 2020), both overall and per student.",
      teknologi: ["Microsoft Excel"],
      demo: "https://drive.google.com/drive/folders/1ag1nbMyqIBnq9A9CpP2njt4-PXPx18Y7?usp=drive_link",
      kode: "",
      gambar: "assets/project/lab-dashboard.jpg",
    },
    {
      kategori: "Dashboard",
      judul: "East Java Expenditure Dashboard",
      deskripsi: "Interactive dashboard on East Java province expenditure up to 2021, using data from Badan Pusat Statistik (BPS) East Java.",
      teknologi: ["R Shiny", "BPS Data"],
      demo: "https://drive.google.com/drive/folders/1_9KeAlROSJ7P4aJKjDzabU8LUyXVIKMf?usp=drive_link",
      kode: "",
      gambar: "assets/project/east-java-dashboard.jpg",
    },
    {
      kategori: "Dashboard",
      judul: "Sales Dashboard PT ABCDXXX",
      deskripsi: "Interactive sales summary dashboard, built as the final project of the Bank Muamalat Business Intelligence Analyst Virtual Internship Program.",
      teknologi: ["Microsoft Excel", "Business Intelligence"],
      demo: "https://drive.google.com/drive/folders/1-sEbAu2ld2jMJxJaJih_IW-IKcvovblR?usp=drive_link",
      kode: "",
      gambar: "assets/project/sales-dashboard.jpg",
    },
    {
      kategori: "Analysis",
      judul: "Sentiment Monitoring of Public Reviews",
      deskripsi: "Combines sentiment analysis using Convolutional LSTM (Co-LSTM) with a p-attribute control chart to monitor public ratings and reviews of passport services at the Surabaya immigration office.",
      teknologi: ["Python", "Minitab", "Excel", "Deep Learning"],
      demo: "https://drive.google.com/drive/folders/1bwGaoZGTPvfDH4Bn_2PO-4l9fCnOJp8u?usp=sharing",
      kode: "",
      gambar: "assets/project/sentiment-monitoring.jpg",
    },
    {
      kategori: "Analysis",
      judul: "HDI, Economic Growth & Unemployment in East Java",
      deskripsi: "Analysis of the effect of the Human Development Index and economic growth on the open unemployment rate in East Java Province, 2021.",
      teknologi: ["R", "Minitab", "Regression"],
      demo: "https://drive.google.com/drive/folders/10uZWfzGR1jQQ18IHrMPuFjIUWT5FSK9V?usp=drive_link",
      kode: "",
      gambar: "assets/project/hdi-unemployment.jpg",
    },
  ],

  pengalaman: [
    {
      posisi: "BRILiaN Future Leader Program (BFLP) Batch 14 – Risk Management",
      tempat: "PT Bank Rakyat Indonesia (Persero) Tbk",
      logo: "assets/logo/bri.png",
      jenis: "Management Trainee",
      periode: "Nov 2025 – present",
      poin: [
        "Completed intensive in-class training on banking business and risk management fundamentals.",
        "Conducted general banking OJT to understand banking operations and identify improvement opportunities.",
        "Applied risk analysis and mitigation frameworks to real-world banking scenarios during OJT.",
      ],
    },
    {
      posisi: "Channel & Category Development (Beauty Care Consumer)",
      tempat: "PT Akasha Wira International Tbk",
      logo: "assets/logo/akasha.png",
      jenis: "Channel & Category Development",
      periode: "May 2024 – Nov 2025",
      poin: [
        "Started as a Graduate Trainee in Trade Marketing and was promoted to Channel & Category Development.",
        "Planned, executed, monitored, and evaluated loyalty programs for the Makarizo business unit.",
        "Analysed Sales to Trade and Consumer Buying reports to plan trade programs for each region.",
        "Created production forecasts for the factory based on historical sales and trends.",
        "Analysed salesman productivity per distributor and ran salesman subsidy and incentive programs.",
        "Coordinated with the IT team to develop a sales application for field operations.",
        "Conducted market research on product availability, pricing, and competitor programs.",
      ],
    },
    {
      posisi: "Strategic Initiative Monitoring",
      tempat: "PT Pelabuhan Indonesia (Persero)",
      logo: "assets/logo/pelindo.png",
      jenis: "Internship",
      periode: "Jan – May 2024",
      poin: [
        "Built Excel-based reporting and dashboards for company work programs.",
        "Updated Post Integration Work Program Monitoring dashboards using Power BI and Google Data Studio.",
      ],
    },
    {
      posisi: "Data & Growth Analyst",
      tempat: "PT Doa Anak Digital (Bangbeli)",
      logo: "assets/logo/bangbeli.png",
      jenis: "Internship",
      periode: "Feb – Jun 2023",
      poin: [
        "Created weekly and monthly KPI reports in Microsoft Excel.",
        "Analysed data with Excel and Python to solve business problems.",
        "Collected data from the company database using SQL.",
      ],
    },
    {
      posisi: "Business Intelligence Analyst",
      tempat: "Bank Muamalat",
      logo: "assets/logo/muamalat.png",
      jenis: "Virtual Internship",
      periode: "Aug 2022",
      poin: [
        "Cleaned raw data and merged multiple datasets into a master table with MS Access and SQL.",
        "Built a sales dashboard in Excel using lookups, pivot tables, and slicers.",
      ],
    },
    {
      posisi: "Data Scientist",
      tempat: "ID/X Partners",
      logo: "assets/logo/idx.png",
      jenis: "Virtual Internship",
      periode: "Jul 2022",
      poin: [
        "Built an end-to-end Credit Risk Scoring solution using R and Python.",
        "Made an infographic presenting the credit risk scoring results.",
      ],
    },
  ],

  pendidikan: [
    {
      gelar: "Bachelor's Degree in Statistics",
      tempat: "Institut Teknologi Sepuluh Nopember (ITS) Surabaya",
      logo: "assets/logo/its.png",
      logoKotak: true, // kotak logo berbentuk persegi
      singkatan: "ITS",
      periode: "2020 – 2024",
      keterangan: "GPA 3.76 / 4.00",
    },
  ],

  penghargaan: [
    {
      judul: "2nd Winner, Infographic Competition – National Statistics Competition (NSC) 2023",
      tanggal: "Oct 2023",
      keterangan: "“Eksplorasi Big Data di Era 5.0: Implikasi, Dinamika, dan Strategi Proteksi”",
    },
    {
      judul: "Silver Medal, PKM-AI Team Category – Liga PKM ITS",
      tanggal: "Apr 2022",
      keterangan: "Classifying Indonesian provinces in need of assistance based on the SDGs using K-Means.",
    },
    {
      judul: "2nd Winner, HIMASTA-ITS Essay Competition",
      tanggal: "Oct 2021",
      keterangan: "Essay on using betel leaves as an organic material for air sterilisation to protect health workers from COVID-19.",
    },
  ],

  sertifikasi: [
    { judul: "Google Data Analytics", penerbit: "Grow with Google · Coursera", tanggal: "Jun 2023" },
    { judul: "Data Analyst Project: Business Decision Research", penerbit: "DQLab", tanggal: "Jan 2023" },
    { judul: "Data Science in Retail: Market Basket Analysis", penerbit: "DQLab", tanggal: "Jan 2023" },
    { judul: "Machine Learning with Python for Beginner", penerbit: "DQLab", tanggal: "Jan 2023" },
  ],
};
