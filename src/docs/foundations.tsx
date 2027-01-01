import { useState } from "react"
import { Check, Play, X } from "lucide-react"
import { motion } from "motion/react"
import { CountUp } from "@/components/kit/impact-stat"
import { PlankProgress } from "@/components/kit/plank-progress"
import { Button } from "@/components/ui/button"
import { Curve } from "@/components/curve"
import { img } from "@/data/projects"
import { contrast, Section, token, useCopy, useThemeVersion } from "@/docs/parts"

const principles = [
  ["Setiap angka punya asal", "Total dihitung dari daftar proyek, bukan diketik. Kalau sumbernya tidak ada, angkanya tidak tampil."],
  ["Perlihatkan yang masih kurang", "Dana terkumpul selalu berdampingan dengan kebutuhannya. Celah itu alasan orang membantu."],
  ["Jaga martabat penerima", "Orang ditampilkan sedang bekerja, belajar, dan membangun. Rasa kasihan bukan alat penggalangan dana."],
  ["Jujur tentang yang belum siap", "Pembayaran belum dibuka, gambar ilustrasi, data contoh: semuanya dikatakan di tempat orang mengambil keputusan."],
]

export function Principles() {
  return (
    <Section id="prinsip" title="Empat janji sebelum piksel pertama" intro="Donatur menitipkan uang kepada orang yang belum pernah mereka temui. Setiap aturan di sistem ini berawal dari sana.">
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {principles.map(([title, body]) => (
          <div key={title}>
            <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-base leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

const core = [["background", "Latar halaman"], ["muted", "Bingkai dan pita"], ["border", "Garis"], ["muted-foreground", "Teks pendukung"], ["foreground", "Teks"]]
const status = [["brand", "Memberi: tombol donasi dan titipan baru"], ["forest", "Bidang besar: peta dan penutup"], ["planned", "Perencanaan"], ["running", "Berjalan"], ["done", "Selesai, dana terpenuhi"]]

function Swatch({ name, use, tall }: { name: string; use: string; tall?: boolean }) {
  const [done, copy] = useCopy()
  const isText = !["background", "muted", "border"].includes(name)
  const ratio = contrast(token(name), token("background"))
  return (
    <button type="button" onClick={() => copy(`var(--${name})`)} className="group rounded-3xl text-start outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
      <span className={`relative block rounded-3xl border ${tall ? "h-36" : "h-24"}`} style={{ background: `var(--${name})` }}>
        {done && <span className="absolute end-2 top-2 flex items-center gap-1 rounded-md bg-background px-2 py-1 text-xs font-medium"><Check className="size-3" />Tersalin</span>}
      </span>
      <span className="block p-3">
        <span className="block text-[15px] font-semibold">{name}</span>
        <span className="mt-0.5 block text-sm">{use}</span>
        {isText && <span className="mt-2 block text-sm text-muted-foreground tabular-nums">{ratio.toLocaleString("id-ID", { maximumFractionDigits: 1 })} : 1 {ratio >= 4.5 ? "lolos AA" : "hanya untuk grafis"}</span>}
      </span>
    </button>
  )
}

export function Colour() {
  useThemeVersion()
  return (
    <Section id="warna" title="Warna dari tempat proyeknya" intro="Hijau hutan, biru sungai, dan merah seragam SD. Merah hanya dipakai untuk memberi, supaya mata selalu tahu di mana bisa membantu. Klik warna untuk menyalin tokennya. Kontras diukur langsung dari tema yang sedang aktif.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{status.map(([n, u]) => <Swatch key={n} name={n} use={u} tall />)}</div>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">{core.map(([n, u]) => <Swatch key={n} name={n} use={u} />)}</div>
    </Section>
  )
}

const type = [
  ["Tampilan", "text-[clamp(2.25rem,1rem+4.6vw,4.5rem)] leading-[1.02] font-extrabold tracking-[-0.045em]", "Bantu mereka", "32 sampai 92px, 800, spasi -0,04em"],
  ["Judul bagian", "text-[clamp(1.75rem,1.1rem+2.2vw,2.75rem)] leading-tight font-bold tracking-[-0.035em]", "Setiap donasi menjadi papan", "32 sampai 60px, 750, spasi -0,035em"],
  ["Nama proyek", "text-2xl leading-tight font-bold tracking-tight", "Sumur Wakaf Sumba", "20 sampai 30px, 700"],
  ["Isi", "text-base leading-relaxed", "Warga butuh jalan ke sekolah dasar dan layanan kesehatan.", "16 sampai 20px, 400, tinggi baris 1,6"],
  ["Angka", "text-3xl font-bold tracking-tight tabular-nums", "Kurang AED 105.000", "700, angka tabular"],
]

export function Typography() {
  return (
    <Section id="tipografi" title="Satu huruf, lima peran" intro="Plus Jakarta Sans, dirancang di Indonesia, untuk Latin dan angka. IBM Plex Sans Arabic untuk Arab. Di teks Arab spasi huruf selalu nol, karena hurufnya bersambung.">
      <div className="grid gap-9">
        {type.map(([name, cls, sample, spec]) => (
          <div key={name} className="grid items-baseline gap-x-8 gap-y-2 lg:grid-cols-[11rem_minmax(0,1fr)]">
            <div><p className="text-[15px] font-semibold">{name}</p><p className="text-sm text-muted-foreground">{spec}</p></div>
            <p className={cls}>{sample}</p>
          </div>
        ))}
        <div className="grid items-baseline gap-x-8 gap-y-2 lg:grid-cols-[11rem_minmax(0,1fr)]">
          <div><p className="text-[15px] font-semibold">Arab</p><p className="text-sm text-muted-foreground">Tinggi baris 1,3 untuk judul</p></div>
          <p dir="rtl" lang="ar" className="text-start text-[clamp(1.75rem,1.1rem+2.2vw,2.75rem)] leading-[1.3] font-semibold">أمانتكم تصل إلى أقاصي إندونيسيا</p>
        </div>
      </div>
    </Section>
  )
}

export function Shape() {
  return (
    <Section id="bentuk" title="Lengkung kabel jembatan" intro="Satu bentuk mengikat seluruh situs: lengkung kabel yang menahan beban bersama. Ia menjadi tepi foto utama, batas bidang hijau, dan mangkuk di logo.">
      <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
        <div className="relative h-72 overflow-hidden rounded-3xl bg-forest">
          <img src={img("hero")} alt="" loading="lazy" className="size-full object-cover object-[60%_80%]" />
          <Curve edge="bottom" className="text-background" />
        </div>
        <dl className="text-base">
          {[["Foto dan kartu", "sudut 24 sampai 32px"], ["Tombol dan isian", "bulat penuh"], ["Jarak di dalam komponen", "4, 8, 12, 16px"], ["Jarak antar komponen", "16px"], ["Jarak antar bagian", "112 sampai 160px"], ["Tombol dan isian donasi", "minimal 44px"], ["Bayangan", "hanya untuk yang melayang"]].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 border-b py-3"><dt>{k}</dt><dd className="text-end font-medium tabular-nums">{v}</dd></div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

const moves = [
  ["Masuk", "0,8 detik, naik 24px", "Konten muncul sekali saat pertama terlihat."],
  ["Terpasang", "0,5 detik, sedikit memantul", "Hanya untuk uang yang menjadi sesuatu."],
  ["Menghitung", "1,6 detik, sekali", "Angka penting saja. Pembaca layar langsung mendapat hasil akhirnya."],
]

export function Motion() {
  const [run, setRun] = useState([0, 0, 0])
  const [laid, setLaid] = useState(true)
  const play = (i: number) => {
    setRun((r) => r.map((n, k) => (k === i ? n + 1 : n)))
    if (i === 1) {
      setLaid(false)
      setTimeout(() => setLaid(true), 350)
    }
  }
  const demos = [
    <motion.div key={`a${run[0]}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="text-2xl font-semibold tracking-tight">Sumur Wakaf Sumba</motion.div>,
    <PlankProgress key="b" total={20} filled={12} pledged={laid ? 8 : 0} label="Contoh papan terpasang" />,
    <p key={`c${run[2]}`} className="text-4xl font-semibold tracking-[-0.045em]"><CountUp value={420000} /></p>,
  ]
  return (
    <Section id="gerak" title="Gerak menjelaskan akibat" intro="Kurva cubic-bezier(0.16, 1, 0.3, 1) untuk hampir semuanya: cepat di awal, tenang di akhir. Bila perangkat meminta gerak dikurangi, isinya tetap dan perjalanannya hilang.">
      <div className="grid gap-4 md:grid-cols-3">
        {moves.map(([name, spec, use], i) => (
          <div key={name} className="flex flex-col">
            <div className="grid h-44 place-items-center overflow-hidden rounded-3xl bg-muted px-5">{demos[i]}</div>
            <div className="flex flex-1 flex-col pt-4">
              <div className="flex items-center justify-between gap-2"><h3 className="text-lg font-semibold tracking-tight">{name}</h3><Button size="icon-sm" variant="outline" aria-label={`Putar gerak ${name}`} onClick={() => play(i)}><Play className="size-3.5" /></Button></div>
              <p className="mt-1 text-base">{use}</p>
              <p className="mt-auto pt-3 text-sm text-muted-foreground">{spec}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

const voice = [
  ["Jembatan ini kurang 21 papan lagi.", "Mereka menderita tanpa bantuan Anda!", "Sebut celahnya dengan angka, bukan dengan rasa bersalah."],
  ["AED 5.000 menambah satu papan.", "Donasi Anda mengubah dunia.", "Kaitkan nominal dengan sesuatu yang bisa dibayangkan."],
  ["Pembayaran online belum dibuka.", "Terjadi kesalahan. Coba lagi nanti.", "Katakan keadaannya, lalu tunjukkan apa yang bisa dilakukan."],
  ["Warga membangun jalan sejauh 4 km.", "Kami menyelamatkan desa miskin.", "Warga adalah pelaku. Yayasan membantu."],
]

export function Voice() {
  return (
    <Section id="bahasa" title="Bicara seperti orang yang dipercaya" intro="Kalimat pendek, kata kerja jelas, tanpa tanda seru.">
      <div className="grid gap-10">
        {voice.map(([yes, no, why]) => (
          <div key={yes} className="grid gap-x-10 gap-y-2 md:grid-cols-2">
            <p className="flex gap-3 text-xl font-medium tracking-tight"><Check aria-label="Pakai" className="mt-1 size-5 shrink-0 text-done" />{yes}</p>
            <p className="flex gap-3 text-xl tracking-tight text-muted-foreground"><X aria-label="Hindari" className="mt-1 size-5 shrink-0 text-destructive" />{no}</p>
            <p className="ps-8 text-base md:col-span-2">{why}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
