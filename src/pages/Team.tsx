import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PARTNERS, type PracticeCategory } from '../data/consultingData';

const FILTERS: ('Tümü' | PracticeCategory)[] = [
  'Tümü',
  'Finansal Strateji',
  'Birleşme & Satın Alma',
  'Operasyonel Dönüşüm',
  'ESG & Sürdürülebilirlik',
];

export default function Team() {
  const [selectedPractice, setSelectedPractice] = useState<
    'Tümü' | PracticeCategory
  >('Tümü');

  const visiblePartners =
    selectedPractice === 'Tümü'
      ? PARTNERS
      : PARTNERS.filter((partner) => partner.practice === selectedPractice);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-xs font-semibold text-pine-700">
            Liderlik ve Danışmanlık Kadrosu
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Ekibimiz
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Her projeyi doğrudan yönetici ortaklarımızın ve sektör deneyimli
            direktörlerimizin liderliğinde, kıdemli çekirdek ekiplerle yürütüyoruz.
          </p>

          <div
            role="tablist"
            aria-label="Uzmanlık alanına göre danışman filtrele"
            className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-canvas p-1"
          >
            {FILTERS.map((filter) => {
              const active = selectedPractice === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedPractice(filter)}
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

      {/* Partners Roster */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePartners.map((partner) => (
              <article
                key={partner.id}
                className="flex flex-col justify-between rounded-lg border border-line bg-surface p-7 transition-colors duration-150 hover:border-pine-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-md bg-obsidian-900 font-display text-base font-semibold text-white"
                    >
                      {partner.initials}
                    </div>
                    <p className="text-xs font-medium text-ink-muted">
                      {partner.city} · {partner.experienceYears}
                    </p>
                  </div>

                  <h2 className="mt-5 font-sans text-xl font-bold text-ink">
                    {partner.name}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-pine-700">
                    {partner.role} · {partner.practice}
                  </p>
                  <p className="mt-2 text-xs text-ink-muted">
                    {partner.credentials}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {partner.bio}
                  </p>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-xs text-ink-muted">
                    {partner.focusAreas.join(' · ')}
                  </p>
                  <Link
                    to={`/iletisim?konu=${encodeURIComponent(partner.practice)}&danisman=${encodeURIComponent(partner.name)}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700 transition-colors hover:text-pine-900"
                  >
                    <span>Doğrudan Görüşme Talep Et</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
