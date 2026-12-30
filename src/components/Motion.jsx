'use client';
import { useEffect, useRef, useState } from 'react';

const kurangiGerak = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const HALUS = 'cubic-bezier(.2,.8,.2,1)';

/* Titik tengah ikon keranjang di posisi akhirnya. Memakai offset, bukan getBoundingClientRect,
   karena bilah keranjang mungkin masih bergerak naik saat produk pertama ditambahkan. */
function titikKeranjang() {
  const bilah = document.querySelector('.floating-cart-bar');
  const ikon = bilah?.querySelector('.cart-bar-icon-wrap');
  if (!ikon) return null;
  return {
    ikon,
    x: bilah.offsetLeft - bilah.offsetWidth / 2 + ikon.offsetLeft + ikon.offsetWidth / 2,
    y: bilah.offsetTop + ikon.offsetTop + ikon.offsetHeight / 2,
  };
}

function lapisan(x, y) {
  const el = document.createElement('div');
  el.className = 'fly'; el.setAttribute('aria-hidden', 'true');
  el.style.cssText = `left:${x}px;top:${y}px;width:0;height:0`;
  document.body.appendChild(el);
  return el;
}

/* Percikan kecil berwarna palet di titik produk mendarat. */
function percik(x, y) {
  const warna = ['var(--or)', 'var(--ye)', 'var(--bl)', 'var(--cr)'];
  const wadah = lapisan(x, y);
  for (let i = 0; i < 6; i++) {
    const b = document.createElement('i');
    b.style.cssText = `position:absolute;left:-4px;top:-4px;width:8px;height:8px;border:0;box-shadow:none;border-radius:${i % 2 ? '50%' : '2px'};background:${warna[i % warna.length]}`;
    wadah.appendChild(b);
    const sudut = Math.PI * (1.1 + (i / 5) * 0.8), jarak = 34 + (i % 3) * 9;
    b.animate([
      { transform: 'none', opacity: 1 },
      { transform: `translate(${Math.cos(sudut) * jarak}px,${Math.sin(sudut) * jarak}px) rotate(140deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${Math.cos(sudut) * jarak * 1.2}px,${Math.sin(sudut) * jarak + 20}px) scale(.3) rotate(240deg)`, opacity: 0 },
    ], { duration: 520, easing: HALUS, fill: 'forwards' });
  }
  setTimeout(() => wadah.remove(), 540);
}

/* Foto produk yang ditambahkan melayang dan masuk ke keranjang. */
export function terbang(dari) {
  if (!dari || kurangiGerak()) return;
  let foto = (dari.closest('.prod') || document.querySelector('main.split'))?.querySelector('.ph img');
  let a = foto?.getBoundingClientRect();
  if (!a || a.bottom < 0 || a.top > innerHeight) { foto = null; a = dari.getBoundingClientRect(); }
  const u = foto ? Math.min(a.width, a.height, 150) : 24;
  const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2;
  // Tunggu React memasang bilah keranjang; pada produk pertama bilah itu belum ada saat tombol ditekan.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const tujuan = titikKeranjang();
    if (!tujuan) return;
    const luar = lapisan(x0, y0);
    const isi = document.createElement(foto ? 'img' : 'i');
    if (foto) { isi.src = foto.currentSrc || foto.src; isi.alt = ''; }
    isi.style.cssText = `position:absolute;left:${-u / 2}px;top:${-u / 2}px;width:${u}px;height:${u}px`;
    luar.appendChild(isi);
    const dur = 620;
    luar.animate([{ transform: 'none' }, { transform: `translateX(${tujuan.x - x0}px)` }], { duration: dur, easing: 'cubic-bezier(.4,0,.7,1)', fill: 'forwards' });
    isi.animate([
      { transform: 'none' },
      { transform: `translateY(${tujuan.y - y0}px) scale(${26 / u}) rotate(-14deg)` },
    ], { duration: dur, easing: 'cubic-bezier(.4,-.35,.7,1)', fill: 'forwards' }).onfinish = () => {
      luar.remove();
      percik(tujuan.x, tujuan.y);
      tujuan.ikon.animate([{ transform: 'none' }, { transform: 'scale(1.18,.84)', offset: 0.25 }, { transform: 'scale(.94,1.12)', offset: 0.55 }, { transform: 'none' }], { duration: 380, easing: 'ease-out' });
    };
  }));
}

