import { useState } from "react"
import { AmountPicker } from "@/components/kit/amount-picker"
import { DotMap } from "@/components/kit/dot-map"
import { FundLedger } from "@/components/kit/fund-ledger"
import { FundingBar } from "@/components/kit/funding-bar"
import { ImpactStat } from "@/components/kit/impact-stat"
import { Notice } from "@/components/kit/notice"
import { PlankProgress } from "@/components/kit/plank-progress"
import { PledgePanel } from "@/components/kit/pledge-panel"
import { ProjectCard } from "@/components/kit/project-card"
import { StatusBadge, statusColor } from "@/components/kit/status-badge"
import { img, projects, totals } from "@/data/projects"
import { Doc, num, Section } from "@/docs/parts"

const well = projects.find((p) => p.id === "KJ-2025-0017")!
const pins = projects.map((p) => ({ id: p.id, lat: p.lat, lng: p.lng, label: `${p.title.id}, ${p.loc.id}`, color: statusColor[p.status] }))

export const componentList = [
  ["pledge-panel", "Pledge panel"],
  ["amount-picker", "Amount picker"],
  ["plank-progress", "Plank progress"],
  ["funding-bar", "Funding bar"],
  ["project-card", "Project card"],
  ["fund-ledger", "Fund ledger"],
  ["impact-stat", "Impact stat"],
  ["status-badge", "Status badge"],
  ["notice", "Notice"],
  ["dot-map", "Dot map"],
]

