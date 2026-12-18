import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import MediaFrame from '../components/MediaFrame';
import { CONSULTING_IMAGES, FIRM_METRICS } from '../data/consultingData';

const APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Bağımsız ve Objektif Analiz',
    description:
      'Çıkar çatışmasından uzak, yalnızca veriye ve uzun vadeli kurum değerine dayanan bağımsız değerlendirmeler sunarız.',
  },
  {
    number: '02',
    title: 'Ortak Liderliğinde Yürütme',
    description:
      'Her danışmanlık programı satış aşamasından teslimata kadar kıdemli bir yönetici ortağın doğrudan saha sorumluluğunda ilerler.',
  },
  {
    number: '03',
    title: 'Kalıcı Yetkinlik Transferi',
    description:
      'Dışa bağımlılık oluşturmak yerine, yönetim ekiplerinize finansal model, süreç ve KPI yönetim disiplinini eksiksiz devrederiz.',
  },
] as const;

const METHODOLOGY = [
  {
    phase: 'Faz 01 · Hafta 1–3',
    title: 'Veri Temelli Ön Tanı',
    detail:
      'Finansal tablolar, operasyonel akışlar ve pazar verileri incelenerek değer yaratma potansiyeli sayısallaştırılır.',
  },
  {
    phase: 'Faz 02 · Hafta 4–6',
    title: 'Strateji ve Senaryo Tasarımı',
    detail:
      'Yönetim kurulu için alternatif senaryolar, yatırım gereksinimleri ve risk matrisi netleştirilir.',
  },
  {
    phase: 'Faz 03 · Hafta 7–14',
    title: 'Dönüşüm Ofisi ve Uygulama',
    detail:
      'Haftalık performans ritmiyle sahadaki tüm aksiyonlar kurum ekipleriyle eş güdümlü hayata geçirilir.',
  },
  {
    phase: 'Faz 04 · Devir Sonrası',
    title: 'Çeyreklik Etki Doğrulaması',
    detail:
      'Hedeflenen nakit, marj ve yönetişim kazanımlarının kalıcılığı çeyreklik kontrol toplantılarıyla izlenir.',
  },
] as const;

export default function About() {
  return (
    <div>
      {/* Editorial Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold text-pine-700">
                MERİDYEN Danışmanlık
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                Hakkımızda
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                2014’ten bu yana Türkiye’nin önde gelen sanayi, finans, enerji ve
                hizmet gruplarına bağımsız yönetim ve strateji danışmanlığı
                sunuyoruz.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                MERİDYEN’i kurarken temel amacımız, yalnızca sunum dosyaları üreten
                klasik danışmanlık kalıplarının ötesine geçmekti. Bugün İstanbul ve
                Ankara ofislerimizdeki 28 kıdemli danışmanımızla, şirketlerin en
                kritik finansal ve operasyonel dönüm noktalarında ölçülebilir sonuç
                sorumluluğu alıyoruz.
              </p>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={CONSULTING_IMAGES.editorialLounge}
                alt="MERİDYEN Danışmanlık kütüphane ve ortak toplantı odası"
                fallbackTitle="MERİDYEN · Hakkımızda"
                className="aspect-[4/3] w-full rounded-lg border border-line lg:h-full lg:aspect-auto"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-10 lg:grid-cols-4">
            {FIRM_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl font-semibold tabular-nums text-ink sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars & Methodology */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-pine-700">
              Danışmanlık Felsefemiz
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
              Çalışma İlkelerimiz
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {APPROACH_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="rounded-lg border border-line bg-surface p-7"
              >
                <span className="font-display text-2xl font-semibold tabular-nums text-pine-700">
                  {pillar.number}
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 border-t border-line pt-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-pine-700">
                Uygulama Disiplini
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
                Dört Aşamalı Danışmanlık Metodolojimiz
              </h2>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {METHODOLOGY.map((item) => (
                <div
                  key={item.phase}
                  className="rounded-lg border border-line bg-surface p-6"
                >
                  <p className="text-xs font-semibold tabular-nums text-pine-700">
                    {item.phase}
                  </p>
                  <h3 className="mt-3 text-base font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-lg bg-obsidian-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">
                Ortaklarımızla Tanışın
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Sektörünüzde deneyimli uzman ekibimizi inceleyin veya doğrudan ön
                görüşme talep edin.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/ekibimiz"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50"
              >
                <span>Ekibimizi İncele</span>
              </Link>
              <Link
                to="/iletisim"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-pine-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine-600"
              >
                <span>Görüşme Planla</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
