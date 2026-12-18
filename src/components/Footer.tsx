import { Link } from 'react-router-dom';
import { OFFICES } from '../data/consultingData';

const FOOTER_LINKS = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/hizmetler', label: 'Hizmetlerimiz' },
  { to: '/vakalar', label: 'Vaka Çalışmaları' },
  { to: '/ekibimiz', label: 'Ekibimiz' },
  { to: '/yayinlar', label: 'Yayınlar ve Analizler' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/iletisim', label: 'İletişim' },
] as const;

export default function Footer() {
  const istanbul = OFFICES[0];
  const ankara = OFFICES[1];

  return (
    <footer className="border-t border-obsidian-800 bg-obsidian-950 text-slate-300">
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              to="/"
              className="inline-block font-display text-2xl font-bold tracking-[0.04em] text-white"
            >
              MERİDYEN
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Yönetim kurulları ve üst düzey yöneticiler için bağımsız finansal
              strateji, M&A, operasyonel dönüşüm ve ESG danışmanlığı.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-white">
              Kurumsal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <h2 className="font-sans text-sm font-semibold text-white">
              Ofislerimiz
            </h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <div className="space-y-1.5 text-sm text-slate-400">
                <p className="font-semibold text-slate-200">{istanbul.city}</p>
                <p className="text-xs leading-relaxed">{istanbul.address}</p>
                <p className="text-xs tabular-nums">
                  <a
                    href={`tel:${istanbul.phone.replace(/\s+/g, '')}`}
                    className="transition-colors hover:text-white"
                  >
                    {istanbul.phone}
                  </a>
                </p>
              </div>

              <div className="space-y-1.5 text-sm text-slate-400">
                <p className="font-semibold text-slate-200">{ankara.city}</p>
                <p className="text-xs leading-relaxed">{ankara.address}</p>
                <p className="text-xs tabular-nums">
                  <a
                    href={`tel:${ankara.phone.replace(/\s+/g, '')}`}
                    className="transition-colors hover:text-white"
                  >
                    {ankara.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 MERİDYEN Danışmanlık A.Ş. Tüm hakları saklıdır.</p>
          <p>İstanbul · Ankara</p>
        </div>
      </div>
    </footer>
  );
}
