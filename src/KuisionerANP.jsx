import { useState } from 'react';
import {
   ClipboardList,
   CircleHelp,
   TriangleAlert,
   CheckCircle2,
   Save,
   RotateCcw,
   ChevronRight,
 } from 'lucide-react';
import { useKuisionerANP } from './KuisionerANPContext';

/* ═══════════════════════════════════════════════════════════════════════
   DATA PERTANYAAN ANP
   ────────────────────────────────────────────────────────────────────
   Anda BISA mengEdit isi array ini langsung:
     • id              → nomor unik pertanyaan (jangan ada yg sama!)
     • kategori        → nama kategori / grup pertanyaan
     • pertanyaan      → teks soal yang ditampilkan di card
     • opsiA & opsiB   → pilihan faktor / alternatif untuk dibandingkan
   Tambah / hapus / edit objek sesuai kebutuhan berkas Word Anda.
═══════════════════════════════════════════════════════════════════════ */
const daftarPertanyaanANP = [
  /* ─── Kategori 1: Pengaruh Kebijakan / Aturan Pemerintah ─── */
  {
    id: 1,
    kategori: '1. Pengaruh Kebijakan / Aturan Pemerintah',
    pertanyaan:
      'Jika ada aturan pemerintah, mana yang lebih penting?',
    opsiA: 'Permintaan Pasar',
    opsiB: 'Biaya Produksi',
  },
  {
    id: 2,
    kategori: '1. Pengaruh Kebijakan / Aturan Pemerintah',
    pertanyaan:
      'Jika ada aturan pemerintah, mana yang lebih penting?',
    opsiA: 'Permintaan Pasar',
    opsiB: 'Penggunaan Teknologi',
  },
  {
    id: 3,
    kategori: '1. Pengaruh Kebijakan / Aturan Pemerintah',
    pertanyaan:
      'Jika ada aturan pemerintah, mana yang lebih penting?',
    opsiA: 'Biaya Produksi',
    opsiB: 'Penggunaan Teknologi',
  },

  /* ─── Kategori 2: Pengaruh Ketahanan Alat / Sensor ─── */
  {
    id: 4,
    kategori: '2. Pengaruh Ketahanan Alat / Sensor',
    pertanyaan:
      'Jika alat/sensor bekerja dengan baik dan tahan lama, mana yang lebih penting?',
    opsiA: 'Penggunaan Teknologi',
    opsiB: 'Permintaan Pasar',
  },
  {
    id: 5,
    kategori: '2. Pengaruh Ketahanan Alat / Sensor',
    pertanyaan:
      'Jika alat/sensor bekerja dengan baik dan tahan lama, mana yang lebih penting?',
    opsiA: 'Penggunaan Teknologi',
    opsiB: 'Biaya Produksi',
  },
  {
    id: 6,
    kategori: '2. Pengaruh Ketahanan Alat / Sensor',
    pertanyaan:
      'Jika alat/sensor bekerja dengan baik dan tahan lama, mana yang lebih penting?',
    opsiA: 'Permintaan Pasar',
    opsiB: 'Biaya Produksi',
  },

  /* ─── Kategori 3: Kondisi umum di lapangan ─── */
  {
    id: 7,
    kategori: '3. Kondisi Umum di Lapangan',
    pertanyaan:
      'Dalam kondisi nyata di tambak, mana yang lebih penting?',
    opsiA: 'Permintaan Pasar',
    opsiB: 'Biaya Produksi',
  },
  {
    id: 8,
    kategori: '3. Kondisi Umum di Lapangan',
    pertanyaan:
      'Dalam kondisi nyata di tambak, mana yang lebih penting?',
    opsiA: 'Permintaan Pasar',
    opsiB: 'Penggunaan Teknologi',
  },
  {
    id: 9,
    kategori: '3. Kondisi Umum di Lapangan',
    pertanyaan:
      'Dalam kondisi nyata di tambak, mana yang lebih penting?',
    opsiA: 'Penggunaan Teknologi',
    opsiB: 'Biaya Produksi',
  },
];

