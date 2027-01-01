export type Lang = "id" | "en" | "ar"

const id = {
  nav: { map: "Peta", bridge: "Jembatan", programs: "Program", projects: "Proyek", faq: "FAQ", menu: "Menu", theme: "Ganti tema", lang: "Bahasa" },
  donate: "Donasi sekarang",
  hero: {
    badge: "{n} proyek di {p} provinsi",
    title: ["Amanah Anda sampai", "ke", "pelosok Indonesia"],
    sub: "Bersama para donatur, kami membangun jembatan, listrik, sumur, dan klinik di desa yang paling sulit dijangkau.",
    cta2: "Lihat jembatannya",
  },
  status: { all: "Semua", running: "Berjalan", planned: "Perencanaan", done: "Selesai" },
  map: { label: "Peta proyek", raised: "Terkumpul", target: "Kebutuhan", fund: "Danai proyek ini", view: "Lihat detail", prev: "Proyek sebelumnya", next: "Proyek berikutnya" },
  statement: "Yayasan Awal Amanah Kita meningkatkan kualitas hidup masyarakat di daerah terpencil. Kami membangun yang paling dasar dulu: jalan ke sekolah, air bersih, listrik, dan tempat berobat.",
  stats: { projects: "proyek tercatat", done: "proyek selesai", provinces: "provinsi dijangkau", raised: "dana terkumpul" },
  bridge: {
    scene: "Ilustrasi jembatan gantung: {a} dari {b} papan sudah terdanai",
    stages: [
      { word: "Awal", title: "Satu desa yang terputus dari sekolah", body: "Warga Desa Lembah Harapan di Sulawesi Tengah butuh jalan ke sekolah dasar dan layanan kesehatan. Jembatan ini awalnya." },
      { word: "Amanah", title: "Setiap donasi menjadi papan", body: "Satu papan di gambar ini mewakili AED 5.000. Terus gulir, dan lihat dana yang sudah terkumpul terpasang satu per satu." },
      { word: "Kita", title: "Tinggal {n} papan lagi", body: "Anak-anak sudah menunggu di ujungnya. Pilih nominal dan lihat seberapa jauh mereka bisa melangkah." },
    ],
    built: "papan terpasang",
    custom: "Nominal lain",
    adds: "Donasi ini menambah {n} papan",
    complete: "Jembatannya tersambung. Mereka sampai di sekolah.",
    go: "Lanjut dengan {amount}",
  },
  programs: {
    title: "Tiga program, satu tujuan",
    sub: "Akses dasar, kesejahteraan keluarga, dan alam yang terjaga.",
    unit: "proyek",
    infrastructure: { title: "Infrastruktur", body: "Membuka akses, mobilitas, dan layanan dasar bagi desa yang terisolir.", tags: ["Jembatan gantung", "Listrik surya", "Sumur bersih", "Jalan desa", "Klinik", "Rumah layak"] },
    welfare: { title: "Kesejahteraan", body: "Bantuan pendidikan dan nutrisi untuk anak yatim dan dhuafa." },
    green: { title: "Komunitas hijau", body: "Menanam kembali hutan dan bakau, serta menguatkan petani lokal." },
  },
  projects: { title: "Lihat proyeknya satu per satu", sub: "Setiap proyek punya target, dana terkumpul, dan status yang terbuka.", all: "Semua program", more: "Tampilkan semua {n} proyek", less: "Tampilkan lebih sedikit", funded: "Dana terpenuhi" },
  trust: {
    title: "Amanah itu cara kerja kami",
    items: [
      { title: "Transparan", body: "Setiap donasi digunakan sesuai tujuan program dan dapat dipertanggungjawabkan." },
      { title: "Dikerjakan bersama warga", body: "Kami bekerja bersama masyarakat lokal, dari survei sampai pembangunan." },
      { title: "Dibangun untuk jangka panjang", body: "Kami memilih solusi yang masih bermanfaat bagi generasi berikutnya." },
    ],
  },
  faq: {
    title: "Yang sering ditanyakan",
    items: [
      { q: "Donasi saya dipakai untuk apa?", a: "Untuk proyek yang Anda pilih, sesuai tujuan programnya: infrastruktur, kesejahteraan, atau komunitas hijau." },
      { q: "Apa arti status Perencanaan, Berjalan, dan Selesai?", a: "Perencanaan berarti proyek masih disurvei dan dananya dikumpulkan. Berjalan berarti sedang dikerjakan di lapangan. Selesai berarti dananya terpenuhi dan proyeknya rampung." },
      { q: "Kenapa nominalnya dalam AED?", a: "Target dan dana setiap proyek dicatat dalam dirham Uni Emirat Arab, tempat asal banyak donatur kami." },
      { q: "Bagaimana cara berdonasi?", a: "Pilih proyek dan nominalnya, lalu salin rencana donasinya. Pembayaran online belum dibuka di situs ini." },
    ],
  },
  cta: { title: ["Berbagi hari ini,", "harapan esok"], body: "Masih ada {n} proyek yang menunggu dana terpenuhi." },
  dialog: { title: "Rencana donasi", sub: "Pilih proyek dan nominal yang ingin Anda titipkan.", project: "Proyek", amount: "Nominal (AED)", progress: "Progres pendanaan", after: "Progres setelah donasi Anda", left: "Sisa kebutuhan", copy: "Salin rencana donasi", copied: "Tersalin", failed: "Gagal menyalin, coba lagi", email: "Kirim lewat email", noteTitle: "Pembayaran online belum dibuka", note: "Belum ada dana yang ditarik dari halaman ini.", close: "Tutup" },
  footer: { contact: "Kontak", explore: "Jelajahi", note: "Gambar di situs ini adalah ilustrasi.", rights: "Semua hak dilindungi." },
}

