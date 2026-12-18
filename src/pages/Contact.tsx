import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
} from 'lucide-react';
import { OFFICES, type OfficeLocation } from '../data/consultingData';

interface ConsultationForm {
  name: string;
  email: string;
  company: string;
  title: string;
  topic: string;
  partner: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ConsultationForm, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [selectedOfficeId, setSelectedOfficeId] =
    useState<OfficeLocation['id']>('istanbul');
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const [values, setValues] = useState<ConsultationForm>({
    name: '',
    email: '',
    company: '',
    title: '',
    topic: searchParams.get('konu') ?? '',
    partner: searchParams.get('danisman') ?? '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<ConsultationForm | null>(null);

  const activeOffice =
    OFFICES.find((office) => office.id === selectedOfficeId) ?? OFFICES[0];

  useEffect(() => {
    const konu = searchParams.get('konu');
    const danisman = searchParams.get('danisman');
    if (konu || danisman) {
      setValues((prev) => ({
        ...prev,
        topic: konu ?? prev.topic,
        partner: danisman ?? prev.partner,
      }));
      setSubmitted(null);
    }
  }, [searchParams]);

  function handleChange(field: keyof ConsultationForm, nextValue: string) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  }

  function validate(form: ConsultationForm): FormErrors {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Lütfen adınızı ve soyadınızı girin.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Lütfen geçerli bir kurumsal e-posta adresi girin.';
    }
    if (form.company.trim().length < 2) {
      nextErrors.company = 'Lütfen kurum veya şirket adınızı belirtin.';
    }
    if (form.topic.trim().length < 3) {
      nextErrors.topic = 'Lütfen danışmanlık konusunu belirtin.';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message =
        'Ön değerlendirme için lütfen en az 15 karakterlik kısa özet yazın.';
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted({
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      title: values.title.trim(),
      topic: values.topic.trim(),
      partner: values.partner.trim(),
      message: values.message.trim(),
    });
    setValues({
      name: '',
      email: '',
      company: '',
      title: '',
      topic: '',
      partner: '',
      message: '',
    });
    setErrors({});
  }

  async function handleCopy(key: 'email' | 'phone', value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  }

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-xs font-semibold text-pine-700">
            Gizlilik Güvenceli Ön Değerlendirme
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            İletişim ve Görüşme Talebi
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Tüm ön görüşme talepleri gizlilik ilkesi kapsamında yalnızca ilgili
            yönetici ortaklarımız tarafından incelenir ve 1 iş günü içinde dönüş
            sağlanır.
          </p>
        </div>
      </section>

      {/* Contact Body */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Office Selector Panel */}
            <aside className="rounded-lg bg-obsidian-900 p-8 text-white lg:col-span-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-semibold text-white">
                  Ofislerimiz
                </h2>
                <div
                  role="tablist"
                  aria-label="Ofis seçimi"
                  className="inline-flex rounded-md border border-white/15 bg-obsidian-950 p-1"
                >
                  {OFFICES.map((office) => {
                    const active = office.id === selectedOfficeId;
                    return (
                      <button
                        key={office.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedOfficeId(office.id)}
                        className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-pine-700 text-white'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {office.city}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-pine-100">
                {activeOffice.district}
              </p>

              <dl className="mt-7 space-y-6 border-t border-white/15 pt-6 text-sm">
                <div>
                  <dt className="text-xs font-medium text-slate-400">Adres</dt>
                  <dd className="mt-1.5 leading-relaxed text-slate-200">
                    {activeOffice.address}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-400">E-posta</dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${activeOffice.email}`}
                      className="truncate font-medium text-white transition-colors hover:text-pine-100"
                    >
                      {activeOffice.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', activeOffice.email)}
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-white/15 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-pine-600 hover:text-white"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyala</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-400">Telefon</dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-3">
                    <a
                      href={`tel:${activeOffice.phone.replace(/\s+/g, '')}`}
                      className="font-medium tabular-nums text-white transition-colors hover:text-pine-100"
                    >
                      {activeOffice.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', activeOffice.phone)}
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-white/15 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-pine-600 hover:text-white"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyala</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-400">
                    Çalışma Saatleri
                  </dt>
                  <dd className="mt-1.5 text-slate-200">{activeOffice.hours}</dd>
                </div>
              </dl>
            </aside>

            {/* Consultation Intake Form */}
            <div className="rounded-lg border border-line bg-surface p-8 lg:col-span-7">
              {submitted ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex items-center gap-3 text-pine-700">
                    <CheckCircle2
                      className="h-6 w-6 shrink-0"
                      aria-hidden="true"
                    />
                    <h2 className="font-display text-2xl font-semibold text-ink">
                      Görüşme Talebiniz Alındı
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    Teşekkür ederiz, {submitted.name}. Talebiniz{' '}
                    {activeOffice.city} ofisimizdeki ilgili uzmanlık ortağına
                    iletildi. En geç 1 iş günü içinde{' '}
                    <span className="font-semibold text-ink">
                      {submitted.email}
                    </span>{' '}
                    adresinden dönüş sağlayacağız.
                  </p>

                  <div className="mt-6 space-y-2 rounded-md border border-line bg-canvas p-5 text-sm">
                    <p className="text-xs font-semibold text-ink-muted">
                      Talep Özeti
                    </p>
                    <p className="font-semibold text-ink">
                      Konu: {submitted.topic}
                    </p>
                    <p className="text-xs text-ink-muted">
                      Kurum: {submitted.company}
                      {submitted.title ? ` · ${submitted.title}` : ''}
                    </p>
                    {submitted.partner && (
                      <p className="text-xs text-pine-700">
                        Talep Edilen Danışman: {submitted.partner}
                      </p>
                    )}
                    <p className="pt-1 text-ink-muted">{submitted.message}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-6 rounded-md bg-obsidian-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-obsidian-800"
                  >
                    Yeni Talep Oluştur
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-ink">
                      Ön Görüşme Talep Formu
                    </h2>
                    <p className="mt-1 text-sm text-ink-muted">
                      Kurumunuzun gündemindeki konuyu kısaca paylaşın; ilgili
                      ortağımız sizinle doğrudan iletişime geçsin.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="intake-name"
                        className="block text-xs font-semibold text-ink"
                      >
                        Adınız Soyadınız *
                      </label>
                      <input
                        id="intake-name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Örn. Deniz Arslan"
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 ${
                          errors.name
                            ? 'border-red-600'
                            : 'border-line focus:border-pine-700'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="intake-email"
                        className="block text-xs font-semibold text-ink"
                      >
                        Kurumsal E-posta *
                      </label>
                      <input
                        id="intake-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="ad.soyad@sirketiniz.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 ${
                          errors.email
                            ? 'border-red-600'
                            : 'border-line focus:border-pine-700'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="intake-company"
                        className="block text-xs font-semibold text-ink"
                      >
                        Kurum / Şirket Adı *
                      </label>
                      <input
                        id="intake-company"
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={(e) =>
                          handleChange('company', e.target.value)
                        }
                        placeholder="Şirketinizin adı"
                        aria-invalid={Boolean(errors.company)}
                        className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 ${
                          errors.company
                            ? 'border-red-600'
                            : 'border-line focus:border-pine-700'
                        }`}
                      />
                      {errors.company && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.company}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="intake-title"
                        className="block text-xs font-semibold text-ink"
                      >
                        Göreviniz (Opsiyonel)
                      </label>
                      <input
                        id="intake-title"
                        type="text"
                        autoComplete="organization-title"
                        value={values.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        placeholder="Örn. CFO / Genel Müdür"
                        className="mt-1.5 w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-pine-700"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="intake-topic"
                        className="block text-xs font-semibold text-ink"
                      >
                        Danışmanlık Konusu *
                      </label>
                      <input
                        id="intake-topic"
                        type="text"
                        value={values.topic}
                        onChange={(e) => handleChange('topic', e.target.value)}
                        placeholder="Örn. Finansal Strateji / M&A"
                        aria-invalid={Boolean(errors.topic)}
                        className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 ${
                          errors.topic
                            ? 'border-red-600'
                            : 'border-line focus:border-pine-700'
                        }`}
                      />
                      {errors.topic && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.topic}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="intake-partner"
                        className="block text-xs font-semibold text-ink"
                      >
                        Tercih Edilen Ortak (Opsiyonel)
                      </label>
                      <input
                        id="intake-partner"
                        type="text"
                        value={values.partner}
                        onChange={(e) =>
                          handleChange('partner', e.target.value)
                        }
                        placeholder="İlgili uzmanlık ortağı atanır"
                        className="mt-1.5 w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-pine-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="intake-message"
                      className="block text-xs font-semibold text-ink"
                    >
                      Kısa Değerlendirme Notu *
                    </label>
                    <textarea
                      id="intake-message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Proje kapsamınız, zaman planınız veya öncelikli hedefleriniz hakkında kısa bilgi paylaşın..."
                      aria-invalid={Boolean(errors.message)}
                      className={`mt-1.5 w-full resize-y rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 ${
                        errors.message
                          ? 'border-red-600'
                          : 'border-line focus:border-pine-700'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-pine-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-pine-800 sm:w-auto"
                  >
                    <span>Ön Görüşme Talebi Gönder</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
