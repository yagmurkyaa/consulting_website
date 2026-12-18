export const CONSULTING_IMAGES = {
  heroAdvisory: '/src/assets/images/meridyen_hero_advisory_1797593948733.jpg',
  editorialLounge: '/src/assets/images/meridyen_editorial_lounge_1797593951017.jpg',
  strategyTable: '/src/assets/images/meridyen_strategy_table_1797593952638.jpg',
  esgArchitecture: '/src/assets/images/meridyen_esg_architecture_1797593950056.jpg',
} as const;

export type PracticeCategory =
  | 'Finansal Strateji'
  | 'Birleşme & Satın Alma'
  | 'Operasyonel Dönüşüm'
  | 'ESG & Sürdürülebilirlik';

export interface PracticeArea {
  id: string;
  number: string;
  title: string;
  category: PracticeCategory;
  summary: string;
  description: string;
  deliverables: string[];
  typicalTimeline: string;
  impactBenchmark: string;
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  sector: string;
  category: PracticeCategory;
  year: string;
  duration: string;
  summary: string;
  situation: string;
  approach: string;
  outcomeHeadline: string;
  outcomeDetails: string[];
  image?: string;
  imageAlt?: string;
}

export interface PartnerProfile {
  id: string;
  name: string;
  role: string;
  practice: PracticeCategory;
  city: 'İstanbul' | 'Ankara';
  experienceYears: string;
  credentials: string;
  bio: string;
  focusAreas: string[];
  initials: string;
}

export interface InsightArticle {
  id: string;
  date: string;
  category: PracticeCategory;
  readTime: string;
  author: string;
  title: string;
  summary: string;
  keyTakeaways: string[];
  body: string[];
}