export type Copy = typeof id

const en: Copy = {
  nav: { map: "Map", bridge: "Bridge", programs: "Programs", projects: "Projects", faq: "FAQ", menu: "Menu", theme: "Switch theme", lang: "Language" },
  donate: "Donate now",
  hero: {
    badge: "{n} projects in {p} provinces",
    title: ["Your trust reaches", "the", "far side of Indonesia"],
    sub: "With our donors, we build bridges, power, wells and clinics in the villages that are hardest to reach.",
    cta2: "See the bridge",
  },
  status: { all: "All", running: "In progress", planned: "Planned", done: "Completed" },
  map: { label: "Project map", raised: "Raised", target: "Needed", fund: "Fund this project", view: "View details", prev: "Previous project", next: "Next project" },
  statement: "Yayasan Awal Amanah Kita improves life in Indonesia's remote communities. We build the basics first: a way to school, clean water, electricity and somewhere to see a doctor.",
  stats: { projects: "projects on record", done: "projects completed", provinces: "provinces reached", raised: "raised so far" },
  bridge: {
    scene: "Illustration of a suspension bridge: {a} of {b} planks funded",
    stages: [
      { word: "Awal", title: "A village cut off from its school", body: "People in Lembah Harapan, Central Sulawesi, need a way to the primary school and to health care. This bridge is the beginning, or awal." },
      { word: "Amanah", title: "Every donation becomes a plank", body: "Amanah means trust. Each plank here stands for AED 5,000. Keep scrolling to lay the money raised so far, one by one." },
      { word: "Kita", title: "Only {n} planks to go", body: "Kita means all of us. The children are waiting at the edge. Pick an amount and see how far they can walk." },
    ],
    built: "planks laid",
    custom: "Other amount",
    adds: "This donation adds {n} planks",
    complete: "The bridge is joined. They made it to school.",
    go: "Continue with {amount}",
  },
  programs: {
    title: "Three programs, one purpose",
    sub: "Basic access, family welfare and a landscape that lasts.",
    unit: "projects",
    infrastructure: { title: "Infrastructure", body: "Opening up access, mobility and basic services for isolated villages.", tags: ["Suspension bridges", "Solar power", "Clean wells", "Village roads", "Clinics", "Decent homes"] },
    welfare: { title: "Welfare", body: "Education and nutrition support for orphans and families in need." },
    green: { title: "Green community", body: "Replanting forest and mangrove, and backing local farmers." },
  },
  projects: { title: "See every project up close", sub: "Each one shows its target, the money raised and where it stands.", all: "All programs", more: "Show all {n} projects", less: "Show fewer", funded: "Fully funded" },
  trust: {
    title: "Trust is how we work",
    items: [
      { title: "Transparent", body: "Every donation is used for its program's purpose and accounted for." },
      { title: "Built with the village", body: "We work alongside local people, from the survey to the build." },
      { title: "Made to last", body: "We choose solutions that will still serve the next generation." },
    ],
  },
  faq: {
    title: "Common questions",
    items: [
      { q: "What is my donation used for?", a: "For the project you choose, in line with its program: infrastructure, welfare or green community." },
      { q: "What do Planned, In progress and Completed mean?", a: "Planned projects are still being surveyed and funded. In progress means work is under way on site. Completed means the project is fully funded and finished." },
      { q: "Why are the amounts in AED?", a: "Each project's target and funds are recorded in UAE dirhams, as many of our donors are from the Emirates." },
      { q: "How do I donate?", a: "Choose a project and an amount, then copy your donation plan. Online payment is not open on this site yet." },
    ],
  },
  cta: { title: ["Share today,", "give hope tomorrow"], body: "{n} projects are still waiting to be fully funded." },
  dialog: { title: "Donation plan", sub: "Choose the project and the amount you want to entrust.", project: "Project", amount: "Amount (AED)", progress: "Funding progress", after: "Progress after your donation", left: "Still needed", copy: "Copy donation plan", copied: "Copied", failed: "Could not copy, try again", email: "Send by email", noteTitle: "Online payment is not open yet", note: "This page does not take any money.", close: "Close" },
  footer: { contact: "Contact", explore: "Explore", note: "Images on this site are illustrations.", rights: "All rights reserved." },
}