/* Angka yang berhitung naik saat terlihat. */
export function Hitung({ ke, durasi = 1100 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const dari = useRef(0);
  useEffect(() => {
    if (kurangiGerak()) { setN(ke); return; }
    const el = ref.current;
    let raf, mulai;
    const jalan = (t) => {
      mulai ??= t;
      const k = Math.min(1, (t - mulai) / durasi);
      const nilai = Math.round(dari.current + (ke - dari.current) * (1 - Math.pow(1 - k, 4)));
      setN(nilai); if (k === 1) dari.current = ke;
      if (k < 1) raf = requestAnimationFrame(jalan);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); raf = requestAnimationFrame(jalan); } });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [ke, durasi]);
  return <span ref={ref}>{n}</span>;
}

export default function Motion() {
  const progress = useRef(null);
  useEffect(() => {
    const html = document.documentElement;
    let y0 = scrollY, rafScroll = 0;
    let gulir = html.hasAttribute('data-scrolled');
    let navTersembunyi = html.getAttribute('data-nav') === 'hide';
    const progresOlehCss = CSS.supports('animation-timeline: scroll()');

    /* progres scroll + status header (mengecil, bersembunyi saat turun, muncul lagi saat naik) */
    const onScroll = () => {
      if (rafScroll) return;
      rafScroll = requestAnimationFrame(() => {
        rafScroll = 0;
        const y = scrollY;
        if (!progresOlehCss) {
          const maks = html.scrollHeight - innerHeight;
          progress.current?.style.setProperty('--sp', maks > 0 ? (y / maks).toFixed(4) : '0');
        }
        if (gulir !== (y > 24)) html.toggleAttribute('data-scrolled', gulir = y > 24);
        const turun = y > y0 + 6, naik = y < y0 - 6;
        const sembunyi = y >= 220 && !naik && (turun || navTersembunyi);
        if (sembunyi !== navTersembunyi) {
          navTersembunyi = sembunyi;
          if (sembunyi) html.setAttribute('data-nav', 'hide');
          else html.removeAttribute('data-nav');
        }
        if (turun || naik) y0 = y;
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* pintasan: tekan "/" untuk mencari produk */
    const kunci = (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^(input|textarea|select)$/i.test(e.target.tagName) || e.target.isContentEditable) return;
      const cari = document.querySelector('.searchcard input');
      if (cari) { e.preventDefault(); cari.focus(); cari.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    };
    addEventListener('keydown', kunci);

    return () => {
      removeEventListener('scroll', onScroll); removeEventListener('keydown', kunci);
      cancelAnimationFrame(rafScroll);
    };
  }, []);

  /* Dibiarkan aktif walau animasi dikurangi: ini soal keterbacaan, bukan gerak. */
  useEffect(() => {
    /* Tabel jadi kartu di layar sempit: tiap sel membawa nama kolomnya (data-label). */
    let rafT = 0;
    const tabelBerubah = new Set(document.querySelectorAll('table'));
    const beriLabel = () => {
      rafT = 0;
      const tabel = [...tabelBerubah];
      tabelBerubah.clear();
      tabel.forEach((t) => {
        if (!t.isConnected) return;
        const kolom = [...t.querySelectorAll('thead th')].map((th) => th.textContent.trim());
        if (!kolom.length) return;
        t.setAttribute('data-kartu', '');
        t.querySelectorAll('tbody tr, tfoot tr').forEach((tr) => {
          let c = 0;
          [...tr.children].forEach((sel) => {
            const lebar = sel.colSpan || 1;
            if (lebar === 1) sel.setAttribute('data-label', kolom[c] || '');
            c += lebar;
          });
        });
      });
    };
    const jadwal = () => { if (tabelBerubah.size && !rafT) rafT = requestAnimationFrame(beriLabel); };
    jadwal();
    const moT = new MutationObserver((perubahan) => {
      for (const { target, addedNodes } of perubahan) {
        const tabel = target.closest?.('table');
        if (tabel) tabelBerubah.add(tabel);
        for (const node of addedNodes) {
          if (node.matches?.('table')) tabelBerubah.add(node);
          node.querySelectorAll?.('table').forEach((item) => tabelBerubah.add(item));
        }
      }
      jadwal();
    });
    moT.observe(document.body, { childList: true, subtree: true });

    /* Tab yang diketuk digeser ke tengah supaya tab di sebelahnya kelihatan. */
    const klikTab = (e) => {
      const c = e.target.closest?.('.tabs .chip');
      if (c) requestAnimationFrame(() => c.scrollIntoView({ inline: 'center', block: 'nearest', behavior: kurangiGerak() ? 'auto' : 'smooth' }));
    };
    addEventListener('click', klikTab);
    return () => { moT.disconnect(); cancelAnimationFrame(rafT); removeEventListener('click', klikTab); };
  }, []);

  /* Indikator yang meluncur antar tab/menu, dan penunjuk kursor yang mengikuti dengan halus. */
  useEffect(() => {
    let rafG = 0;
    const luncur = () => {
      rafG = 0;
      document.querySelectorAll('.tabs, .dock').forEach((w) => {
        const aktif = w.querySelector('.chip.on, .dock-i[aria-current=page]');
        let p = w.querySelector(':scope > .glide');
        if (!aktif) { if (p) p.style.opacity = 0; return; }
        if (!p) {
          p = document.createElement('span'); p.className = 'glide'; p.setAttribute('aria-hidden', 'true');
          w.appendChild(p); w.setAttribute('data-glide', '');
        }
        p.style.opacity = 1;
        p.style.width = `${aktif.offsetWidth}px`; p.style.height = `${aktif.offsetHeight}px`;
        p.style.transform = `translate(${aktif.offsetLeft}px,${aktif.offsetTop}px)`;
        if (!p.classList.contains('siap')) requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('siap')));
      });
    };
    const jadwalG = () => { if (!rafG) rafG = requestAnimationFrame(luncur); };
    jadwalG();
    const menu = '.tabs, .dock';
    const moG = new MutationObserver((perubahan) => {
      if (perubahan.some(({ target, addedNodes }) => target.closest?.(menu)
        || [...addedNodes].some((node) => node.matches?.(menu) || node.querySelector?.(menu)))) jadwalG();
    });
    moG.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'aria-current'] });
    addEventListener('resize', jadwalG);
    document.fonts?.ready?.then(jadwalG);

    let bersih = () => {};
    if (!kurangiGerak() && matchMedia('(hover:hover) and (pointer:fine)').matches) {
      const k = document.createElement('div');
      k.className = 'kursor'; k.setAttribute('aria-hidden', 'true');
      document.body.appendChild(k);
      let x = 0, y = 0, tx = 0, ty = 0, rafK = 0, ada = false;
      const putar = () => {
        x += (tx - x) * 0.2; y += (ty - y) * 0.2;
        k.style.transform = `translate3d(${x}px,${y}px,0)`;
        rafK = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(putar) : 0;
      };
      const pindah = (e) => {
        if (e.pointerType === 'touch') return;
        tx = e.clientX; ty = e.clientY;
        if (!ada) { ada = true; x = tx; y = ty; k.classList.add('on'); }
        const el = e.target.closest?.('a,button,.chip,.prod,.stall,label,select,[role=button],[role=tab]');
        k.classList.toggle('besar', !!el);
        k.classList.toggle('teks', !!e.target.closest?.('input:not([type=file]):not([type=checkbox]):not([type=radio]),textarea'));
        if (!rafK) rafK = requestAnimationFrame(putar);
      };
      const keluar = () => { ada = false; k.classList.remove('on'); };
      const turun = () => k.classList.add('tekan');
      const naik = () => k.classList.remove('tekan');
      addEventListener('pointermove', pindah, { passive: true });
      document.documentElement.addEventListener('pointerleave', keluar);
      addEventListener('pointerdown', turun, { passive: true });
      addEventListener('pointerup', naik, { passive: true });
      bersih = () => {
        removeEventListener('pointermove', pindah); document.documentElement.removeEventListener('pointerleave', keluar);
        removeEventListener('pointerdown', turun); removeEventListener('pointerup', naik);
        cancelAnimationFrame(rafK); k.remove();
      };
    }
    return () => { moG.disconnect(); cancelAnimationFrame(rafG); removeEventListener('resize', jadwalG); bersih(); };
  }, []);

  return <div ref={progress} className="progress" aria-hidden="true" />;
}