export interface OfficeLocation {
  id: 'istanbul' | 'ankara';
  city: string;
  district: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export const FIRM_METRICS = [
  {
    value: '180+',
    label: 'Tamamlanan Danışmanlık Programı',
    detail: '2014–2026 döneminde 9 farklı sektörde teslim edilen çalışmalar',
  },
  {
    value: '₺4,8 Milyar',
    label: 'Danışmanlık Verilen İşlem Hacmi',
    detail: 'Birleşme, satın alma ve sermaye yapılandırma işlemleri',
  },
  {
    value: '%92',
    label: 'Tekrar Çalışma Oranı',
    detail: 'İlk program sonrası ikinci faza geçen kurumsal müşteriler',
  },
  {
    value: '28',
    label: 'Kıdemli Danışman ve Ortak',
    detail: 'İstanbul ve Ankara ofislerinde uzman sektör kadrosu',
  },
] as const;

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'finansal-yeniden-yapilandirma',
    number: '01',
    title: 'Finansal Strateji ve Sermaye Yapılandırma',
    category: 'Finansal Strateji',
    summary:
      'Nakit akışı disiplini, bilanço optimizasyonu ve orta vadeli finansman stratejileriyle mali dayanıklılık kuruyoruz.',
    description:
      'Yüksek belirsizlik dönemlerinde şirketlerin işletme sermayesini korumasına, borç vade yapısını optimize etmesine ve sürdürülebilir nakit üretmesine odaklanıyoruz.',
    deliverables: [
      '13 haftalık nakit akışı ve likidite kontrol modeli',
      'Bilanço ve borç yapılandırma senaryo analizi',
      'Birim kârlılık ve fiyatlama mimarisi',
    ],
    typicalTimeline: '8–14 Hafta',
    impactBenchmark: 'İlk 2 çeyrekte %16–%28 işletme sermayesi serbestleşmesi',
    featured: true,
  },
  {
    id: 'birlesme-satin-alma',
    number: '02',
    title: 'Birleşme, Satın Alma (M&A) ve Ön İnceleme',
    category: 'Birleşme & Satın Alma',
    summary:
      'Alıcı ve satıcı tarafında ticari ön inceleme, değerleme ve satın alma sonrası 100 günlük entegrasyon yönetimi.',
    description:
      'Büyüme veya çıkış hedefleyen kurumlar için hedef şirket analizinden kapanış müzakerelerine ve birleşme sonrası sinerji realizasyonuna kadar uçtan uca destek veriyoruz.',
    deliverables: [
      'Ticari ve operasyonel ön inceleme (Commercial Due Diligence)',
      'Sinerji modelleme ve bağımsız değerleme raporu',
      'Satın alma sonrası 100 günlük entegrasyon ofisi',
    ],
    typicalTimeline: '10–20 Hafta',
    impactBenchmark: 'Hedeflenen sinerjilerin ilk yılda %91 oranında gerçekleşmesi',
    featured: true,
  },
  {
    id: 'operasyonel-verimlilik',
    number: '03',
    title: 'Operasyonel Dönüşüm ve Maliyet Yönetimi',
    category: 'Operasyonel Dönüşüm',
    summary:
      'Üretim, tedarik zinciri ve merkez süreçlerindeki darboğazları ortadan kaldırarak kârlı büyümeyi hızlandırıyoruz.',
    description:
      'Saha verilerine dayalı süreç analizleriyle tedarik, envanter, üretim ve genel yönetim giderlerinde kalıcı verimlilik kazanımları oluşturuyoruz.',
    deliverables: [
      'Uçtan uca tedarik zinciri ve satın alma optimizasyonu',
      'Süreç sadeleştirme ve performans yönetim sistemi',
      'Dönüşüm Yönetim Ofisi (TMO) kurulumu ve haftalık takip',
    ],
    typicalTimeline: '12–18 Hafta',
    impactBenchmark: 'FAVÖK marjında ortalama +3,4 puan sürdürülebilir artış',
    featured: true,
  },
  {
    id: 'esg-surdurulebilirlik',
    number: '04',
    title: 'ESG, Karbon Yol Haritası ve Sürdürülebilirlik',
    category: 'ESG & Sürdürülebilirlik',
    summary:
      'AB Yeşil Mutabakatı, SKDM (CBAM) uyumu ve uluslararası yeşil finansman standartlarına hazırlık danışmanlığı.',
    description:
      'İhracat odaklı sanayi ve hizmet şirketlerinin karbon ayak izi ölçümü, TSRS uyumlu sürdürülebilirlik raporlaması ve düşük karbonlu yatırım planlamasını yönetiyoruz.',
    deliverables: [
      'Kapsam 1-2-3 emisyon envanteri ve azaltım yol haritası',
      'SKDM (CBAM) ihracat risk ve maliyet simülasyonu',
      'TSRS / GRI uyumlu kurumsal sürdürülebilirlik raporu',
    ],
    typicalTimeline: '10–16 Hafta',
    impactBenchmark: 'Uluslararası yeşil kredi ve ihracat uyumu için tam hazırlık',
    featured: true,
  },
  {
    id: 'kurumsal-yonetisim',
    number: '05',
    title: 'Aile Şirketleri ve Kurumsal Yönetişim',
    category: 'Operasyonel Dönüşüm',
    summary:
      'Kuşak geçişi planlaması, aile anayasası ve profesyonel yönetim kurulu yapılarının tesisi.',
    description:
      'Büyüyen aile şirketlerinin kurumsallaşma sürecini, ortaklar arası yetki dengesini ve profesyonel yöneticilik geçişini güvenle yapılandırıyoruz.',
    deliverables: [
      'Aile anayasası ve ortaklık yönetişim çerçevesi',
      'Bağımsız yönetim kurulu ve komite yapılandırması',
      'Yönetici performans ve uzun vadeli teşvik modeli',
    ],
    typicalTimeline: '8–12 Hafta',
    impactBenchmark: 'Şeffaf yetki devri ve kurumsal süreklilik güvencesi',
  },
  {
    id: 'pazar-girisi-buyume',
    number: '06',
    title: 'Büyüme Stratejisi ve Yeni Pazar Girişi',
    category: 'Finansal Strateji',
    summary:
      'Yurt içi ve Avrupa pazarlarında yeni ürün, fiyatlama ve ticari kanal genişleme stratejileri.',
    description:
      'Rekabet dinamikleri, müşteri segmentasyonu ve birim ekonomi analizleriyle şirketlerin en yüksek getirili büyüme alanlarına odaklanmasını sağlıyoruz.',
    deliverables: [
      'Avrupa ve MENA pazar fizibilite ve giriş planı',
      'Müşteri segmentasyonu ve kanal kârlılığı analizi',
      '3 yıllık ticari büyüme ve yatırım bütçesi',
    ],
    typicalTimeline: '6–10 Hafta',
    impactBenchmark: 'Yeni pazar girişlerinde ortalama %40 daha kısa başabaş süresi',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'anadolu-sanayi-nakit',
    number: '01',
    title: 'Çok Fabrikalı Sanayi Grubunda İşletme Sermayesi Dönüşümü',
    sector: 'Üretim ve Otomotiv Yan Sanayi',
    category: 'Finansal Strateji',
    year: '2026',
    duration: '14 Hafta',
    summary:
      'Dört üretim tesisinde stok devir hızı, vadeli tahsilat ve finansman yapısının yeniden kurgulanması.',
    situation:
      'Hızlı ihracat büyümesine rağmen yükselen stok seviyeleri ve dengesiz vade yapısı grubun kısa vadeli finansman maliyetini belirgin biçimde artırmıştı.',
    approach:
      'Tüm tesislerde 13 haftalık nakit akışı yönetim disiplini kuruldu, SKU bazlı stok politikası yenilendi ve banka kredi sepeti uzun vadeli ihracat finansmanına taşındı.',
    outcomeHeadline: '₺185M İşletme Sermayesi Serbestleşmesi',
    outcomeDetails: [
      'Ortalama stok tutma süresi 74 günden 51 güne indirildi.',
      'Yıllık net finansman giderinde %21 düşüş sağlandı.',
      'Haftalık nakit görünürlüğü %98 doğrulukla tüm grup şirketlerine yayıldı.',
    ],
    image: CONSULTING_IMAGES.strategyTable,
    imageAlt: 'Finansal strateji çalışma belgeleri ve analiz masası',
  },
  {
    id: 'ege-enerji-esg',
    number: '02',
    title: 'İhracatçı Metal ve Yapı Grubunda SKDM & ESG Yol Haritası',
    sector: 'Yapı Malzemeleri ve İhracat',
    category: 'ESG & Sürdürülebilirlik',
    year: '2026',
    duration: '12 Hafta',
    summary:
      'Avrupa Birliği sınırda karbon düzenlemesine uyum ve yeşil finansman erişimi için kapsamlı dönüşüm programı.',
    situation:
      'Gelirinin %68’ini Avrupa Birliği ülkelerinden elde eden grup, yaklaşan SKDM yükümlülükleri nedeniyle karbon maliyet riskiyle karşı karşıyaydı.',
    approach:
      'Kapsam 1, 2 ve 3 emisyon envanteri uluslararası doğrulama standartlarında oluşturuldu; yenilenebilir enerji yatırımı ve süreç elektrifikasyonu önceliklendirildi.',
    outcomeHeadline: '€32M Yeşil Finansman Onayı ve %29 Emisyon Azaltım Planı',
    outcomeDetails: [
      'AB ithalatçı müşterileri için tam uyumlu SKDM veri raporlama altyapısı kuruldu.',
      'İlk 18 aylık fazda birim ürün karbon yoğunluğu %14 azaltıldı.',
      'Uluslararası kalkınma bankasından düşük maliyetli yeşil dönüşüm kredisi sağlandı.',
    ],
    image: CONSULTING_IMAGES.esgArchitecture,
    imageAlt: 'Sürdürülebilir ticari mimari ve yeşil teras yapısı',
  },
  {
    id: 'marmara-lojistik-ma',
    number: '03',
    title: 'Bölgesel Lojistik Platformunda Satın Alma ve 100 Günlük Entegrasyon',
    sector: 'Lojistik ve Tedarik Zinciri',
    category: 'Birleşme & Satın Alma',
    year: '2025',
    duration: '16 Hafta',
    summary:
      'İki orta ölçekli taşımacılık şirketinin tek çatı altında birleşmesi, ticari ön inceleme ve filo sinerjisi.',
    situation:
      'Stratejik satın alma sonrası iki şirketin farklı ERP altyapıları, çakışan depo hatları ve ayrı satış organizasyonları beklenen kârlılığı geciktiriyordu.',
    approach:
      'Kapanış öncesi ticari ön inceleme tamamlandı, kapanış günü itibarıyla 100 Günlük Entegrasyon Ofisi devreye alınarak rota, depo ve satın alma süreçleri birleştirildi.',
    outcomeHeadline: '+4,1 Puan FAVÖK Marjı Artışı',
    outcomeDetails: [
      'İlk 100 günde planlanan maliyet sinerjilerinin %94’ü realize edildi.',
      'Birleşik filo doluluk oranı %76’dan %89 seviyesine yükseldi.',
      'Kilit müşteri kaybı olmadan tüm kurumsal sözleşmeler tek platforma aktarıldı.',
    ],
    image: CONSULTING_IMAGES.editorialLounge,
    imageAlt: 'MERİDYEN Danışmanlık yönetici toplantı ve strateji kütüphanesi',
  },
  {
    id: 'perakende-operasyon',
    number: '04',
    title: 'Ulusal Perakende Zincirinde Kategori Kârlılığı ve Tedarik Dönüşümü',
    sector: 'Perakende ve Tüketici Ürünleri',
    category: 'Operasyonel Dönüşüm',
    year: '2025',
    duration: '15 Hafta',
    summary:
      '140 mağazalık ağda satın alma şartları, mağaza içi stok planlaması ve merkezi gider optimizasyonu.',
    situation:
      'Artan kira ve lojistik maliyetleri mağaza bazlı kârlılık farklarını büyütmüş, kampanya yönetimi marj aşınmasına yol açmaya başlamıştı.',
    approach:
      'Mağaza kümeleme analiziyle bölgesel ürün karması yeniden tasarlandı, ana tedarikçi sözleşmeleri yeniden müzakere edildi ve haftalık brüt marj takip paneli kuruldu.',
    outcomeHeadline: '+%19 Mağaza Bazlı Faaliyet Kârı',
    outcomeDetails: [
      'Kârsız promosyon oranı 6 ayda %35 azaltıldı.',
      'Merkezi satın alma maliyetlerinde yıllık %6,8 kalıcı tasarruf sağlandı.',
      'Bölge müdürlükleri için standart haftalık performans ritmi oluşturuldu.',
    ],
  },
];