const ar: Copy = {
  nav: { map: "الخريطة", bridge: "الجسر", programs: "البرامج", projects: "المشاريع", faq: "الأسئلة", menu: "القائمة", theme: "تغيير المظهر", lang: "اللغة" },
  donate: "تبرع الآن",
  hero: {
    badge: "{n} مشروعًا في {p} مقاطعة",
    title: ["أمانتكم تصل", "إلى", "أقاصي إندونيسيا"],
    sub: "مع المتبرعين، نبني الجسور وشبكات الكهرباء والآبار والعيادات في القرى التي يصعب الوصول إليها.",
    cta2: "شاهد الجسر",
  },
  status: { all: "الكل", running: "جارٍ", planned: "تخطيط", done: "مكتمل" },
  map: { label: "خريطة المشاريع", raised: "تم جمعه", target: "المطلوب", fund: "ادعم هذا المشروع", view: "عرض التفاصيل", prev: "المشروع السابق", next: "المشروع التالي" },
  statement: "تعمل مؤسسة Awal Amanah Kita على تحسين جودة حياة المجتمعات في المناطق النائية. نبدأ بالأساسيات: طريق إلى المدرسة، ومياه نظيفة، وكهرباء، ومكان للعلاج.",
  stats: { projects: "مشروعًا مسجلًا", done: "مشاريع مكتملة", provinces: "مقاطعة وصلنا إليها", raised: "تم جمعه حتى الآن" },
  bridge: {
    scene: "رسم لجسر معلق: تم تمويل {a} من أصل {b} لوحًا",
    stages: [
      { word: "البداية", title: "قرية معزولة عن مدرستها", body: "يحتاج أهالي قرية ليمباه هارابان في سولاويسي الوسطى إلى طريق يصل بهم إلى المدرسة الابتدائية والخدمات الصحية. من هنا كانت البداية." },
      { word: "الأمانة", title: "كل تبرع يصبح لوحًا", body: "يمثل كل لوح في هذا الرسم 5,000 درهم. تابع التمرير لترى ما تم جمعه يوضع لوحًا بعد لوح." },
      { word: "معًا", title: "الألواح المتبقية: {n}", body: "الأطفال ينتظرون عند الحافة. اختر مبلغًا وشاهد إلى أي مدى يمكنهم المضي." },
    ],
    built: "لوحًا تم وضعه",
    custom: "مبلغ آخر",
    adds: "الألواح التي يضيفها هذا التبرع: {n}",
    complete: "اكتمل الجسر، ووصلوا إلى المدرسة.",
    go: "المتابعة بمبلغ {amount}",
  },
  programs: {
    title: "ثلاثة برامج وهدف واحد",
    sub: "وصول أساسي، ورعاية للأسر، وبيئة مستدامة.",
    unit: "مشاريع",
    infrastructure: { title: "البنية التحتية", body: "نفتح طرق الوصول والتنقل والخدمات الأساسية للقرى المعزولة.", tags: ["جسور معلقة", "طاقة شمسية", "آبار نظيفة", "طرق القرى", "عيادات", "مساكن لائقة"] },
    welfare: { title: "الرفاهية المجتمعية", body: "دعم التعليم والتغذية للأيتام والأسر المحتاجة." },
    green: { title: "المجتمع الأخضر", body: "إعادة زراعة الغابات وأشجار القرم ودعم المزارعين المحليين." },
  },
  projects: { title: "تعرّف على كل مشروع", sub: "لكل مشروع هدفه وما تم جمعه وحالته بوضوح.", all: "كل البرامج", more: "عرض كل المشاريع ({n})", less: "عرض أقل", funded: "اكتمل التمويل" },
  trust: {
    title: "الأمانة هي طريقتنا في العمل",
    items: [
      { title: "الشفافية", body: "يُستخدم كل تبرع وفقًا لأهداف البرنامج ويخضع للمساءلة." },
      { title: "العمل مع الأهالي", body: "نعمل جنبًا إلى جنب مع المجتمعات المحلية، من المسح إلى البناء." },
      { title: "حلول طويلة الأمد", body: "نختار حلولًا تبقى نافعة للأجيال القادمة." },
    ],
  },
  faq: {
    title: "أسئلة شائعة",
    items: [
      { q: "فيمَ يُستخدم تبرعي؟", a: "في المشروع الذي تختاره، وفقًا لهدف برنامجه: البنية التحتية أو الرفاهية أو المجتمع الأخضر." },
      { q: "ماذا تعني حالات التخطيط والجاري والمكتمل؟", a: "التخطيط يعني أن المشروع ما زال قيد المسح وجمع التمويل. الجاري يعني أن العمل قائم في الموقع. المكتمل يعني أن التمويل والمشروع قد اكتملا." },
      { q: "لماذا المبالغ بالدرهم الإماراتي؟", a: "تُسجَّل أهداف المشاريع وأموالها بالدرهم لأن كثيرًا من متبرعينا من الإمارات." },
      { q: "كيف أتبرع؟", a: "اختر المشروع والمبلغ ثم انسخ خطة التبرع. الدفع الإلكتروني غير متاح على هذا الموقع بعد." },
    ],
  },
  cta: { title: ["شارك اليوم،", "امنح الأمل غدًا"], body: "المشاريع التي ما زالت تنتظر اكتمال التمويل: {n}." },
  dialog: { title: "خطة التبرع", sub: "اختر المشروع والمبلغ الذي تودّ التبرع به.", project: "المشروع", amount: "المبلغ (درهم)", progress: "تقدم التمويل", after: "التقدم بعد تبرعك", left: "المتبقي", copy: "نسخ خطة التبرع", copied: "تم النسخ", failed: "تعذر النسخ، حاول مرة أخرى", email: "إرسال بالبريد", noteTitle: "الدفع الإلكتروني غير متاح بعد", note: "لا تُسحب أي أموال من هذه الصفحة.", close: "إغلاق" },
  footer: { contact: "اتصل بنا", explore: "استكشف", note: "الصور في هذا الموقع توضيحية.", rights: "جميع الحقوق محفوظة." },
}

export const copy: Record<Lang, Copy> = { id, en, ar }
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""))
