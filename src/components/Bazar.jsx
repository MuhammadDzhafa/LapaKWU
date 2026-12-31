'use client';
import { useEffect, useRef, useState } from 'react';

const T = '#22313F', O = '#FF933E', Y = '#FFCB56', C = '#FFE9A9', B = '#73A5CA', P = '#FFF8E6';

// Dagangan tiap lapak, digambar di atas meja (y = 160). Kategori yang tidak dikenal memakai peti jeruk.
const DAGANGAN = {
  makanan: <>
    <g className="barang" style={{ '--k': 0 }}><path d="M34 128h58l-8 32H42z" fill={B} /><path d="M38 128c2-26 48-26 50 0z" fill={P} /><path d="M52 112l8-5M66 108l8 4" /></g>
    <g className="barang" style={{ '--k': 1 }}><rect x="102" y="146" width="50" height="14" rx="5" fill={Y} /><path d="M104 138h46v8h-46z" fill="#B8500A" /><path d="M102 138c0-28 50-28 50 0z" fill={O} /><path d="M116 124v.1M128 120v.1M139 126v.1" strokeWidth="4" /></g>
    <g className="barang" style={{ '--k': 2 }}><path d="M164 160V104M184 160V104M204 160V104" />{[164, 184, 204].map((x) => [112, 128, 144].map((y) => <circle key={x + y} cx={x} cy={y} r="8" fill={y === 128 ? Y : O} />))}</g>
  </>,
  minuman: [[40, O], [86, B], [132, Y], [178, O]].map(([x, w], i) => (
    <g key={x} className="barang" style={{ '--k': i }}><path d={`M${x + 16} 112l6-26h10`} fill="none" /><path d={`M${x} 114h34l-5 46H${x + 5}z`} fill={P} /><path d={`M${x + 1.5} 128h31l-3.5 32H${x + 5}z`} fill={w} /><rect x={x - 3} y="107" width="40" height="9" rx="4" fill={P} /></g>
  )),
  fashion: <>
    <path d="M30 92h180" />
    {[[62, O], [120, P], [178, Y]].map(([x, w], i) => (
      <g key={x} className="gantung" style={{ '--k': i }}><path d={`M${x} 92v8`} /><path d={`M${x - 9} 100L${x - 26} 109l6 15 8-4v34h24v-34l8 4 6-15-17-9q-9 8-18 0z`} fill={w} /></g>
    ))}
  </>,
  kerajinan: <>
    <g className="barang" style={{ '--k': 0 }}><path d="M58 128V100M58 118l-14-10M58 112l14-10" /><circle cx="58" cy="96" r="9" fill={O} /><path d="M38 128h40l-6 32H44z" fill={B} /></g>
    <g className="barang" style={{ '--k': 1 }}><path d="M98 130c0-34 48-34 48 0" fill="none" /><path d="M92 130h60l-6 30H98z" fill={Y} /><path d="M94 140h56M96 150h52M108 130l3 30M122 130v30M136 130l-3 30" strokeWidth="2" /></g>
    <g className="barang" style={{ '--k': 2 }}><path d="M178 108h16v10q14 8 14 22 0 20-22 20t-22-20q0-14 14-22z" fill={O} /><path d="M165 138q21 9 42 0" fill="none" stroke={P} strokeWidth="5" /></g>
  </>,
  perlengkapan: <>
    <g className="barang" style={{ '--k': 0 }}><path d="M44 130V98l5-9 5 9v32z" fill={O} /><path d="M58 130v-24l5-9 5 9v24z" fill={Y} /><rect x="38" y="126" width="36" height="34" rx="4" fill={B} /></g>
    <g className="barang" style={{ '--k': 1 }}><rect x="90" y="146" width="62" height="14" rx="3" fill={O} /><rect x="94" y="132" width="56" height="14" rx="3" fill={P} /><rect x="90" y="118" width="58" height="14" rx="3" fill={Y} /></g>
    <g className="barang" style={{ '--k': 2 }}><rect x="180" y="96" width="16" height="12" rx="3" fill={T} /><rect x="172" y="106" width="32" height="54" rx="8" fill={B} /><path d="M172 126h32v16h-32z" fill={P} /></g>
  </>,
  lain: <>
    <g className="barang" style={{ '--k': 0 }}>{[52, 74, 96].map((x) => <circle key={x} cx={x} cy="126" r="13" fill={O} />)}<rect x="34" y="130" width="80" height="30" rx="4" fill={Y} /></g>
    {[[130, B], [170, O]].map(([x, w], i) => <g key={x} className="barang" style={{ '--k': i + 1 }}><rect x={x} y="120" width="32" height="40" rx="6" fill={P} /><rect x={x - 2} y="111" width="36" height="11" rx="4" fill={w} /></g>)}
  </>,
};
const jenis = (nama = '') => Object.keys(DAGANGAN).find((k) => nama.toLowerCase().includes(k)) ?? 'lain';

