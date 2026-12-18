import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import ScopeEstimator from '../components/ScopeEstimator';
import {
  PRACTICE_AREAS,
  type PracticeCategory,
} from '../data/consultingData';

const FILTERS: ('Tümü' | PracticeCategory)[] = [
  'Tümü',
  'Finansal Strateji',
  'Birleşme & Satın Alma',
  'Operasyonel Dönüşüm',
  'ESG & Sürdürülebilirlik',
];

export default function Services() {
  const [selectedFilter, setSelectedFilter] = useState<'Tümü' | PracticeCategory>(
    'Tümü'
  );

  const visiblePractices =
    selectedFilter === 'Tümü'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((item) => item.category === selectedFilter);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-xs font-semibold text-pine-700">
            Uzmanlık Alanlarımız
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Danışmanlık Hizmetlerimiz
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Her danışmanlık programını kurumunuzun finansal hedeflerine, sektör
            dinamiklerine ve yönetim takvimine göre somut çıktılarla yapılandırıyoruz.
          </p>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Hizmet alanı filtrele"
            className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-canvas p-1"
          >
            {FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(filter)}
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

      {/* Practice Areas Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePractices.map((practice) => (
              <article
                key={practice.id}
                className="flex flex-col justify-between rounded-lg border border-line bg-surface p-7 transition-colors duration-150 hover:border-pine-700"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-2xl font-semibold tabular-nums text-pine-700">
                      {practice.number}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {practice.category} · {practice.typicalTimeline}
                    </span>
                  </div>

                  <h2 className="mt-4 font-sans text-xl font-bold leading-snug text-ink">
                    {practice.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {practice.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-5">
                    {practice.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2 text-xs leading-relaxed text-ink"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pine-700"
                          aria-hidden="true"
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-xs font-medium text-ink-muted">
                    {practice.impactBenchmark}
                  </p>
                  <Link
                    to={`/iletisim?konu=${encodeURIComponent(practice.title)}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700 transition-colors hover:text-pine-900"
                  >
                    <span>Kapsam ve Teklif Talep Et</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Scope Estimator */}
          <div className="mt-16">
            <ScopeEstimator />
          </div>
        </div>
      </section>
    </div>
  );
}