export const PARTNERS: PartnerProfile[] = [
  {
    id: 'dr-selim-aksoy',
    name: 'Dr. Selim Aksoy',
    role: 'Yönetici Ortak',
    practice: 'Finansal Strateji',
    city: 'İstanbul',
    experienceYears: '21 Yıl Deneyim',
    credentials: 'Boğaziçi Üniversitesi · LSE Finans Doktorası',
    bio: 'Türkiye ve Avrupa’da 60’ın üzerinde sermaye yapılandırma, kurumsal finansman ve büyüme stratejisi programına liderlik etti.',
    focusAreas: ['Sermaye Yapılandırma', 'Yönetim Kurulu Danışmanlığı', 'Büyüme Stratejisi'],
    initials: 'SA',
  },
  {
    id: 'zeynep-karaca',
    name: 'Zeynep Karaca',
    role: 'Kıdemli Ortak',
    practice: 'Birleşme & Satın Alma',
    city: 'İstanbul',
    experienceYears: '17 Yıl Deneyim',
    credentials: 'ODTÜ Endüstri Mühendisliği · INSEAD MBA',
    bio: 'Özel sermaye fonları ve sanayi grupları için ticari ön inceleme, şirket değerleme ve birleşme sonrası entegrasyon projelerini yönetiyor.',
    focusAreas: ['Commercial Due Diligence', '100 Günlük Entegrasyon', 'Portföy Değer Artışı'],
    initials: 'ZK',
  },
  {
    id: 'hakan-yilmaz',
    name: 'Hakan Yılmaz',
    role: 'Ortak',
    practice: 'Operasyonel Dönüşüm',
    city: 'Ankara',
    experienceYears: '16 Yıl Deneyim',
    credentials: 'İTÜ Makine Mühendisliği · Koç Üniversitesi EMBA',
    bio: 'Üretim, enerji ve lojistik sektörlerinde tedarik zinciri dönüşümü, yalın operasyon ve maliyet optimizasyonu uygulamalarına odaklanıyor.',
    focusAreas: ['Tedarik Zinciri', 'Maliyet Optimizasyonu', 'Dönüşüm Yönetim Ofisi'],
    initials: 'HY',
  },
  {
    id: 'elif-demirel',
    name: 'Elif Demirel',
    role: 'Ortak',
    practice: 'ESG & Sürdürülebilirlik',
    city: 'İstanbul',
    experienceYears: '14 Yıl Deneyim',
    credentials: 'Sabancı Üniversitesi · ETH Zürich Sürdürülebilir Sistemler',
    bio: 'İhracatçı sanayi kuruluşlarının AB Yeşil Mutabakatı, SKDM uyumu ve sürdürülebilir finansman dönüşümlerine liderlik ediyor.',
    focusAreas: ['SKDM (CBAM) Uyumu', 'TSRS Raporlama', 'Yeşil Finansman'],
    initials: 'ED',
  },
  {
    id: 'emre-turan',
    name: 'Emre Turan',
    role: 'Direktör',
    practice: 'Finansal Strateji',
    city: 'Ankara',
    experienceYears: '13 Yıl Deneyim',
    credentials: 'Bilkent Üniversitesi Ekonomi · CFA',
    bio: 'Kamu-özel iş birliği projeleri, nakit akışı modelleme ve grup şirketlerinde performans bütçeleme sistemleri üzerine uzmanlaşıyor.',
    focusAreas: ['Nakit Akışı Modelleme', 'Fizibilite', 'Yatırım Değerlendirme'],
    initials: 'ET',
  },
  {
    id: 'melis-ozkan',
    name: 'Melis Özkan',
    role: 'Direktör',
    practice: 'Operasyonel Dönüşüm',
    city: 'İstanbul',
    experienceYears: '12 Yıl Deneyim',
    credentials: 'Galatasaray Üniversitesi İşletme · SHRM-SCP',
    bio: 'Aile şirketlerinde kurumsallaşma, aile anayasası tasarımı, üst düzey organizasyon mimarisi ve kuşak geçişi programlarını yürütüyor.',
    focusAreas: ['Aile Anayasası', 'Kurumsal Yönetişim', 'Organizasyon Tasarımı'],
    initials: 'MÖ',
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'skdm-2026-sanayi-rehberi',
    date: '14 Aralık 2026',
    category: 'ESG & Sürdürülebilirlik',
    readTime: '6 dk okuma',
    author: 'Elif Demirel',
    title: 'AB Sınırda Karbon Düzenlemesi (SKDM) 2026: İhracatçılar İçin Maliyet ve Rekabet Rehberi',
    summary:
      'Mali yükümlülük dönemine giren SKDM kapsamında Türk sanayi şirketlerinin veri doğruluğu, emisyon azaltımı ve fiyatlama stratejileri nasıl şekillenmeli?',
    keyTakeaways: [
      'Varsayılan emisyon değerleri yerine tesis bazlı doğrulanmış veri kullanmak karbon maliyetini %18–%35 düşürebiliyor.',
      'Tedarik zincirindeki öncül madde emisyonları toplam SKDM yükünün ortalama %60’ını oluşturuyor.',
      'Yeşil finansman hatları, enerji verimliliği yatırımlarının geri ödeme süresini 2 yıl kısaltıyor.',
    ],
    body: [
      'Avrupa Birliği’nin Sınırda Karbon Düzenleme Mekanizması (SKDM), 2026 itibarıyla yalnızca bir raporlama başlığı olmaktan çıkıp doğrudan ihracat kârlılığını belirleyen bir finansal parametreye dönüştü.',
      'Demir-çelik, alüminyum, çimento ve gübre başta olmak üzere yüksek emisyon yoğunluklu sektörlerde faaliyet gösteren şirketlerin, yalnızca kendi tesis verilerini değil, alt tedarikçilerinden gelen gömülü emisyonları da denetlenebilir biçimde belgelemeleri gerekiyor.',
      'MERİDYEN olarak yürüttüğümüz saha çalışmalarında, erken aşamada doğrulanmış emisyon altyapısını kuran firmaların Avrupalı alıcılarla çok yıllı tedarik anlaşmalarında belirgin fiyatlama avantajı elde ettiğini gözlemliyoruz.',
    ],
  },
  {
    id: 'yuksek-faiz-doneminde-nakit-disiplini',
    date: '02 Aralık 2026',
    category: 'Finansal Strateji',
    readTime: '5 dk okuma',
    author: 'Dr. Selim Aksoy',
    title: 'Sıkı Finansal Koşullarda İşletme Sermayesi: 13 Haftalık Nakit Disiplini',
    summary:
      'Bilanço büyümesinden ziyade nakit dönüşüm süresini merkeze alan şirketler, dalgalı dönemlerde yatırım fırsatlarını nasıl koruyor?',
    keyTakeaways: [
      'Ciro büyümesinin stok ve alacak artışıyla finanse edildiği yapılarda kârlılık yanıltıcı olabilir.',
      'Haftalık bazda izlenen 13 haftalık nakit tahmini, beklenmedik likidite sıkışmalarını ortalama 6 hafta önceden görünür kılar.',
      'Vade ve iskonto politikalarının satış teşvik sistemine bağlanması tahsilat süresini ilk çeyrekte kısaltır.',
    ],
    body: [
      'Finansman maliyetlerinin yüksek seyrettiği dönemlerde şirketlerin rekabet avantajı yalnızca gelir tablosundaki satış büyümesiyle değil, bu satışın kaç günde nakde dönüştüğüyle belirlenir.',
      'Geleneksel aylık muhasebe kapanışları, nakit akışındaki bozulmaları çoğu zaman müdahale alanı daraldıktan sonra gösterir. 13 haftalık yuvarlanan nakit akışı modeli ise satın alma, tahsilat ve borç itfa takvimini her hafta tek ekranda hizalar.',
      'Yönetim kurullarının satış ekiplerini yalnızca ciro üzerinden değil, nakit düzeltmeli brüt kâr üzerinden değerlendirmeye başlaması bilanço sağlığını hızla güçlendirir.',
    ],
  },
  {
    id: 'satin-alma-sonrasi-100-gun',
    date: '19 Kasım 2026',
    category: 'Birleşme & Satın Alma',
    readTime: '5 dk okuma',
    author: 'Zeynep Karaca',
    title: 'Satın Alma Sonrası İlk 100 Gün: Kağıt Üzerindeki Sinerjiyi Sahada Gerçekleştirmek',
    summary:
      'M&A işlemlerinin yarısından fazlası değerleme hatasından değil, kapanış sonrası entegrasyon hızındaki yavaşlıktan dolayı hedeflenen değere ulaşamıyor.',
    keyTakeaways: [
      'Entegrasyon planlaması imza gününde değil, ön inceleme (due diligence) fazında başlamalıdır.',
      'İlk 30 günde müşteri ve kilit çalışan iletişiminin netleştirilmesi değer kaybını önler.',
      'Bağımsız bir Entegrasyon Yönetim Ofisi, günlük operasyonu aksatmadan sinerji takibini mümkün kılar.',
    ],
    body: [
      'Birleşme ve satın alma süreçlerinde ekiplerin tüm enerjisi çoğu zaman değerleme, sözleşme müzakereleri ve kapanış işlemlerine harcanır. Oysa işlemin gerçek finansal başarısı imzadan sonraki ilk 100 günde şekillenir.',
      'Kültürel uyumsuzluk, belirsiz raporlama hatları ve geciken sistem birleşmeleri, hem müşterilerde hem de kritik yeteneklerde erken aşamada güven kaybına yol açabilir.',
      'Disiplinli bir 100 Günlük Entegrasyon Programı; ticari sürekliliği korurken satın alma, lojistik ve finansal raporlama sinerjilerini haftalık kilometre taşlarına bağlar.',
    ],
  },
  {
    id: 'aile-sirketlerinde-kusak-gecisi',
    date: '06 Kasım 2026',
    category: 'Operasyonel Dönüşüm',
    readTime: '4 dk okuma',
    author: 'Melis Özkan',
    title: 'Aile Şirketlerinde İkinci ve Üçüncü Kuşağa Geçiş: Aile Anayasasının Ötesi',
    summary:
      'Yazılı bir aile anayasası tek başına yeterli değil; yaşayan yönetim kurulu pratikleri ve ölçülebilir yetki devri nasıl kurulur?',
    keyTakeaways: [
      'Mülkiyet hakları ile icra sorumluluklarının ayrıştırılması çatışma riskini önemli ölçüde azaltır.',
      'En az iki bağımsız yönetim kurulu üyesi, stratejik kararlarda objektifliği ve kurumsal hafızayı güçlendirir.',
      'Gelecek nesil üyeler için şeffaf kurum içi veya kurum dışı deneyim kriterleri önceden tanımlanmalıdır.',
    ],
    body: [
      'Türkiye ekonomisinin omurgasını oluşturan aile şirketlerinin en kritik sınavı, kurucu nesilden sonraki kuşaklara sağlıklı geçiş yapabilmektir.',
      'Birçok kurumda aile anayasası hazırlanmasına rağmen günlük karar mekanizmaları eski alışkanlıklarla yürümeye devam eder. Kalıcı kurumsallaşma, anayasanın yönetim kurulu gündemine, bütçe onay yetkilerine ve profesyonel yönetici performans sistemine somut biçimde yansıtılmasıyla gerçekleşir.',
      'Düzenli işleyen bir yönetim kurulu ritmi, hem aile içi uyumu korur hem de bankalar, yatırımcılar ve uluslararası iş ortakları nezdinde kurum değerini yükseltir.',
    ],
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    id: 'istanbul',
    city: 'İstanbul',
    district: 'Maslak · Merkez Ofis',
    address: 'Büyükdere Cad. No: 255, Nurol Plaza Kat: 14, Maslak, İstanbul',
    phone: '+90 212 340 18 00',
    email: 'istanbul@meridyendanismanlik.com',
    hours: 'Pazartesi – Cuma · 08:30 – 18:30',
  },
  {
    id: 'ankara',
    city: 'Ankara',
    district: 'Çankaya · Bölge Ofisi',
    address: 'Turan Güneş Bulvarı No: 42, Kat: 7, Çankaya, Ankara',
    phone: '+90 312 490 24 00',
    email: 'ankara@meridyendanismanlik.com',
    hours: 'Pazartesi – Cuma · 09:00 – 18:00',
  },
];

