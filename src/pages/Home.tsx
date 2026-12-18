import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import MediaFrame from '../components/MediaFrame';
import ScopeEstimator from '../components/ScopeEstimator';
import {
  CASE_STUDIES,
  CONSULTING_IMAGES,
  FIRM_METRICS,
  INSIGHTS,
  PRACTICE_AREAS,
} from '../data/consultingData';

export default function Home() {
  const featuredPractices = PRACTICE_AREAS.filter((item) => item.featured);
  const featuredCases = CASE_STUDIES.slice(0, 3);
  const latestInsights = INSIGHTS.slice(0, 2);

  return (
    <div>
      {/* Daylight Architectural Editorial Hero */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold text-pine-700">
                Yönetim · Finansal Strateji · M&A · ESG Danışmanlığı
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,4.3vw,3.75rem)] font-semibold leading-[1.08] text-ink">
                Kritik Kararlarda Ölçülebilir Strateji.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                MERİDYEN Danışmanlık, yönetim kurulları ve üst düzey yöneticiler
                için veri temelli finansal yapılandırma, birleşme-satın alma ve
                operasyonel dönüşüm programları tasarlar ve sahada uygular.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/iletisim"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-pine-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-pine-800"
                >
                  <span>Ön Görüşme Planlayın</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/vakalar"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:border-obsidian-700"
                >
                  <span>Vaka Çalışmalarını İncele</span>
                </Link>
              </div>
            </div>

            {/* Hero Daylight Architectural Image */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-lg border border-line sm:min-h-[390px]">
                <MediaFrame
                  src={CONSULTING_IMAGES.heroAdvisory}
                  alt="MERİDYEN Danışmanlık İstanbul Maslak merkez ofis binası"
                  fallbackTitle="MERİDYEN · İstanbul"
                  className="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-obsidian-950/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-medium text-pine-100">
                    İstanbul & Ankara · 2014’ten Beri Bağımsız Danışmanlık
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-white">
                    Stratejiden sahadaki sonuca kadar tek sorumlu ekip.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Quantitative Proof Strip */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-10 lg:grid-cols-4 lg:gap-8">
            {FIRM_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl font-semibold tabular-nums text-ink sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-ink">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Practice Areas — Asymmetric Bento Grid */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-pine-700">
                Uzmanlık Alanlarımız
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Yönetim Gündemindeki En Kritik Dört Başlıkta Derin Uzmanlık
              </h2>
            </div>
            <Link
              to="/hizmetler"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-pine-700 transition-colors hover:text-pine-900"
            >
              <span>Tüm Uzmanlıkları Gör (6)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {featuredPractices.map((practice, index) => {
              const isWide = index === 0 || index === 3;
              return (
                <article
                  key={practice.id}
                  className={`flex flex-col justify-between rounded-lg border border-line bg-surface p-7 transition-colors duration-150 hover:border-pine-700 ${
                    isWide ? 'md:col-span-7' : 'md:col-span-5'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-2xl font-semibold tabular-nums text-pine-700">
                        {practice.number}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        Tipik Süre: {practice.typicalTimeline}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-ink">
                      {practice.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {practice.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                    <p className="text-xs font-medium text-ink">
                      {practice.impactBenchmark}
                    </p>
                    <Link
                      to={`/iletisim?konu=${encodeURIComponent(practice.title)}`}
                      className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-pine-700 transition-colors hover:text-pine-900"
                    >
                      <span>Görüşme Talep Et</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proof of Impact — Featured Case Studies */}
      <section className="border-y border-line bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-pine-700">
                Kanıtlanmış Sonuçlar
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Seçili Danışmanlık Vaka Çalışmaları
              </h2>
            </div>
            <Link
              to="/vakalar"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-pine-700 transition-colors hover:text-pine-900"
            >
              <span>Tüm Vaka Çalışmaları</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredCases.map((study) => (
              <article
                key={study.id}
                className="flex flex-col overflow-hidden rounded-lg border border-line bg-canvas transition-colors duration-150 hover:border-pine-700"
              >
                <MediaFrame
                  src={study.image}
                  alt={study.imageAlt ?? study.title}
                  fallbackTitle={study.sector}
                  className="aspect-[4/3] w-full"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                      <span>{study.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{study.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.duration}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-ink">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-line pt-4">
                    <p className="text-sm font-bold tabular-nums text-pine-800">
                      {study.outcomeHeadline}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">{study.sector}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Scope Estimator */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <ScopeEstimator />
        </div>
      </section>

      {/* Latest Insights & Executive Perspective */}
      <section className="border-t border-line bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-pine-700">
                MERİDYEN Araştırma
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Yayınlar ve Sektör Analizleri
              </h2>
            </div>
            <Link
              to="/yayinlar"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-pine-700 transition-colors hover:text-pine-900"
            >
              <span>Tüm Yayınları Oku</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {latestInsights.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-lg border border-line bg-canvas p-7 transition-colors duration-150 hover:border-pine-700"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3.5 text-xl font-bold leading-snug text-ink">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-xs font-medium text-ink-muted">
                    Yazar: {article.author}
                  </span>
                  <Link
                    to="/yayinlar"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-pine-700 transition-colors hover:text-pine-900"
                  >
                    <span>Analizi İncele</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Band */}
      <section className="bg-obsidian-900 py-20 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-pine-100">
              Gizlilik Güvenceli Ön Değerlendirme
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Öncelikli Strateji Gündeminizi Birlikte Değerlendirelim.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Yönetici ortaklarımızla 45 dakikalık gizli ön değerlendirme
              toplantısı planlamak için İstanbul veya Ankara ofisimizle iletişime
              geçin.
            </p>
          </div>
          <Link
            to="/iletisim"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-pine-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-pine-600"
          >
            <span>Görüşme Planla</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