function Kios({ nama, n }) {
  const warna = [O, B, T][n % 3];
  return (
    <svg viewBox="0 0 240 232" aria-hidden="true" stroke={T} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <rect x="22" y="40" width="196" height="122" fill={n % 3 === 1 ? C : '#DCEAF4'} />
      <g key={nama ?? 'kosong'}>{nama && DAGANGAN[jenis(nama)]}</g>
      <rect x="18" y="160" width="204" height="70" fill={P} />
      <rect x="8" y="154" width="224" height="13" rx="4" fill={warna} />
      <g className="tenda">
        {Array.from({ length: 6 }, (_, i) => {
          const x = 6 + i * 38;
          return <path key={i} fill={i % 2 ? P : warna} d={n % 2 ? `M${x} 12h38v48l-19 20-19-20z` : `M${x} 12h38v50a19 19 0 0 1-38 0z`} />;
        })}
        <path d="M4 12h232" strokeWidth="6" />
      </g>
    </svg>
  );
}

/* Deretan lapak bazar di hero: satu lapak per kategori. Pembeli berjalan ke lapak yang disorot atau dipilih. */
export default function Bazar({ kategori, terpilih, onPilih }) {
  const jalan = useRef(null);
  const orang = useRef(null);
  const posisi = useRef(-90);
  const [sorot, setSorot] = useState(null);
  const daftar = kategori.length ? kategori : Array.from({ length: 5 }, () => null);
  const indeks = daftar.findIndex((x) => x && x.nama === (sorot ?? terpilih));
  const tuju = Math.max(0, indeks);

  useEffect(() => {
    const el = orang.current;
    const letak = (langkah) => {
      const kios = jalan.current.querySelectorAll('.kios')[tuju];
      const x = kios.offsetLeft + kios.offsetWidth - 34;
      const jarak = Math.abs(x - posisi.current);
      if (!jarak) return;
      const ms = langkah ? Math.min(1100, 320 + jarak * 1.1) : 0;
      el.style.setProperty('--hadap', x < posisi.current ? -1 : 1);
      el.style.transitionDuration = `${ms}ms`;
      el.style.transform = `translateX(${x}px)`;
      posisi.current = x;
      if (!ms || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      el.querySelectorAll('.kaki').forEach((kaki, i) => {
        kaki.getAnimations().forEach((a) => a.cancel());
        const ayun = i ? 24 : -24;
        kaki.animate([{ transform: 'none' }, { transform: `rotate(${ayun}deg)` }, { transform: `rotate(${-ayun}deg)` }, { transform: 'none' }], { duration: ms / Math.round(ms / 300), iterations: Math.round(ms / 300) });
      });
    };
    letak(true);
    const ukur = new ResizeObserver(() => letak(false));
    ukur.observe(jalan.current);
    return () => ukur.disconnect();
  }, [tuju, daftar.length]);

  return (
    <div className="bazar" ref={jalan} role="group" aria-label="Pilih lapak menurut kategori" onPointerLeave={() => setSorot(null)}>
      {daftar.map((x, n) => (
        <button key={n} type="button" className="kios" style={{ '--n': n }} disabled={!x} aria-pressed={!!x && x.nama === terpilih}
          onPointerEnter={(e) => { if (x && e.pointerType === 'mouse') setSorot(x.nama); }} onFocus={() => setSorot(x.nama)} onBlur={() => setSorot(null)}
          onClick={() => onPilih(x.nama)}>
          <Kios nama={x?.nama} n={n} />
          {x && <span className="kios-papan"><b>{x.nama}</b><small>{x.jumlah.toLocaleString('id-ID')} produk</small></span>}
        </button>
      ))}
      <svg ref={orang} className="pembeli" viewBox="0 0 64 120" aria-hidden="true" stroke={T} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <g className="badan">
          <path className="kaki" d="M27 78v32h-5" fill="none" stroke={T} strokeWidth="8" />
          <path className="kaki" d="M37 78v32h5" fill="none" stroke={T} strokeWidth="8" />
          <path d="M19 48q13-9 26 0l3 34H16z" fill={O} />
          <path d="M44 54l7 18" fill="none" strokeWidth="7" /><path d="M42 74h17v20H42z" fill={C} /><path d="M46 74q4-9 9 0" fill="none" />
          <circle cx="32" cy="27" r="14" fill="#F6C79B" />
          <path d="M18 29q-3-20 14-20 18 0 15 15-12 1-18-6-3 7-11 11z" fill={T} />
          <path d="M40 27v.1" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

/* Siluet kampus di belakang lapak. */
export function Kampus() {
  return (
    <svg className="kampus" viewBox="0 0 1400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 260V150h90v-34h120v34h70v110h40V96l110-52 110 52v164h60V130h150V92h40v38h130v130h50V70h150v190h40V120l90-40 90 40v140h60V160h120v100z" />
      <g fill="none" strokeWidth="10"><path d="M40 184h40M120 184h60M220 184h30M372 130h30M428 130h30M484 130h20M600 168h30M664 168h30M728 168h30M792 168h30M960 110h30M1020 110h30M960 160h30M1020 160h30M1150 150h80M1330 194h50" /></g>
    </svg>
  );
}