export interface EstimatorResult {
  duration: string;
  teamStructure: string;
  expectedOutcome: string;
  keyOutputs: string[];
}

export type CompanyScale = 'orta' | 'buyuk' | 'holding';

export function calculateAdvisoryScope(
  practice: PracticeCategory,
  scale: CompanyScale
): EstimatorResult {
  const scaleMultiplier: Record<
    CompanyScale,
    { weeksOffset: number; team: string }
  > = {
    orta: {
      weeksOffset: 0,
      team: '1 Ortak + 2 Kıdemli Danışman',
    },
    buyuk: {
      weeksOffset: 4,
      team: '1 Yönetici Ortak + 3 Kıdemli Danışman + 1 Analist',
    },
    holding: {
      weeksOffset: 8,
      team: '2 Ortak + 4 Kıdemli Danışman + Çok İştirakli PMO Ekibi',
    },
  };

  const baseConfig: Record<
    PracticeCategory,
    { baseWeeks: number; outcome: string; outputs: string[] }
  > = {
    'Finansal Strateji': {
      baseWeeks: 8,
      outcome: 'İşletme sermayesinde %15–%25 arası nakit serbestleşmesi ve net bilanço görünürlüğü',
      outputs: [
        '13 haftalık nakit akışı ve likidite kontrol modeli',
        'Borç vade ve finansman maliyeti optimizasyon planı',
        'Yönetim kurulu finansal KPI raporlama paketi',
      ],
    },
    'Birleşme & Satın Alma': {
      baseWeeks: 10,
      outcome: 'Bağımsız değerleme güvencesi ve kapanış sonrası 100 günlük sinerji planı',
      outputs: [
        'Ticari ve operasyonel ön inceleme (Due Diligence) raporu',
        'Sinerji değerleme ve kapanış risk matrisi',
        'Satın alma sonrası 100 günlük entegrasyon yol haritası',
      ],
    },
    'Operasyonel Dönüşüm': {
      baseWeeks: 12,
      outcome: 'FAVÖK marjında +2,5 ile +4,5 puan arası sürdürülebilir verimlilik artışı',
      outputs: [
        'Süreç ve tedarik zinciri darboğaz tanı raporu',
        'Maliyet optimizasyonu ve organizasyon yetki matrisi',
        'Haftalık takip edilen Dönüşüm Yönetim Ofisi (TMO)',
      ],
    },
    'ESG & Sürdürülebilirlik': {
      baseWeeks: 10,
      outcome: 'AB SKDM (CBAM) uyumu, TSRS raporlaması ve yeşil finansman hazırlığı',
      outputs: [
        'Kapsam 1-2-3 karbon ayak izi envanteri',
        'SKDM ihracat maliyet simülasyonu ve azaltım planı',
        'TSRS / GRI uyumlu kurumsal sürdürülebilirlik raporu',
      ],
    },
  };

  const base = baseConfig[practice];
  const scaleData = scaleMultiplier[scale];
  const minWeeks = base.baseWeeks + scaleData.weeksOffset;
  const maxWeeks = minWeeks + 4;

  return {
    duration: `${minWeeks}–${maxWeeks} Hafta`,
    teamStructure: scaleData.team,
    expectedOutcome: base.outcome,
    keyOutputs: base.outputs,
  };
}