/* ─── Saaty Scale Reference (dipakai di card + panel panduan) ─── */
const SkalaSaaty = [
  { n: 1, teks: 'Sama penting' },
  { n: 2, teks: 'Cukup sedikit lebih penting' },
  { n: 3, teks: 'Sedikit lebih penting' },
  { n: 4, teks: 'Agak lebih penting' },
  { n: 5, teks: 'Lebih penting' },
  { n: 6, teks: 'Agak sangat penting' },
  { n: 7, teks: 'Sangat penting' },
  { n: 8, teks: 'Cukup sangat penting' },
  { n: 9, teks: 'Mutlak lebih penting' },
];

/* ─── Helper: nilai badge colour berdasarkan skor Saaty ─── */
function warnaBadgeSaaty(n) {
  if (n === 1) return 'bg-slate-700';
  if (n <= 3) return 'bg-green-600';
  if (n <= 5) return 'bg-amber-500';
  if (n <= 7) return 'bg-orange-500';
  return 'bg-red-600';
}

/* ═══════════════════════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════════════════════ */
export default function KuisionerANP() {
  /* ── 1. State jawaban per pertanyaan
         Format: { [id]: { opsiTerpilih: string, nilaiSkala: number } }
   ── */
  const [jawaban, setJawaban] = useState({});

  /* ── 2. State halaman / modal ── */
  const [terSimpan, setTerSimpan] = useState(false);
  const [dataTersimpan, setDataTersimpan] = useState(null);

/* ─────── SAFE COMPUTED VALUES (di luar return, tidak di JSX) ─────── */
  const totalPertanyaan = daftarPertanyaanANP.length;
  const yangTerisi = Object.values(jawaban).filter(Boolean).length;
  const progres = totalPertanyaan > 0 ? Math.round((yangTerisi / totalPertanyaan) * 100) : 0;
  const sudahSelesai = yangTerisi === totalPertanyaan && totalPertanyaan > 0;

  /* ─────── INPUT HANDLERS ─────── */
  /**
   * Step 1 & 2 — Simpan opsi radio + skor Saaty sekaligus
   * @param {number} id        — id pertanyaan
   * @param {string} opsi      — 'opsiA' | 'opsiB'
   * @param {number} skor      — 1 sampai 9
   */
  const jawabPertanyaan = (id, opsi, skor) => {
    setJawaban((prev) => ({
      ...prev,
      [id]: { opsiTerpilih: opsi, nilaiSkala: skor },
    }));
    setTerSimpan(false);
  };

  /**
   * Kembalikan skor menjadi 0 jika diklik lagi (toggle off)
   */
  const toggleSkor = (id, opsi, skor) => {
    const sudah = jawaban[id];
    if (sudah && sudah.nilaiSkala === skor) {
      /* toggle off */
      setJawaban((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    } else {
      jawabPertanyaan(id, opsi, skor);
    }
  };

  /* ─────── SIMPAN & RESET ─────── */
  const { tambahJawaban } = useKuisionerANP();

  const simpan = () => {
    if (!sudahSelesai) return;
    const payload = {
      jawaban: daftarPertanyaanANP.map((q) => ({
        id: q.id,
        kategori: q.kategori,
        pertanyaan: q.pertanyaan,
        opsiTerpilih: jawaban[q.id]?.opsiTerpilih ?? null,
        nilaiSkala: jawaban[q.id]?.nilaiSkala ?? null,
      })),
      submittedAt: new Date().toISOString(),
    };
    tambahJawaban(payload);
    setDataTersimpan(payload);
    setTerSimpan(true);
  };

  const reset = () => {
    setJawaban({});
    setTerSimpan(false);
    setDataTersimpan(null);
  };

  /* ══════════════════════════════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════════════════════════════ */
  return (
    <div className="p-6 font-sans">
      {/* ───────────────────────────────────────────
          HEADER
      ─────────────────────────────────────────── */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
          <ClipboardList size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 leading-tight">
            Kuesioner ANP
          </h1>
          <p className="text-gray-500 text-sm mt-0.5 leading-relaxed">
            Pilih faktor yang lebih penting dan tentukan tingkat kepentingannya
            dibandingkan faktor lainnya menggunakan skala Saaty 1–9.
          </p>
        </div>
      </div>

      {/* ───────────────────────────────────────────
          PROGRESS BAR
      ─────────────────────────────────────────── */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700">
            Progress: {yangTerisi} / {totalPertanyaan} pertanyaan terjawab
          </span>
          <span
            className={`text-sm font-semibold ${sudahSelesai ? 'text-emerald-600' : 'text-blue-600'}`}
          >
            {progres}%
          </span>
        </div>
        <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${sudahSelesai ? 'bg-emerald-500' : 'bg-blue-500'}`}
            style={{ width: `${progres}%` }}
          />
        </div>
      </div>

      {/* ───────────────────────────────────────────
          TWO-COLUMN LAYOUT
      ─────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row gap-6">
{/* ─── LEFT: CARDS ─── */}
        <div className="flex-1">
          {/* ✅ SAFE GUARD — tidak akan putih walau array kosong */}
          {daftarPertanyaanANP.length === 0 ? (
            <div className="bg-white rounded-xl border border-amber-200 p-10 text-center">
              <TriangleAlert size={40} className="mx-auto text-amber-400 mb-3" />
              <h2 className="text-lg font-semibold text-amber-800 mb-1">
                Belum ada pertanyaan
              </h2>
              <p className="text-sm text-amber-600">
                Daftar pertanyaan sedang dimuat. Silakan hubungi administrator.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {daftarPertanyaanANP.map((q) => {
                const jawabanQ = jawaban[q.id];
                const opsiTerpilih = jawabanQ?.opsiTerpilih ?? null;
                const skorTerpilih = jawabanQ?.nilaiSkala ?? null;

                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border bg-white overflow-hidden transition-all duration-200"
                    style={{
                      borderColor: skorTerpilih ? '#bfdbfe' : '#e5e7eb',
                      boxShadow: skorTerpilih
                        ? '0 4px 14px rgba(37,99,235,0.08)'
                        : '0 1px 3px rgba(0,0,0,0.05)',
                    }}
                  >
                    {/* ── CARD HEADER  (kategori badge + teks pertanyaan) ── */}
                    <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                          <CircleHelp size={11} />
                          {q.kategori}
                        </span>
                        <p className="text-sm font-medium text-gray-800 mt-2 leading-relaxed">
                          {q.id}. {q.pertanyaan}
                        </p>
                      </div>
                      <span className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold">
                        {q.id}
                      </span>
                    </div>

                    {/* ── STEP 1: PILIH OPSI (Radio Button) ── */}
                    <div className="px-5 pt-4 pb-3">
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-3">
                        Langkah 1 — Pilih opsi yang lebih penting:
                      </p>
                      <div className="space-y-2.5">
                        {['opsiA', 'opsiB'].map((key) => {
                          const label = key === 'opsiA' ? q.opsiA : q.opsiB;
                          const terpilih = opsiTerpilih === label;
                          return (
                            <label
                              key={key}
                              className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer
                                transition-all duration-150
                                ${
                                  terpilih
                                    ? 'bg-blue-50 border-blue-400'
                                    : 'bg-gray-50 border-gray-200 hover:border-blue-300 hover:bg-blue-25'
                                }`}
                            >
                              {/* Custom Radio Circle */}
                              <span
                                className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center
                                  ${terpilih ? 'border-blue-600 bg-blue-600' : 'border-gray-300 bg-white'}`}
                              >
                                {terpilih && (
                                  <span className="w-2 h-2 rounded-full bg-white" />
                                )}
                              </span>
                              <span
                                className={`text-sm ${
                                  terpilih ? 'text-blue-800 font-semibold' : 'text-gray-700'
                                }`}
                              >
                                {label}
                              </span>
                              <input
                                type="radio"
                                name={`q-${q.id}`}
                                value={label}
                                checked={terpilih}
                                onChange={() =>
                                  /* reset skor jika opsi di‑ganti */
                                  setJawaban((prev) => ({
                                    ...prev,
                                    [q.id]: { opsiTerpilih: label, nilaiSkala: null },
                                  }))
                                }
                                className="sr-only"
                              />
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* ── STEP 2: SKALA SAATY 1–9 ── */}
                    {opsiTerpilih && (
                      <div className="px-5 pb-4">
                        <div className="border-t border-gray-100 pt-4">
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-3">
                            Langkah 2 — Berikan nilai kepentingan untuk{' '}
                            <span className="text-blue-700 font-semibold">{opsiTerpilih}</span>:
                          </p>
                          <p className="text-xs text-gray-400 text-center mb-3">
                            1 = Sama penting &nbsp;·&nbsp; 9 = Mutlak lebih penting
                          </p>
                          <div className="flex flex-wrap justify-center gap-2">
                            {SkalaSaaty.map((item) => {
                              const aktif = skorTerpilih === item.n;
                              return (
                                <button
                                  key={item.n}
                                  type="button"
                                  onClick={() => toggleSkor(q.id, opsiTerpilih, item.n)}
                                  title={item.teks}
                                  className={`
                                    relative w-9 h-9 rounded-lg text-sm font-bold
                                    border-2 cursor-pointer select-none
                                    transition-all duration-150 ease-out
                                    focus:outline-none focus:ring-2
                                    focus:ring-blue-400 focus:ring-offset-1
                                    ${
                                      aktif
                                        ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200 scale-110'
                                        : 'bg-white border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-blue-50'
                                    }
                                  `}
                                >
                                  {item.n}
                                  {aktif && (
                                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center shadow-sm">
                                      <CheckCircle2 size={10} className="text-white" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {/* Ringkasan skor untuk card ini */}
                          {skorTerpilih != null && (
                            <p className="text-center text-xs text-blue-700 bg-blue-50 border border-blue-200 rounded-lg mt-3 py-2 px-3">
                              <strong>
                                {opsiTerpilih}
                              </strong>{' '}
                              = Skor <strong>{skorTerpilih}</strong> —{' '}
                              {SkalaSaaty.find((s) => s.n === skorTerpilih)?.teks}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ─── RIGHT: PANEL PANDUAN SAATY ─── */}
        <div className="w-full lg:w-72 shrink-0">
          <div className="sticky top-6 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            {/* Panel Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-blue-600 to-indigo-700">
              <div className="flex items-center gap-2">
                <CircleHelp size={18} className="text-white" />
                <h2 className="text-sm font-semibold text-white">Skala Penilaian Saaty</h2>
              </div>
              <p className="text-blue-100 text-xs mt-0.5">Panduan pengisian Kuesioner ANP</p>
            </div>

            {/* Scale Entries */}
            <div className="p-4 space-y-1.5">
              {SkalaSaaty.map((item) => (
                <div
                  key={item.n}
                  className="flex items-center gap-3 p-2 rounded-xl"
                  style={{ backgroundColor: item.n % 2 === 0 ? '#f9fafb' : '#ffffff' }}
                >
                  <span
                    className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold text-white ${warnaBadgeSaaty(item.n)}`}
                  >
                    {item.n}
                  </span>
                  <span className="text-xs font-semibold text-gray-800 leading-snug">
                    {item.teks}
                  </span>
                </div>
              ))}
            </div>

            {/* Warning Banner */}
            <div className="mx-4 mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2">
              <TriangleAlert size={14} className="text-amber-600 shrink-0 mt-0.5" />
              <p className="text-[11px] text-amber-800 leading-snug">
                Berilah penilaian dengan jujur dan objektif untuk menghasilkan
                perangkingan strategi yang akurat.
              </p>
            </div>
          </div>
        </div>
      </div>

{/* ───────────────────────────────────────────
          RINGKASAN JAWABAN
       ─────────────────────────────────────────── */}
       <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mt-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <ClipboardList size={19} className="text-blue-600" />
          Ringkasan Jawaban
        </h2>
        {daftarPertanyaanANP.length === 0 ? (
          <p className="text-sm text-gray-500 italic">Belum ada pertanyaan.</p>
        ) : (
          <div className="space-y-2">
            {daftarPertanyaanANP.map((q) => {
              const j = jawaban[q.id];
              return (
                <div
                  key={q.id}
                  className="flex items-center justify-between p-3 rounded-xl border"
                  style={{
                    backgroundColor: j ? '#ecfdf5' : '#f9fafb',
                    borderColor: j ? '#a7f3d0' : '#e5e7eb',
                  }}
                >
                  <span className="text-xs text-gray-500 font-medium uppercase">
                    {q.kategori}
                  </span>
                  {j ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      <CheckCircle2 size={12} />
                      {j.opsiTerpilih} = Skor {j.nilaiSkala}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400 italic">Belum dijawab</span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

{/* ───────────────────────────────────────────
          SUCCESS BANNER
       ─────────────────────────────────────────── */}
{terSimpan && dataTersimpan && (
         <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
           <div className="flex items-start gap-3">
             <CheckCircle2 size={22} className="text-emerald-600 shrink-0 mt-0.5" />
             <div className="flex-1">
               <h3 className="text-base font-semibold text-emerald-800">
                 Kuesioner Berhasil Disimpan!
               </h3>
               <p className="text-sm text-emerald-700 mt-1">
                 Terima kasih — {totalPertanyaan} jawaban telah terekam dan akan diproses pada
                 tahap Analisis ANP.
               </p>
               <div className="mt-4 p-3 bg-white/60 rounded-xl border border-emerald-200 max-h-52 overflow-y-auto">
                 <pre className="text-xs text-emerald-900 whitespace-pre-wrap break-all">
                   {JSON.stringify(dataTersimpan.jawaban, null, 2)}
                 </pre>
               </div>
             </div>
           </div>
         </div>
       )}

      {/* ───────────────────────────────────────────
         ACTION BUTTONS
      ─────────────────────────────────────────── */}
      <div
        className="mt-6 flex flex-col sm:flex-row items-center
        justify-between gap-4 p-5 bg-white rounded-2xl
        border border-gray-200 shadow-sm"
      >
        <div className="text-sm text-gray-600">
          {sudahSelesai ? (
            <span className="flex items-center gap-2 text-emerald-700 font-semibold">
              <CheckCircle2 size={16} />
              Semua pertanyaan sudah dijawab — siap disimpan.
            </span>
          ) : totalPertanyaan === 0 ? (
            <span className="text-gray-400 italic">Belum ada pertanyaan untuk dijawab.</span>
          ) : (
            <span className="text-amber-600 font-medium">
              Masih ada {totalPertanyaan - yangTerisi} pertanyaan yang belum dijawab.
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl
               border border-gray-300 text-gray-600 text-sm font-medium
               hover:bg-gray-50 active:bg-gray-100 transition-colors"
          >
            <RotateCcw size={17} />
            Reset Jawaban
          </button>

          <button
            type="button"
            onClick={simpan}
            disabled={!sudahSelesai}
            title={
              !sudahSelesai
                ? `Jawab ${totalPertanyaan - yangTerisi} pertanyaan lagi sebelum menyimpan`
                : undefined
            }
            className={`
              flex items-center gap-2 px-6 py-2.5 rounded-xl
              text-sm font-semibold shadow-md
              transition-all duration-200
              ${
                sudahSelesai
                  ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg cursor-pointer'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            <Save size={17} />
            Simpan Kuesioner
          </button>
        </div>
      </div>

      {/* ───────────────────────────────────────────
         NAVIGATION BAR
      ─────────────────────────────────────────── */}
      <div className="mt-6 bg-blue-600 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ClipboardList size={20} className="text-white" />
          <span className="text-white font-medium">
            Selanjutnya: Analisis ANP
          </span>
        </div>
        <button className="flex items-center gap-2 bg-white hover:bg-gray-100 text-blue-600 px-4 py-2 rounded-lg transition-colors">
          <span className="font-medium">Lanjut</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
