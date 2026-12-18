import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, X } from 'lucide-react';
import MediaFrame from '../components/MediaFrame';
import {
  CASE_STUDIES,
  type CaseStudy,
  type PracticeCategory,
} from '../data/consultingData';

const FILTERS: ('Tümü' | PracticeCategory)[] = [
  'Tümü',
  'Finansal Strateji',
  'Birleşme & Satın Alma',
  'Operasyonel Dönüşüm',
  'ESG & Sürdürülebilirlik',
];

export default function CaseStudies() {
  const [selectedCategory, setSelectedCategory] = useState<
    'Tümü' | PracticeCategory
  >('Tümü');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const visibleStudies =
    selectedCategory === 'Tümü'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === selectedCategory);

  useEffect(() => {
    if (!activeStudy) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveStudy(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStudy]);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-xs font-semibold text-pine-700">
            Kanıtlanmış Etki
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Vaka Çalışmaları
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Müşteri gizliliğini koruyarak paylaştığımız, farklı sektörlerde somut
            finansal ve operasyonel kazanımlar üreten seçili danışmanlık
            programlarımız.
          </p>

          <div
            role="tablist"
            aria-label="Vaka kategorisi filtrele"
            className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-canvas p-1"
          >
            {FILTERS.map((filter) => {
              const active = selectedCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(filter)}
                  className={`shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-obsidian-900 text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {visibleStudies.map((study) => (
              <article
                key={study.id}
                className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors duration-150 hover:border-pine-700"
              >
                {study.image ? (
                  <MediaFrame
                    src={study.image}
                    alt={study.imageAlt ?? study.title}
                    fallbackTitle={study.sector}
                    className="aspect-[16/10] w-full"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col justify-between bg-obsidian-900 p-7 text-white">
                    <span className="font-display text-2xl font-semibold tabular-nums text-pine-100">
                      {study.number}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-pine-100">
                        {study.sector}
                      </p>
                      <p className="mt-1 font-display text-2xl font-semibold text-white">
                        {study.outcomeHeadline}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                      <span>{study.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{study.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.duration}</span>
                    </div>
                    <h2 className="mt-3 font-sans text-xl font-bold leading-snug text-ink">
                      {study.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                    <p className="text-sm font-bold tabular-nums text-pine-800">
                      {study.outcomeHeadline}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveStudy(study)}
                      className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-pine-700 transition-colors hover:text-pine-900"
                    >
                      <span>Detayı Oku</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveStudy(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-line bg-surface p-7 sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                  <span>{activeStudy.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStudy.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeStudy.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStudy.duration}</span>
                </div>
                <h2
                  id="case-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl"
                >
                  {activeStudy.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                aria-label="Kapat"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:border-obsidian-900 hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 rounded-md bg-obsidian-900 p-5 text-white">
              <p className="text-xs font-medium text-pine-100">
                Ölçülen İş Sonucu
              </p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-white">
                {activeStudy.outcomeHeadline}
              </p>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-sm font-bold text-ink">Başlangıç Durumu</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {activeStudy.situation}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-ink">
                  MERİDYEN Yaklaşımı
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {activeStudy.approach}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-ink">Somut Kazanımlar</h3>
                <ul className="mt-2.5 space-y-2">
                  {activeStudy.outcomeDetails.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2 text-sm leading-relaxed text-ink-muted"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-pine-700"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <Link
                to={`/iletisim?konu=${encodeURIComponent(activeStudy.category + ' — Benzer Program Talebi')}`}
                className="inline-flex items-center gap-2 rounded-md bg-pine-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pine-800"
              >
                <span>Benzer Bir Program İçin Görüşelim</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                className="rounded-md border border-line px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
