import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Search, X } from 'lucide-react';
import {
  INSIGHTS,
  type InsightArticle,
  type PracticeCategory,
} from '../data/consultingData';

const FILTERS: ('Tümü' | PracticeCategory)[] = [
  'Tümü',
  'Finansal Strateji',
  'Birleşme & Satın Alma',
  'Operasyonel Dönüşüm',
  'ESG & Sürdürülebilirlik',
];

export default function Insights() {
  const [selectedCategory, setSelectedCategory] = useState<
    'Tümü' | PracticeCategory
  >('Tümü');
  const [query, setQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(
    null
  );

  const normalizedQuery = query.trim().toLocaleLowerCase('tr-TR');
  const visibleArticles = INSIGHTS.filter((article) => {
    const matchesCategory =
      selectedCategory === 'Tümü' || article.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      article.title.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
      article.summary.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
      article.author.toLocaleLowerCase('tr-TR').includes(normalizedQuery)
    );
  });

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-xs font-semibold text-pine-700">
            MERİDYEN Araştırma & Yayınlar
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Yayınlar ve Analizler
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Sektör araştırmalarımız, finansal strateji notlarımız ve yönetim
            kurullarına yönelik uygulama rehberlerimiz.
          </p>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Yayın kategorisi filtrele"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-canvas p-1"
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

            {/* Real Search Input */}
            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Başlık veya yazar ara..."
                aria-label="Yayınlarda ara"
                className="w-full rounded-md border border-line bg-white py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-slate-400 focus:border-pine-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Articles List */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          {visibleArticles.length === 0 ? (
            <div className="rounded-lg border border-line bg-surface p-12 text-center">
              <p className="font-sans text-base font-semibold text-ink">
                Aramanızla eşleşen bir yayın bulunamadı.
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                Farklı bir anahtar kelime deneyebilir veya kategori filtresini
                temizleyebilirsiniz.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('Tümü');
                }}
                className="mt-5 rounded-md bg-obsidian-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-obsidian-800"
              >
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {visibleArticles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col justify-between rounded-lg border border-line bg-surface p-7 transition-colors duration-150 hover:border-pine-700"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="mt-3.5 font-sans text-xl font-bold leading-snug text-ink">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <span className="text-xs font-medium text-ink-muted">
                      {article.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-pine-700 transition-colors hover:text-pine-900"
                    >
                      <span>Tamamını Oku</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <article
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-line bg-surface p-7 sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                  <span>{activeArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <h2
                  id="insight-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl"
                >
                  {activeArticle.title}
                </h2>
                <p className="mt-2 text-xs font-medium text-pine-700">
                  Yazar: {activeArticle.author}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Kapat"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:border-obsidian-900 hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 rounded-md border border-line bg-canvas p-5">
              <p className="text-xs font-semibold text-pine-700">
                Yönetici Özeti — Temel Bulgular
              </p>
              <ul className="mt-3 space-y-2">
                {activeArticle.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs leading-relaxed text-ink"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pine-700"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {activeArticle.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex justify-end border-t border-line pt-5">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="rounded-md bg-obsidian-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-obsidian-800"
              >
                Kapat
              </button>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