export function Components() {
  const [pledge, setPledge] = useState(5000)
  const [amount, setAmount] = useState(1000)
  const [pin, setPin] = useState(projects[0].id)
  const [opened, setOpened] = useState(false)
  const selected = projects.find((p) => p.id === pin)!
  const gap = well.target - well.raised

  return (
    <Section id="komponen" title="Sepuluh komponen" intro="Tujuh di antaranya sudah dipakai di situs yayasan ini. Semuanya mendukung mode gelap, kanan ke kiri, dan papan ketik. Kode yang terpasang menjadi milik proyek Anda.">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-20">
        <Doc id="pledge-panel" title="Pledge panel" when="Nominal, akibat, dan tombol dalam satu bidang. Kalimat akibat wajib diisi, supaya orang tahu apa yang dilakukan uangnya sebelum menekan tombol." code={`const [amount, setAmount] = useState(5000)\n\n<PledgePanel\n  id="amount"\n  presets={[500, 5000, 25000]}\n  value={amount}\n  onChange={setAmount}\n  max={target - raised}\n  inputLabel="Nominal lain"\n  cta={\`Titipkan AED \${amount}\`}\n  onSubmit={openCheckout}\n  impact={\`Menggali \${depth} meter sumur.\`}\n/>`}>
          <div className="-mx-2 rounded-[2rem] bg-muted p-3"><PledgePanel id="doc-pledge" presets={[500, 5000, 25000, 50000]} value={pledge} onChange={setPledge} max={gap} inputLabel="Nominal lain" cta={`Titipkan AED ${num(pledge)}`} onSubmit={() => {}} impact={`Menutup ${((pledge / gap) * 100).toLocaleString("id-ID", { maximumFractionDigits: 1 })}% dari kekurangan dana.`} /></div>
        </Doc>
        <Doc id="amount-picker" title="Amount picker" when="Pilihan cepat dan nominal bebas. Nilainya tidak bisa melewati sisa kebutuhan proyek." code={`<AmountPicker\n  id="amount"\n  presets={[500, 1000, 5000, 25000]}\n  value={amount}\n  onChange={setAmount}\n  max={225000}\n  currency="AED"\n  inputLabel="Nominal lain"\n/>`}>
          <AmountPicker id="doc-amount" presets={[500, 1000, 5000, 25000]} value={amount} onChange={setAmount} max={gap} inputLabel="Nominal lain" />
        </Doc>
        <Doc wide id="plank-progress" title="Plank progress" when="Untuk satu proyek yang ingin ditonjolkan. Satu papan sama dengan satu jumlah uang yang tetap, dan titipan baru jatuh dengan warna merek." code={`<PlankProgress\n  total={105}     // target / 5000\n  filled={84}     // terkumpul / 5000\n  pledged={5.5}   // pecahan menjadi sebagian papan\n  label="84 dari 105 papan terdanai"\n/>`}>
          <PlankProgress total={60} filled={41} pledged={7.5} label="41 dari 60 papan terdanai, 7,5 dititipkan" />
        </Doc>
        <Doc id="funding-bar" title="Funding bar" when="Untuk daftar dan kartu. Uang yang baru dititipkan berwarna lain dari uang yang sudah terkumpul." code={`<FundingBar\n  raised={180000}\n  pledged={60000}\n  target={400000}\n  status="running"\n  label="Progres pendanaan"\n/>`}>
          <div className="grid gap-6">
            <FundingBar raised={60000} target={400000} status="planned" label="Contoh perencanaan" />
            <FundingBar raised={180000} pledged={60000} target={400000} label="Contoh berjalan dengan titipan" />
            <FundingBar raised={300000} target={300000} status="done" label="Contoh selesai" />
          </div>
        </Doc>
        <Doc id="project-card" title="Project card" when="Pintu masuk ke satu proyek. Foto lebih dulu, lalu tempat, nama, dan berapa yang masih kurang." code={`<ProjectCard\n  title="Sumur Air Bersih Maluku"\n  place="Maluku"\n  image="/sumur.webp"\n  status="planned"\n  statusLabel="Perencanaan"\n  raised={25000}\n  target={250000}\n  fundedLabel="Dana terpenuhi"\n  gapLabel="Kurang AED 225.000"\n  progressLabel="Progres pendanaan"\n  onOpen={openProject}\n/>`}>
          <ProjectCard title={well.title.id} place={well.loc.id} image={img(well.img)} status={well.status} statusLabel={opened ? "Kartu ditekan" : "Perencanaan"} raised={well.raised} target={well.target} fundedLabel="Dana terpenuhi" gapLabel={`Kurang AED ${num(gap)}`} progressLabel="Progres pendanaan" onOpen={() => setOpened(!opened)} />
        </Doc>
        <Doc id="fund-ledger" title="Fund ledger" when="Ke mana uangnya pergi. Totalnya dijumlahkan dari baris, jadi tidak mungkin berbeda. Angka di contoh ini karangan." code={`<FundLedger\n  totalLabel="Total"\n  items={[\n    { label: "Konstruksi dan material", amount: 260000 },\n    { label: "Transportasi dan logistik", amount: 76000 },\n    { label: "Tenaga kerja lokal", amount: 59000 },\n    { label: "Administrasi", amount: 25000 },\n  ]}\n/>`}>
          <FundLedger totalLabel="Total contoh" items={[{ label: "Konstruksi dan material", amount: 260000 }, { label: "Transportasi dan logistik", amount: 76000 }, { label: "Tenaga kerja lokal", amount: 59000 }, { label: "Administrasi", amount: 25000 }]} />
        </Doc>
        <Doc wide id="impact-stat" title="Impact stat" when="Angka dampak. Sumber wajib diisi: TypeScript menolak angka yang tidak punya asal." code={`<ImpactStat\n  value={18}\n  label="proyek tercatat"\n  source="Dihitung dari daftar proyek"\n/>`}>
          <div className="grid gap-8 sm:grid-cols-2">
            <ImpactStat value={totals.raised} prefix="AED " label="dana terkumpul" source={`Jumlah dari ${totals.projects} proyek`} />
            <ImpactStat value={totals.provinces} label="provinsi dijangkau" source="Dihitung dari lokasi proyek" />
          </div>
        </Doc>
        <Doc id="status-badge" title="Status badge" when="Tiga keadaan saja. Warna selalu ditemani kata, jadi tetap terbaca oleh yang buta warna." code={`<StatusBadge status="running">Berjalan</StatusBadge>`}>
          <div className="flex flex-wrap justify-center gap-2"><StatusBadge status="planned">Perencanaan</StatusBadge><StatusBadge status="running">Berjalan</StatusBadge><StatusBadge status="done">Selesai</StatusBadge></div>
        </Doc>
        <Doc id="notice" title="Notice" when="Untuk hal yang perlu diketahui sebelum memutuskan. Letakkan di dekat tombolnya, bukan di footer." code={`<Notice tone="planned" title="Pembayaran online belum dibuka">\n  Simpan rencana donasi Anda dulu.\n</Notice>`}>
          <Notice tone="planned" title="Pembayaran online belum dibuka">Simpan rencana donasi Anda dulu. Belum ada dana yang ditarik.</Notice>
        </Doc>
        <Doc wide id="dot-map" title="Dot map" when="Sebaran proyek di Indonesia. Pin adalah tombol sungguhan, jadi bisa dicapai dengan papan ketik." code={`<DotMap\n  selected={id}\n  onSelect={setId}\n  pins={[\n    { id: "sumba", lat: -9.6, lng: 120.2,\n      label: "Sumur Wakaf Sumba",\n      color: "var(--done)" },\n  ]}\n/>`}>
          <DotMap pins={pins} selected={pin} onSelect={setPin} />
          <p aria-live="polite" className="mt-4 flex flex-wrap items-center gap-3 text-base font-medium">{selected.title.id}<StatusBadge status={selected.status}>{{ planned: "Perencanaan", running: "Berjalan", done: "Selesai" }[selected.status]}</StatusBadge></p>
        </Doc>
      </div>
    </Section>
  )
}
