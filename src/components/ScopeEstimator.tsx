import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  calculateAdvisoryScope,
  type CompanyScale,
  type PracticeCategory,
} from '../data/consultingData';

const PRACTICES: PracticeCategory[] = [
  'Finansal Strateji',
  'Birleşme & Satın Alma',
  'Operasyonel Dönüşüm',
  'ESG & Sürdürülebilirlik',
];

const SCALES: { id: CompanyScale; label: string; sublabel: string }[] = [
  { id: 'orta', label: 'Orta Ölçekli Şirket', sublabel: '50–250 Çalışan' },
  { id: 'buyuk', label: 'Büyük Ölçekli Kurum', sublabel: '250–1.000 Çalışan' },
  { id: 'holding', label: 'Holding / Grup', sublabel: 'Çok İştirakli Yapı' },
];

export default function ScopeEstimator() {
  const [practice, setPractice] =
    useState<PracticeCategory>('Finansal Strateji');
  const [scale, setScale] = useState<CompanyScale>('buyuk');

  const estimate = calculateAdvisoryScope(practice, scale);
  const selectedScaleLabel =
    SCALES.find((item) => item.id === scale)?.label ?? '';

  const inquiryQuery = new URLSearchParams({
    konu: `${practice} — ${selectedScaleLabel} (${estimate.duration})`,
  }).toString();

  return (
    <div className="rounded-lg border border-line bg-surface p-7 sm:p-10">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-pine-700">
          Program Kapsam Planlayıcı
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
          Kurumunuz İçin Tahmini Danışmanlık Kapsamını Hesaplayın
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
          Odak alanınızı ve kurum ölçeğinizi seçerek tipik program süresini,
          danışman kadro yapısını ve ana teslimat çıktılarını anında görün.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold text-ink">
              1. Öncelikli Danışmanlık Alanı
            </p>
            <div
              role="radiogroup"
              aria-label="Danışmanlık alanı seçin"
              className="mt-2.5 grid gap-2.5 sm:grid-cols-2"
            >
              {PRACTICES.map((item) => {
                const active = practice === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPractice(item)}
                    className={`rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors duration-150 ${
                      active
                        ? 'border-pine-700 bg-pine-50 text-pine-900'
                        : 'border-line bg-white text-ink-muted hover:border-obsidian-700 hover:text-ink'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-ink">
              2. Kurum Ölçeği
            </p>
            <div
              role="radiogroup"
              aria-label="Kurum ölçeği seçin"
              className="mt-2.5 grid gap-2.5 sm:grid-cols-3"
            >
              {SCALES.map((item) => {
                const active = scale === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setScale(item.id)}
                    className={`rounded-md border px-4 py-3 text-left transition-colors duration-150 ${
                      active
                        ? 'border-pine-700 bg-pine-50 text-pine-900'
                        : 'border-line bg-white text-ink hover:border-obsidian-700'
                    }`}
                  >
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {item.sublabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="flex flex-col justify-between rounded-lg bg-obsidian-900 p-6 text-white sm:p-7 lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-pine-100">
              Önerilen Program Özeti
            </p>

            <div className="mt-5 grid grid-cols-2 gap-4 border-b border-white/15 pb-5">
              <div>
                <p className="text-xs text-slate-400">Tahmini Süre</p>
                <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-white">
                  {estimate.duration}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Önerilen Kadro</p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-slate-200">
                  {estimate.teamStructure}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs text-slate-400">Beklenen İş Etkisi</p>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-white">
                {estimate.expectedOutcome}
              </p>
            </div>

            <ul className="mt-5 space-y-2 border-t border-white/15 pt-5">
              {estimate.keyOutputs.map((output) => (
                <li
                  key={output}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pine-100"
                    aria-hidden="true"
                  />
                  <span>{output}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            to={`/iletisim?${inquiryQuery}`}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-pine-700 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-pine-600"
          >
            <span>Bu Kapsamla Ön Görüşme Planla</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
