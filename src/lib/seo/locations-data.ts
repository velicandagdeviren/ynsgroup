export interface LocationData {
  slug: string;
  name: string; // Bahçelievler
  metaTitle: string;
  metaDesc: string;
  intro: string;
  area: string; // neighborhood/area details
  problems: string;
  neighborhoods: string[]; // sub-mahalleler
  whyHere: { title: string; desc: string }[];
  services: string[]; // top services in this area
  localFaqs: { q: string; a: string }[];
  travelTime?: string;
}

export const locations: LocationData[] = [
  {
    slug: "bahcelievler-bocek-ilaclama",
    name: "Bahçelievler",
    metaTitle: "Bahçelievler Böcek İlaçlama | 7/24 Garantili | YNS Group",
    metaDesc:
      "Bahçelievler böcek ilaçlama hizmeti. Hamamböceği, fare, tahtakurusu için aynı gün servis. Yazılı garanti. 0542 429 46 34",
    intro:
      "Bahçelievler, İstanbul Avrupa yakasının yoğun nüfuslu, eski yapı stokunun fazla olduğu bir ilçesidir. YNS Group, Bahçelievler merkezli ofisi sayesinde tüm mahallelere 30 dakika içinde ulaşır. Apartman, daire, restoran, market ve ofis için profesyonel haşere kontrolü sunuyoruz.",
    area: "Bahçelievler; eski apartman stoku, çarşı yoğunluğu ve restoran/kafe sayısının fazlalığı nedeniyle hamamböceği ve fare şikayetlerinin sık görüldüğü bir bölgedir. Ortak kanalizasyon hatları ve çöp odaları, daireler arası bulaşa neden olabilir. Bu nedenle Bahçelievler'de daire bazlı uygulama yerine apartman + daire kombine çözümler çok daha kalıcı sonuç verir.",
    problems:
      "Bahçelievler'de en sık karşılaştığımız sorunlar; mutfaklarda hamamböceği, bodrum ve çöp odalarında fare, bahçeli evlerde karınca ve pire, sıcak aylarda eşek arısı yuvalarıdır. Tahtakurusu ihbarları, özellikle ikinci el mobilya alımı sonrası artmaktadır.",
    neighborhoods: [
      "Siyavuşpaşa",
      "Yenibosna",
      "Soğanlı",
      "Çobançeşme",
      "Bahçelievler",
      "Cumhuriyet",
      "Şirinevler",
      "Hürriyet",
      "Kocasinan",
      "Zafer",
      "Fevzi Çakmak",
    ],
    whyHere: [
      {
        title: "30 dakikada kapınızda",
        desc: "Siyavuşpaşa'daki ofisimizden tüm Bahçelievler mahallelerine hızlı erişim.",
      },
      {
        title: "Bölge bilgisi",
        desc: "Yıllardır aynı bölgede çalışmamızın getirdiği saha hakimiyeti.",
      },
      {
        title: "Apartman referansları",
        desc: "Bahçelievler'deki onlarca apartmana düzenli hizmet veriyoruz.",
      },
      { title: "Aynı gün servis", desc: "Acil ihbarlara çoğu zaman aynı gün müdahale." },
    ],
    services: [
      "hamambocegi-ilaclama",
      "fare-ilaclama",
      "tahtakurusu-ilaclama",
      "apartman-ilaclama",
      "isyeri-ilaclama",
    ],
    localFaqs: [
      {
        q: "Bahçelievler için ekstra ulaşım ücreti var mı?",
        a: "Hayır, Bahçelievler tüm mahalleleri için ulaşım ücreti alınmaz.",
      },
      {
        q: "Aynı gün gelebilir misiniz?",
        a: "Müsaitlik durumuna göre acil ihbarlara aynı gün, en geç ertesi gün müdahale ediyoruz.",
      },
      {
        q: "Bahçelievler'deki hangi apartmanlara hizmet veriyorsunuz?",
        a: "Müşteri gizliliği gereği isim paylaşamıyoruz ancak Siyavuşpaşa, Şirinevler, Yenibosna ve Cumhuriyet mahallelerinde aktif onlarca apartman müşterimiz mevcut.",
      },
    ],
    travelTime: "10-30 dakika",
  },
  {
    slug: "bakirkoy-bocek-ilaclama",
    name: "Bakırköy",
    metaTitle: "Bakırköy Böcek İlaçlama | Profesyonel Çözüm | YNS Group",
    metaDesc:
      "Bakırköy'de hamamböceği, fare, tahtakurusu ilaçlama. Apartman, daire, restoran. Aynı gün servis. 0542 429 46 34",
    intro:
      "Bakırköy, İstanbul'un en köklü ilçelerinden biridir. Sahil, çarşı yoğunluğu ve karışık yapı stoku nedeniyle çeşitli haşere sorunları görülür. YNS Group, Bakırköy'ün tüm mahallelerine hızlı ve garantili hizmet sunar.",
    area: "Bakırköy; restoran, kafe ve mağaza yoğunluğu nedeniyle iş yeri ilaçlama talebinin yüksek olduğu bir ilçedir. Sahil bandı ve Florya çevresindeki bahçeli yapılarda karınca ve arı yuvası, çarşı/sahil restoranlarında ise fare-hamamböceği şikayetleri öne çıkar.",
    problems:
      "Bakırköy'de en sık raporlanan sorunlar; restoran ve sahil işletmelerinde fare-hamamböceği, sahil yapılarında nem kaynaklı karınca, sıcak aylarda Florya/Yeşilyurt bahçelerinde eşek arısı yuvalarıdır.",
    neighborhoods: [
      "Ataköy",
      "Yeşilyurt",
      "Yeşilköy",
      "Florya",
      "Şenlikköy",
      "Basınköy",
      "Cevizlik",
      "Kartaltepe",
      "Osmaniye",
      "Sakızağacı",
      "Yenimahalle",
      "Zeytinlik",
      "Zuhuratbaba",
    ],
    whyHere: [
      { title: "Bakırköy'de aktif servis", desc: "Komşu ilçede ofisimiz olduğundan hızlı ulaşım." },
      {
        title: "Restoran tecrübesi",
        desc: "Bakırköy çarşısı ve sahildeki onlarca işletmeye hizmet.",
      },
      { title: "Aynı gün servis", desc: "Acil durumda öncelikli müdahale." },
    ],
    services: [
      "isyeri-ilaclama",
      "fare-ilaclama",
      "hamambocegi-ilaclama",
      "ari-yuvasi-temizleme",
      "apartman-ilaclama",
    ],
    localFaqs: [
      {
        q: "Florya / Yeşilköy bölgesine geliyor musunuz?",
        a: "Evet, tüm Bakırköy mahallelerine ulaşım ücretsizdir.",
      },
      {
        q: "Sahildeki restoranıma mesai dışı uygulama yapar mısınız?",
        a: "Evet, restoran ve kafeler için gece veya erken sabah uygulama planlıyoruz.",
      },
    ],
    travelTime: "15-25 dakika",
  },
  {
    slug: "bagcilar-bocek-ilaclama",
    name: "Bağcılar",
    metaTitle: "Bağcılar Böcek İlaçlama | Garantili | YNS Group",
    metaDesc:
      "Bağcılar'da apartman, daire, sanayi sitesi için profesyonel ilaçlama. Hamamböceği, fare, tahtakurusu. 0542 429 46 34",
    intro:
      "Bağcılar, yoğun yerleşim ve sanayi yapısı nedeniyle haşere kontrolünde özel ilgi gerektiren bir ilçedir. YNS Group, Bağcılar'da apartman, daire ve sanayi sitelerine bölge bilgisiyle hizmet vermektedir.",
    area: "Bağcılar; yüksek nüfus yoğunluğu, eski apartman stoku ve sanayi sitelerinin varlığı ile bilinir. Apartman bazlı uygulamalar Bağcılar'da kalıcı çözüm için kritiktir.",
    problems:
      "En sık talep edilen hizmetler; hamamböceği, fare ve apartman bazlı toplu uygulamalardır. Sanayi sitelerinde fare/güvercin kontrolü, depo alanlarında entegre haşere yönetimi yapılır.",
    neighborhoods: [
      "Kemalpaşa",
      "Yıldıztepe",
      "Demirkapı",
      "Mahmutbey",
      "Kirazlı",
      "Bağlar",
      "Yenimahalle",
      "Fevzi Çakmak",
      "Hürriyet",
      "Yavuz Selim",
      "Çınar",
      "Güneşli",
      "Göztepe",
      "Sancaktepe",
      "100. Yıl",
    ],
    whyHere: [
      { title: "Komşu ilçede ofis", desc: "Bahçelievler ofisimizden Bağcılar'a kısa ulaşım." },
      { title: "Apartman programları", desc: "Yönetici dostu yıllık sözleşmeler." },
      { title: "Sanayi tesis tecrübesi", desc: "Sanayi sitesi haşere kontrolünde uzman." },
    ],
    services: ["hamambocegi-ilaclama", "fare-ilaclama", "apartman-ilaclama", "fabrika-ilaclama"],
    localFaqs: [
      {
        q: "Sanayi sitesi içindeki dükkanıma hizmet veriyor musunuz?",
        a: "Evet, sanayi sitelerine düzenli ve sözleşmeli hizmet sunuyoruz.",
      },
      {
        q: "Bağcılar tüm mahalleleri için fiyat aynı mı?",
        a: "Standart konut için sabit paketlerimiz vardır; m² bazlı uygulamalarda mahalle farkı yoktur.",
      },
    ],
    travelTime: "15-25 dakika",
  },
  {
    slug: "kucukcekmece-bocek-ilaclama",
    name: "Küçükçekmece",
    metaTitle: "Küçükçekmece Böcek İlaçlama | YNS Group",
    metaDesc:
      "Küçükçekmece'de profesyonel böcek ilaçlama. Halkalı, Sefaköy, İkitelli bölgelerine hızlı servis. 0542 429 46 34",
    intro:
      "Küçükçekmece, geniş yüzölçümü ve karışık yapı stoku ile İstanbul'un büyük ilçelerinden biridir. YNS Group, Halkalı'dan Sefaköy'e, İkitelli'den Cennet Mahallesi'ne kadar tüm bölgeye hizmet verir.",
    area: "Küçükçekmece; konut, sanayi (İkitelli OSB) ve ticaret alanlarının iç içe geçtiği bir ilçedir. Hem büyük rezidans projelerine hem de eski apartman bloklarına yönelik farklı protokoller uygularız.",
    problems:
      "Halkalı ve Sefaköy çevresindeki apartman bloklarında hamamböceği-fare şikayetleri, İkitelli OSB'de depo ve üretim alanlarında entegre haşere yönetimi sık talep edilir.",
    neighborhoods: [
      "Halkalı",
      "Sefaköy",
      "İkitelli",
      "Atakent",
      "Atatürk",
      "Cennet",
      "Cumhuriyet",
      "Fatih",
      "Fevzi Çakmak",
      "Gültepe",
      "İnönü",
      "Kanarya",
      "Kartaltepe",
      "Kemalpaşa",
      "Mehmet Akif",
      "Söğütlü Çeşme",
      "Sultan Murat",
      "Tevfikbey",
      "Yarımburgaz",
    ],
    whyHere: [
      { title: "Geniş bölge desteği", desc: "Tüm Küçükçekmece mahallelerine ulaşım." },
      { title: "OSB tecrübesi", desc: "İkitelli'deki üretim tesislerine HACCP/ISO uyumlu hizmet." },
      { title: "Site programları", desc: "Halkalı ve Atakent rezidanslarına yıllık ilaçlama." },
    ],
    services: ["hamambocegi-ilaclama", "fare-ilaclama", "apartman-ilaclama", "fabrika-ilaclama"],
    localFaqs: [
      {
        q: "İkitelli OSB'deki fabrikamıza geliyor musunuz?",
        a: "Evet, OSB içinde sözleşmeli endüstriyel müşterilerimiz mevcuttur.",
      },
      {
        q: "Halkalı sitelerine yıllık sözleşme yapıyor musunuz?",
        a: "Evet, yönetimle yıllık sözleşme yapıyor, raporlu hizmet veriyoruz.",
      },
    ],
    travelTime: "20-35 dakika",
  },
  {
    slug: "basaksehir-bocek-ilaclama",
    name: "Başakşehir",
    metaTitle: "Başakşehir Böcek İlaçlama | Site & Daire | YNS Group",
    metaDesc:
      "Başakşehir site ve rezidanslarına profesyonel ilaçlama. Yönetici dostu sözleşme. 0542 429 46 34",
    intro:
      "Başakşehir, geniş site/rezidans yapısı ve modern konut yoğunluğu ile İstanbul'un en hızlı büyüyen ilçelerinden biridir. YNS Group, Başakşehir sitelerine düzenli ve raporlu hizmet sunar.",
    area: "Başakşehir'de büyük ölçekli sitelerin ortak alanları, çocuk parkları ve yeşil alanları için periyodik ilaçlama önem taşır. Daire içi uygulamalar ile site bazlı toplu uygulamaları birlikte planlıyoruz.",
    problems:
      "Sitelerde yaz aylarında karınca, bodrum/otoparklarda fare, mutfaklarda hamamböceği başlıca sorunlardır. Yeşil alanlarda sivrisinek/kene için bahçe ilaçlaması da sunulur.",
    neighborhoods: [
      "Başak",
      "Başakşehir",
      "Kayabaşı",
      "Şahintepe",
      "Altınşehir",
      "Güvercintepe",
      "Bahçeşehir 1. Kısım",
      "Bahçeşehir 2. Kısım",
      "Ziya Gökalp",
    ],
    whyHere: [
      {
        title: "Site yönetimi referansları",
        desc: "Onlarca site yönetimi ile uzun süreli çalışıyoruz.",
      },
      {
        title: "Yeşil alan uzmanlığı",
        desc: "Site bahçeleri ve çocuk parkları için sertifikalı uygulama.",
      },
    ],
    services: ["apartman-ilaclama", "hamambocegi-ilaclama", "karinca-ilaclama", "fare-ilaclama"],
    localFaqs: [
      {
        q: "Sitemizin çocuk parkını ilaçlar mısınız?",
        a: "Evet, çocuk parkları için özel düşük toksik formülasyonlarla uygulama yapılır.",
      },
      {
        q: "Mesai dışı uygulama mümkün mü?",
        a: "Evet, site yönetimi ile koordineli olarak akşam/hafta sonu uygulama yapılır.",
      },
    ],
    travelTime: "25-40 dakika",
  },
  {
    slug: "esenler-bocek-ilaclama",
    name: "Esenler",
    metaTitle: "Esenler Böcek İlaçlama | 7/24 | YNS Group",
    metaDesc:
      "Esenler'de hamamböceği, fare, apartman ilaçlama. Aynı gün servis, yazılı garanti. 0542 429 46 34",
    intro:
      "Esenler, otogar bölgesi ve yoğun yerleşim yapısı nedeniyle haşere açısından hassas bir ilçedir. YNS Group, Esenler tüm mahallelerinde profesyonel hizmet sunar.",
    area: "Esenler'in eski yapı stoku ve otogar bölgesi yakınındaki yoğun ticari hareket, hamamböceği ve fare için ideal koşullar yaratır. Apartman bazlı toplu uygulama bu bölgede en kalıcı sonucu verir.",
    problems:
      "Apartman ortak alanlarında hamamböceği-fare, otogar civarı işletmelerde HACCP uyumlu sözleşmeli ilaçlama en sık talep edilen hizmetlerdir.",
    neighborhoods: [
      "Atışalanı",
      "Birlik",
      "Çiftehavuzlar",
      "Davutpaşa",
      "Fatih",
      "Fevzi Çakmak",
      "Havaalanı",
      "Kazım Karabekir",
      "Kemer",
      "Mehmet Akif",
      "Menderes",
      "Mimar Sinan",
      "Namık Kemal",
      "Nine Hatun",
      "Oruçreis",
      "Tuna",
      "Turgut Reis",
      "Yavuz Selim",
    ],
    whyHere: [
      { title: "Yakın ofis", desc: "Bahçelievler ofisinden hızlı ulaşım." },
      {
        title: "Apartman programları",
        desc: "Yıllık sözleşme ile düşük maliyetli toplu uygulama.",
      },
    ],
    services: ["hamambocegi-ilaclama", "fare-ilaclama", "apartman-ilaclama", "isyeri-ilaclama"],
    localFaqs: [
      {
        q: "Otogar yakınındaki işletmem için hangi protokol uygun?",
        a: "Otogar yakını işletmeler için aylık sözleşmeli HACCP uyumlu program önerilir.",
      },
      {
        q: "Aynı gün gelir misiniz?",
        a: "Esenler için müsaitliğe göre aynı gün/ertesi gün servis sağlanır.",
      },
    ],
    travelTime: "15-25 dakika",
  },
  {
    slug: "gungoren-bocek-ilaclama",
    name: "Güngören",
    metaTitle: "Güngören Böcek İlaçlama | Garantili | YNS Group",
    metaDesc:
      "Güngören'de profesyonel ilaçlama. Hamamböceği, fare, tahtakurusu için aynı gün servis. 0542 429 46 34",
    intro:
      "Güngören, küçük yüzölçümüne karşın yoğun nüfus barındıran, eski apartman stoku fazla bir ilçedir. YNS Group, Güngören'de apartman ve daire bazlı haşere kontrolü sunar.",
    area: "Güngören; Tozkoparan, Merter ve Genç Osman bölgeleri başta olmak üzere apartman yoğunluğu yüksek bir ilçedir. Apartman bazlı toplu uygulama en etkili çözümdür.",
    problems:
      "Hamamböceği şikayetleri ve apartman bodrumlarında fare en sık karşılaşılan problemlerdir. Merter tekstil bölgesinde işyeri ilaçlama da yoğun talep görür.",
    neighborhoods: [
      "Akıncılar",
      "Genç Osman",
      "Güneştepe",
      "Güven",
      "Haznedar",
      "Mareşal Çakmak",
      "Merkez",
      "Sanayi",
      "Tozkoparan",
    ],
    whyHere: [
      { title: "Komşu ilçe", desc: "Bahçelievler-Güngören sınırı, hızlı ulaşım." },
      { title: "Apartman tecrübesi", desc: "Onlarca yıllık sözleşmeli apartman müşterisi." },
    ],
    services: ["hamambocegi-ilaclama", "apartman-ilaclama", "fare-ilaclama", "isyeri-ilaclama"],
    localFaqs: [
      {
        q: "Merter'deki ofisime uygulama yapar mısınız?",
        a: "Evet, Merter ve çevresindeki ofislere işyeri protokolü ile hizmet sunuyoruz.",
      },
      {
        q: "Apartmanım için yıllık sözleşme nasıl yapılır?",
        a: "Yönetim ile keşif sonrası teklif sunulur, yıllık veya 6 aylık seçenekler mevcuttur.",
      },
    ],
    travelTime: "10-20 dakika",
  },
  {
    slug: "zeytinburnu-bocek-ilaclama",
    name: "Zeytinburnu",
    metaTitle: "Zeytinburnu Böcek İlaçlama | Hızlı Servis | YNS Group",
    metaDesc:
      "Zeytinburnu'nda hamamböceği, fare, tahtakurusu ilaçlama. Apartman ve işyeri çözümleri. 0542 429 46 34",
    intro:
      "Zeytinburnu, sahil bandı ve çarşı yoğunluğu ile karakteristik bir ilçedir. YNS Group, Zeytinburnu'nda apartman, daire, deri sanayi ve restoran/kafe için profesyonel haşere kontrolü sunar.",
    area: "Zeytinburnu deri sanayi, mağaza yoğunluğu ve sahil bandı işletmeleri için özel protokoller gerektirir. Eski yapı stoku nedeniyle apartman ilaçlamada toplu yaklaşım önemlidir.",
    problems:
      "Sahil işletmelerinde fare-hamamböceği, deri sanayi alanlarında güve-kemirgen kontrolü, apartmanlarda standart entegre uygulama en sık talep edilen hizmetlerdir.",
    neighborhoods: [
      "Beştelsiz",
      "Çırpıcı",
      "Gökalp",
      "Kazlıçeşme",
      "Maltepe",
      "Merkez",
      "Nuripaşa",
      "Seyitnizam",
      "Sümer",
      "Telsiz",
      "Veliefendi",
      "Yeşiltepe",
      "Yenidoğan",
    ],
    whyHere: [
      { title: "Komşu ilçe", desc: "Hızlı ulaşım, aynı gün servis." },
      { title: "Deri sanayi tecrübesi", desc: "Özelleşmiş haşere yönetimi." },
    ],
    services: ["hamambocegi-ilaclama", "fare-ilaclama", "apartman-ilaclama", "isyeri-ilaclama"],
    localFaqs: [
      {
        q: "Kazlıçeşme'deki mağazama uygulama yapar mısınız?",
        a: "Evet, mağaza ve showroom için işyeri protokolü uygulanır.",
      },
      {
        q: "Sahildeki restorana mesai dışı geliyor musunuz?",
        a: "Evet, gece ve erken sabah uygulama mümkündür.",
      },
    ],
    travelTime: "15-25 dakika",
  },
  {
    slug: "istanbul-bocek-ilaclama",
    name: "İstanbul",
    metaTitle: "İstanbul Böcek İlaçlama | 7/24 Profesyonel | YNS Group",
    metaDesc:
      "İstanbul Avrupa ve Anadolu yakası tüm ilçelere böcek ilaçlama. 7/24 acil servis, yazılı garanti. 0542 429 46 34",
    intro:
      "İstanbul'un her noktasına 7/24 profesyonel böcek ilaçlama hizmeti sunuyoruz. YNS Group, 12 yıllık tecrübesi ile Avrupa ve Anadolu yakasının tüm ilçelerinde aktif olarak hizmet vermektedir.",
    area: "İstanbul; yoğun nüfus, eski-yeni karışık yapı stoku, geniş kıyı bandı ve ticaret yoğunluğu ile dünyada özel bir konuma sahiptir. Bu çeşitlilik, haşere kontrolünde ilçeye ve yapıya özel protokoller gerektirir. YNS Group, 14+ ilçede sahada aktif olarak çalışan ekibi ile bu çeşitliliğe uygun çözümler sunar.",
    problems:
      "İstanbul'da en sık karşılaşılan haşere sorunları; hamamböceği, fare, tahtakurusu, karınca, pire ve mevsimsel olarak eşek arısı yuvalarıdır. Apartman, site, ofis, restoran ve fabrika düzeyinde özel programlarımız mevcuttur.",
    neighborhoods: [
      "Bahçelievler",
      "Bakırköy",
      "Bağcılar",
      "Küçükçekmece",
      "Başakşehir",
      "Esenler",
      "Güngören",
      "Zeytinburnu",
      "Avcılar",
      "Fatih",
      "Beşiktaş",
      "Şişli",
      "Kadıköy",
      "Üsküdar",
      "Maltepe",
      "Ataşehir",
      "Beylikdüzü",
      "Esenyurt",
    ],
    whyHere: [
      { title: "12 yıllık saha tecrübesi", desc: "Onbinlerce uygulama, geniş referans." },
      { title: "7/24 acil servis", desc: "Gece-gündüz, hafta sonu dahil." },
      { title: "Yazılı garanti", desc: "Tüm uygulamalar belge ve garanti kapsamında." },
      { title: "Sağlık Bakanlığı onaylı", desc: "Lisanslı ürün ve ekipman." },
    ],
    services: [
      "hamambocegi-ilaclama",
      "fare-ilaclama",
      "tahtakurusu-ilaclama",
      "karinca-ilaclama",
      "pire-ilaclama",
      "ari-yuvasi-temizleme",
      "isyeri-ilaclama",
      "apartman-ilaclama",
      "fabrika-ilaclama",
    ],
    localFaqs: [
      {
        q: "İstanbul'un tüm ilçelerine hizmet veriyor musunuz?",
        a: "Evet, Avrupa ve Anadolu yakasının tüm ilçelerine hizmet vermekteyiz.",
      },
      {
        q: "Anadolu yakasına ekstra ücret var mı?",
        a: "Standart uygulamalarda ulaşım dahildir; uzak mesafe büyük ölçekli projelerde özel teklif sunulur.",
      },
      {
        q: "Acil ihbarlara ne kadar sürede ulaşıyorsunuz?",
        a: "Ortalama 1-2 saat içinde İstanbul içi ekip yönlendirme yapılır.",
      },
    ],
    travelTime: "Tüm İstanbul",
  },
];

export function getLocation(slug: string): LocationData | undefined {
  return locations.find((l) => l.slug === slug);
}
