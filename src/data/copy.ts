export type Lang = "id" | "en" | "ar"

const id = {
  nav: { projects: "Proyek", bridge: "Jembatan", map: "Peta", about: "Tentang", faq: "FAQ", menu: "Menu", theme: "Ganti tema", lang: "Bahasa" },
  donate: "Donasi sekarang",
  hero: { title: "Bantu mereka sampai ke seberang", sub: "Bersama Anda, kami membangun jembatan, sumur, listrik, dan klinik di desa-desa terpencil Indonesia." },
  give: { title: "Titipkan donasi", project: "Untuk proyek", gap: "Kurang {amount}" },
  needs: {
    title: "Yang paling dasar belum sampai ke semua desa",
    items: [
      { title: "Jalan ke sekolah", body: "Jembatan Lembah Harapan akan menghubungkan desa terpencil dengan sekolah dasar dan layanan kesehatan." },
      { title: "Air bersih", body: "Sumur wakaf sedalam 100 meter mengalir untuk ratusan keluarga di Sumba Timur yang kering." },
      { title: "Listrik", body: "Tenaga surya mandiri menerangi 120 rumah tangga di Desa Suka Maju, Nusa Tenggara Barat." },
      { title: "Tempat berobat", body: "Klinik gratis dengan dokter siaga 24 jam sedang dibangun di pesisir Deli, Sumatera Utara." },
    ],
  },
  verse: { text: "Dan apa saja yang kamu infakkan, maka Allah akan menggantinya. Dan Dialah Pemberi rezeki yang sebaik-baiknya.", ref: "QS. Saba 34:39, bagian akhir ayat" },
  status: { all: "Semua", running: "Berjalan", planned: "Perencanaan", done: "Selesai" },
  map: { title: "Dari Aceh sampai Papua", label: "Peta proyek", raised: "Terkumpul", target: "Kebutuhan", fund: "Danai proyek ini", view: "Lihat detail", prev: "Proyek sebelumnya", next: "Proyek berikutnya" },
  stats: { projects: "proyek", done: "sudah selesai", provinces: "provinsi", raised: "dana terkumpul" },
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
  programs: { label: "Tiga program, satu tujuan", infrastructure: "Infrastruktur", welfare: "Kesejahteraan", green: "Komunitas hijau" },
  projects: { title: "Mereka masih menunggu", sub: "Proyek yang paling dekat dengan targetnya kami taruh paling depan.", all: "Semua program", more: "Tampilkan semua {n} proyek", less: "Tampilkan lebih sedikit", funded: "Dana terpenuhi" },
  trust: {
    about: "Yayasan Awal Amanah Kita adalah organisasi nirlaba yang bekerja untuk meningkatkan kualitas hidup masyarakat di daerah terpencil Indonesia.",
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
  nav: { projects: "Projects", bridge: "Bridge", map: "Map", about: "About", faq: "FAQ", menu: "Menu", theme: "Switch theme", lang: "Language" },
  donate: "Donate now",
  hero: { title: "Help them get across", sub: "With you, we build bridges, wells, power and clinics in Indonesia's most remote villages." },
  give: { title: "Make a donation", project: "For this project", gap: "{amount} to go" },
  needs: {
    title: "The basics have not reached every village",
    items: [
      { title: "A way to school", body: "The Lembah Harapan bridge will connect a remote village to its primary school and health care." },
      { title: "Clean water", body: "A 100 metre waqf well now serves hundreds of families in dry East Sumba." },
      { title: "Electricity", body: "Independent solar power lights 120 homes in Suka Maju, West Nusa Tenggara." },
      { title: "Somewhere to heal", body: "A free clinic with doctors on call day and night is being built on the Deli coast, North Sumatra." },
    ],
  },
  verse: { text: "And whatever you spend, He will replace it. And He is the best of providers.", ref: "Quran 34:39, end of the verse" },
  status: { all: "All", running: "In progress", planned: "Planned", done: "Completed" },
  map: { title: "From Aceh to Papua", label: "Project map", raised: "Raised", target: "Needed", fund: "Fund this project", view: "View details", prev: "Previous project", next: "Next project" },
  stats: { projects: "projects", done: "completed", provinces: "provinces", raised: "raised so far" },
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
  programs: { label: "Three programs, one purpose", infrastructure: "Infrastructure", welfare: "Welfare", green: "Green community" },
  projects: { title: "They are still waiting", sub: "The projects closest to their goal come first.", all: "All programs", more: "Show all {n} projects", less: "Show fewer", funded: "Fully funded" },
  trust: {
    about: "Yayasan Awal Amanah Kita is a non-profit working to improve life in Indonesia's remote communities.",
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
  nav: { projects: "المشاريع", bridge: "الجسر", map: "الخريطة", about: "من نحن", faq: "الأسئلة", menu: "القائمة", theme: "تغيير المظهر", lang: "اللغة" },
  donate: "تبرع الآن",
  hero: { title: "ساعدهم على العبور", sub: "معكم نبني الجسور والآبار وشبكات الكهرباء والعيادات في أبعد قرى إندونيسيا." },
  give: { title: "قدّم تبرعك", project: "لمشروع", gap: "المتبقي {amount}" },
  needs: {
    title: "الأساسيات لم تصل بعد إلى كل قرية",
    items: [
      { title: "طريق إلى المدرسة", body: "سيربط جسر ليمباه هارابان قرية نائية بالمدرسة الابتدائية والخدمات الصحية." },
      { title: "مياه نظيفة", body: "بئر وقف بعمق 100 متر تخدم مئات العائلات في شرق سومبا الجافة." },
      { title: "كهرباء", body: "طاقة شمسية مستقلة تنير 120 منزلًا في قرية سوكا ماجو، نوسا تينجارا الغربية." },
      { title: "مكان للعلاج", body: "عيادة مجانية بأطباء مناوبين على مدار الساعة قيد البناء على ساحل ديلي، سومطرة الشمالية." },
    ],
  },
  verse: { text: "", ref: "سورة سبأ، من الآية 39" },
  status: { all: "الكل", running: "جارٍ", planned: "تخطيط", done: "مكتمل" },
  map: { title: "من آتشيه إلى بابوا", label: "خريطة المشاريع", raised: "تم جمعه", target: "المطلوب", fund: "ادعم هذا المشروع", view: "عرض التفاصيل", prev: "المشروع السابق", next: "المشروع التالي" },
  stats: { projects: "مشروعًا", done: "مكتملة", provinces: "مقاطعة", raised: "تم جمعه حتى الآن" },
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
  programs: { label: "ثلاثة برامج وهدف واحد", infrastructure: "البنية التحتية", welfare: "الرفاهية المجتمعية", green: "المجتمع الأخضر" },
  projects: { title: "ما زالوا ينتظرون", sub: "نضع المشاريع الأقرب إلى هدفها في المقدمة.", all: "كل البرامج", more: "عرض كل المشاريع ({n})", less: "عرض أقل", funded: "اكتمل التمويل" },
  trust: {
    about: "Yayasan Awal Amanah Kita منظمة غير ربحية تعمل على تحسين جودة حياة المجتمعات في المناطق النائية في إندونيسيا.",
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
