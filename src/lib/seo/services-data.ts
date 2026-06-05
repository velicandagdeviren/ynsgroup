export interface ServiceData {
  slug: string;
  pest: string; // e.g. "Hamamböceği"
  title: string; // page H1
  metaTitle: string;
  metaDesc: string;
  intro: string;
  problemDesc: string;
  signs: string[];
  process: { title: string; desc: string }[];
  methods: { title: string; desc: string }[];
  benefits: { title: string; desc: string }[];
  pricing: string;
  warranty: string;
  faqs: { q: string; a: string }[];
  relatedSlugs?: string[];
}

const NAP_TAIL =
  "YNS Group Böcek İlaçlama, İstanbul Bahçelievler merkezli ekibimizle Avrupa ve Anadolu yakasının tüm ilçelerine 7/24 hizmet vermektedir. Sağlık Bakanlığı onaylı ilaçlar, lisanslı uzman personel ve yazılı garanti ile hijyenik bir yaşam alanı için bugün bizi arayın.";

export const services: ServiceData[] = [
  {
    slug: "hamambocegi-ilaclama",
    pest: "Hamamböceği",
    title: "Hamamböceği İlaçlama İstanbul",
    metaTitle: "Hamamböceği İlaçlama İstanbul | Garantili Çözüm | YNS Group",
    metaDesc:
      "İstanbul'da hamamböceği ilaçlama hizmeti. Jel, sprey ve ULV yöntemleriyle kalıcı çözüm. Yazılı garanti, 7/24 acil servis. Hemen arayın: 0542 429 46 34",
    intro:
      "Hamamböceği, İstanbul gibi nemli ve yoğun yerleşimli şehirlerin en sık karşılaşılan haşere türüdür. YNS Group olarak; mutfak, banyo, bodrum, depo ve apartman ortak alanlarında yaşayan tüm hamamböceği türleri (Alman, Amerikan, Şark) için uzun yıllara dayanan saha tecrübemizle kalıcı çözümler sunuyoruz.",
    problemDesc:
      "Hamamböcekleri yalnızca estetik bir problem değildir; salmonella, dizanteri ve gıda zehirlenmesi gibi ciddi sağlık risklerini de beraberinde getirir. Çoğalmaları çok hızlıdır: tek bir dişi yılda yüzlerce yumurta bırakabilir. Bu nedenle bireysel marketten alınan spreyler genellikle yetersiz kalır ve sorun kısa sürede daha büyük ölçekte geri döner. Profesyonel bir uygulama, hem yetişkin böcekleri hem de yumurtaları hedef alacak şekilde çok aşamalı planlanmalıdır.",
    signs: [
      "Mutfak dolaplarında ve tezgah arkalarında siyah-kahverengi dışkı izleri",
      "Gece mutfak ışığını açtığınızda kaçışan böcekler",
      "Lavabo, gider ve evye altlarında belirgin amonyak benzeri koku",
      "Eşya arkasında ve dolap köşelerinde küçük kahverengi yumurta kapsülleri (ootheca)",
      "Sökülmüş deri/kanat kalıntıları",
      "Apartman ortak alanlarında, çöp odası civarında artan haşere yoğunluğu",
    ],
    process: [
      {
        title: "Saha keşfi",
        desc: "Uzman ekibimiz adrese gelir, hamamböceği türünü belirler, popülasyon yoğunluğunu ve giriş noktalarını tespit eder.",
      },
      {
        title: "Plan ve teklif",
        desc: "Mekan büyüklüğü, türe ve risk seviyesine göre yöntem önerisi ve net fiyat teklifi sunulur.",
      },
      {
        title: "Profesyonel uygulama",
        desc: "Jel, sprey, ULV sisleme ve toz formülasyonlardan en uygun olanı, alana göre kombine olarak uygulanır.",
      },
      {
        title: "Takip ve garanti",
        desc: "Yumurtalardan çıkacak yeni nesli durdurmak için 15-21 gün sonra kontrol ziyareti planlanır. Tüm uygulama yazılı garanti kapsamındadır.",
      },
    ],
    methods: [
      {
        title: "Jel uygulaması",
        desc: "Kokusuz, uzun etkili jeller; mutfak dolapları, beyaz eşya arkası ve elektrik panoları gibi sprey uygulanamayan alanlarda kullanılır. Aile ve gıda dostu.",
      },
      {
        title: "Rezidüel sprey",
        desc: "Yüzeyde haftalarca etkili kalan kalıntı bırakan profesyonel ilaçlar; süpürgelik, kapı çerçevesi ve giriş noktalarına uygulanır.",
      },
      {
        title: "ULV sisleme",
        desc: "Ultra düşük hacim cihazıyla mikron boyutunda ilaç partikülleri havaya verilir; depo, restoran mutfağı ve büyük alanlar için etkilidir.",
      },
      {
        title: "Toz ilaçlama",
        desc: "Duvar boşluğu, asma tavan ve elektrik kanalları gibi nemli olmayan kapalı alanlar için uzun ömürlü çözüm.",
      },
    ],
    benefits: [
      {
        title: "Sağlık Bakanlığı onaylı ürünler",
        desc: "Sadece T.C. Sağlık Bakanlığı ruhsatlı, evde kullanıma uygun ilaçlar.",
      },
      {
        title: "Aile ve evcil hayvan güvenliği",
        desc: "Uygulama sonrası kısa havalandırma ile alan güvenle kullanılabilir.",
      },
      {
        title: "Kalıcı sonuç",
        desc: "Yumurta dönemini de hesaba katan iki aşamalı protokol ile tekrar çıkış engellenir.",
      },
      { title: "Yazılı garanti", desc: "Garanti süresi içinde ücretsiz tekrar uygulama." },
    ],
    pricing:
      "Hamamböceği ilaçlama fiyatı; alan büyüklüğüne (m²), bulaş seviyesine ve uygulama yöntemine göre değişir. Standart bir 2+1 daire için ekonomik paketlerimiz mevcuttur. Apartman ve iş yeri için ayrı keşif sonrası net fiyat sunulur. Telefon veya WhatsApp ile bilgi alın: 0542 429 46 34.",
    warranty:
      "Tüm hamamböceği uygulamalarımız 3 aya kadar yazılı garantilidir. Garanti süresi içinde sorun tekrar ederse ücretsiz olarak ikinci uygulama yapılır.",
    faqs: [
      {
        q: "Hamamböceği ilaçlama ne kadar sürer?",
        a: "Standart bir dairede uygulama 30-60 dakika içinde tamamlanır. Sonrasında 2-4 saatlik havalandırma önerilir.",
      },
      {
        q: "Bir uygulama yeterli mi?",
        a: "Yumurtalardan çıkacak yeni nesil için 15-21 gün sonra kontrol/takip uygulaması önerilir. Bu sayede sorun kalıcı olarak çözülür.",
      },
      {
        q: "Çocuk ve evcil hayvanlar için güvenli mi?",
        a: "Kullandığımız ürünler Sağlık Bakanlığı onaylıdır. Uygulama sonrası 2 saat alanı boş bırakmanız yeterlidir.",
      },
      {
        q: "Hamamböcekleri nereden geliyor?",
        a: "Çoğunlukla gider boruları, çöp odaları, asansör boşlukları ve komşu dairelerden geçer. Toplu yaşam alanlarında apartman düzeyinde uygulama daha kalıcı çözüm sağlar.",
      },
    ],
    relatedSlugs: ["fare-ilaclama", "karinca-ilaclama", "apartman-ilaclama"],
  },
  {
    slug: "fare-ilaclama",
    pest: "Fare",
    title: "Fare İlaçlama İstanbul",
    metaTitle: "Fare İlaçlama İstanbul | Kemirgen Kontrolü | YNS Group",
    metaDesc:
      "İstanbul'da profesyonel fare ve kemirgen ilaçlama. Yem istasyonu, mekanik tuzak ve takip protokolü. Yazılı garanti, 7/24 hizmet. Arayın: 0542 429 46 34",
    intro:
      "Fare ve kemirgenler İstanbul'da apartman bodrumlarından restoran depolarına, fabrikalardan villaların bahçelerine kadar her ortamda görülür. YNS Group olarak yem istasyonu, mekanik tuzak ve giriş noktası kapatma çalışmalarını birleştiren kapsamlı bir kemirgen kontrol programı uyguluyoruz.",
    problemDesc:
      "Fareler yalnızca eşyalara zarar vermez; leptospirosis, salmonella ve hantavirüs gibi hastalıkları taşır. Elektrik kablolarını kemirerek yangın riskine sebep olur, depolanmış gıdayı dışkı ve idrar ile kirletir. Bir çift fare uygun koşullarda yılda 50'den fazla yavru üretebilir; bu nedenle erken müdahale kritiktir.",
    signs: [
      "Mutfak dolaplarında küçük siyah dışkılar",
      "Yiyecek paketlerinde, ahşap mobilyada veya elektrik kablolarında kemirme izleri",
      "Duvar arkasından gelen tırmalama / koşma sesleri (özellikle geceleri)",
      "Yağ izi ile çizilmiş süpürgelik kenarları",
      "Bodrum, çatı, kazan dairesi çevresinde yuva kalıntısı (kağıt, kumaş)",
      "Belirgin amonyak benzeri keskin idrar kokusu",
    ],
    process: [
      {
        title: "Risk analizi",
        desc: "Bina çevresi ve içindeki olası giriş noktaları, yuva alanları ve yiyecek kaynakları tespit edilir.",
      },
      {
        title: "Yem istasyonu kurulumu",
        desc: "Kapalı, çocuk ve evcil hayvan güvenli yem istasyonları stratejik noktalara yerleştirilir.",
      },
      {
        title: "Mekanik tuzaklar",
        desc: "Gıda tesisi ve restoran gibi yem kullanılamayan alanlarda yapışkanlı/yaylı tuzaklar tercih edilir.",
      },
      {
        title: "Düzenli takip",
        desc: "İlk 30 gün haftalık, sonrasında aylık takip ile popülasyon sıfırlanır ve giriş noktaları sızdırmazlık ile kapatılır.",
      },
    ],
    methods: [
      {
        title: "Antikoagülan yem istasyonu",
        desc: "Yavaş etkili, sürünün topluca etkilenmesini sağlayan ikinci nesil rodentisitler.",
      },
      {
        title: "Mekanik tuzak",
        desc: "Restoran, market ve gıda üretim alanları için kimyasalsız çözüm.",
      },
      {
        title: "Ultrasonik destek",
        desc: "Uygulama sonrası tekrar girişi caydırmak için yardımcı yöntem.",
      },
      {
        title: "Sızdırmazlık (proofing)",
        desc: "Kapı altı, havalandırma kanalı ve duvar deliklerinin kapatılması — kalıcı çözümün anahtarı.",
      },
    ],
    benefits: [
      {
        title: "Gıda güvenliği",
        desc: "HACCP uyumlu protokoller ile restoran ve marketler için belge desteği.",
      },
      { title: "Çocuk ve evcil dostu", desc: "Yem istasyonları kapalı ve anahtarlıdır." },
      { title: "Belge ve etiket", desc: "Tüm istasyonlar numaralı, raporlu takip edilir." },
      {
        title: "Kalıcı sonuç",
        desc: "Sadece ilaçlama değil; girişlerin kapatılması ve takip dahildir.",
      },
    ],
    pricing:
      "Fare ilaçlama fiyatları; alan büyüklüğü, istasyon sayısı ve sözleşme süresine göre belirlenir. Tek seferlik müdahale ve aylık takipli sözleşme seçeneklerimiz mevcuttur. Ücretsiz keşif için arayın: 0542 429 46 34.",
    warranty:
      "Tüm fare uygulamalarımız yazılı garantilidir. Apartman ve iş yeri sözleşmelerinde aylık raporlama yapılır.",
    faqs: [
      {
        q: "Fareler nereden geliyor?",
        a: "En sık giriş noktaları kapı altları, havalandırma kanalları, kanalizasyon, çatı arası ve dış cephe boruları çevresidir.",
      },
      {
        q: "Evimde köpek/kedi var, yem güvenli mi?",
        a: "Kullandığımız tüm yem istasyonları kapalı/anahtarlıdır. İçindeki yeme yalnızca farelerin erişimi mümkündür.",
      },
      {
        q: "Bir uygulama yeterli mi?",
        a: "Aktif bulaş varsa minimum 30 günlük takip protokolü önerilir; popülasyon ve giriş noktaları kontrol altına alınır.",
      },
      {
        q: "Fareler ne tür hastalık taşır?",
        a: "Leptospirosis, salmonella, hantavirüs ve veba gibi ciddi enfeksiyonların potansiyel taşıyıcısıdır.",
      },
    ],
    relatedSlugs: ["hamambocegi-ilaclama", "fabrika-ilaclama", "isyeri-ilaclama"],
  },
  {
    slug: "tahtakurusu-ilaclama",
    pest: "Tahtakurusu",
    title: "Tahtakurusu İlaçlama İstanbul",
    metaTitle: "Tahtakurusu İlaçlama İstanbul | Sıcak Buhar + Garanti | YNS Group",
    metaDesc:
      "Tahtakurusu (bed bug) ilaçlama İstanbul. Sıcak buhar + özel kimyasal kombinasyonu, garantili sonuç. Acil 7/24 servis. Arayın: 0542 429 46 34",
    intro:
      "Tahtakurusu (bed bug), son yıllarda dünya genelinde olduğu gibi İstanbul'da da hızla yayılan ve evden çıkarılması en zor haşerelerden biridir. YNS Group; sıcak buhar uygulaması ve özel kimyasal kombinasyonu ile yumurtadan yetişkine kadar tüm gelişim evrelerini hedef alan kapsamlı tahtakurusu çözümleri sunar.",
    problemDesc:
      "Tahtakurusu yatak, baza, koltuk ekleri, halı kenarları, lambri arkası ve duvar kağıdı altında saklanır. Geceleri insan kanını besler ve karakteristik üçlü/zigzag kaşıntılı ısırık izleri bırakır. Standart sprey ilaçlar yetersizdir çünkü yumurtalar kimyasallara karşı dirençlidir. Profesyonel bir uygulama; ısı, kimyasal ve mekanik temizlik aşamalarını birleştirmelidir.",
    signs: [
      "Sabah uyandığınızda kollarda, sırtta, bacaklarda hizalı kaşıntılı ısırıklar",
      "Yatak çarşafında küçük kan lekeleri",
      "Yatak kenarı, baza dikiş yerleri ve karyola eklerinde küçük siyah noktalar (dışkı)",
      "Dolap arkası ve süpürgelik köşelerinde sökülmüş kahverengi kabuklar",
      "Yatak odasında tatlımsı, küflü koku",
    ],
    process: [
      {
        title: "Detaylı saha incelemesi",
        desc: "Yatak, baza, koltuk, perde, lambri ve mobilya iç yapısı tek tek kontrol edilir.",
      },
      {
        title: "Hazırlık talimatları",
        desc: "Çamaşır, kitap ve dolap içeriği için müşteriye yazılı hazırlık rehberi verilir.",
      },
      {
        title: "Sıcak buhar + kimyasal",
        desc: "120°C üzeri sıcak buhar ile temas eden yumurtalar imha edilir; tamamlayıcı kimyasal kalıntı uygulaması yapılır.",
      },
      {
        title: "İkinci uygulama",
        desc: "10-14 gün sonra koruyucu kontrol/uygulama ile kuluçkadan çıkacak yeni nesil etkisiz hale getirilir.",
      },
    ],
    methods: [
      {
        title: "Termal (sıcak buhar)",
        desc: "Yumurtaları dahi öldüren fiziksel yöntem; kimyasal kullanılamayan hassas alanlarda tercih edilir.",
      },
      {
        title: "Rezidüel kimyasal",
        desc: "Bed bug'a özel uzun etkili formülasyonlar; saklanma noktalarına hassas püskürtme.",
      },
      {
        title: "Toz uygulama",
        desc: "Süpürgelik altı, priz boşluğu ve dolap içi gibi noktalarda kalıcı koruma.",
      },
      {
        title: "Vakumlu temizlik",
        desc: "HEPA filtreli endüstriyel vakum ile yumurta ve yetişkin böceklerin fiziksel uzaklaştırılması.",
      },
    ],
    benefits: [
      { title: "Yumurta dahil kalıcı çözüm", desc: "İki aşamalı protokol ile %95+ başarı oranı." },
      {
        title: "Yatak/mobilya zararı yok",
        desc: "Eşyaların tamamı yerinde uygulanır; çıkartmaya gerek kalmaz.",
      },
      {
        title: "Otel ve airbnb desteği",
        desc: "Konaklama tesisleri için hızlı ve sessiz uygulama.",
      },
      { title: "Gizlilik", desc: "İşaretsiz araç ve sivil kıyafet seçeneği." },
    ],
    pricing:
      "Tahtakurusu ilaçlama; oda sayısı, mobilya yoğunluğu ve yöntem kombinasyonuna göre fiyatlandırılır. Ekonomik tek oda paketinden tüm ev programlarına kadar seçenek mevcuttur. Bilgi için: 0542 429 46 34.",
    warranty:
      "Tahtakurusu uygulamalarımız 45 güne kadar yazılı garantilidir. Garanti süresince ücretsiz takip uygulaması yapılır.",
    faqs: [
      {
        q: "Tahtakurusunu nasıl anlarım?",
        a: "Sabahları hizalı/grup halinde kaşıntılı ısırıklar ve yatak çarşafında küçük kan/dışkı lekeleri en belirgin işaretlerdir.",
      },
      {
        q: "Yatağımı atmam gerekir mi?",
        a: "Çoğu durumda gerek yoktur. Doğru protokol ile yatak ve baza temizlenebilir; sadece ileri seviye hasarlarda yenileme önerilir.",
      },
      {
        q: "Çamaşırlarımı ne yapmalıyım?",
        a: "Uygulama öncesi tüm tekstilin 60°C'de yıkanması veya kurutucuda 30 dakika sıcak hava ile işlenmesi tavsiye edilir.",
      },
      {
        q: "Otelde kaldıktan sonra eve taşınabilir mi?",
        a: "Evet, bavul ve giysilerle ev/iş yerine taşınabilir. Şüpheli kalış sonrası valizinizi banyoda açıp tekstili 60°C yıkayın.",
      },
    ],
    relatedSlugs: ["pire-ilaclama", "hamambocegi-ilaclama", "apartman-ilaclama"],
  },
  {
    slug: "pire-ilaclama",
    pest: "Pire",
    title: "Pire İlaçlama İstanbul",
    metaTitle: "Pire İlaçlama İstanbul | Aynı Gün Çözüm | YNS Group",
    metaDesc:
      "Ev ve bahçede pire ilaçlama. Sokak hayvanlarından bulaşan pirelere kalıcı çözüm. 7/24 acil servis. 0542 429 46 34",
    intro:
      "Pire problemi; kedi/köpek besleyen, bahçeli evde yaşayan veya boş daire/depo sahipleri için sık karşılaşılan bir durumdur. YNS Group, halı, parke ve mobilya derinliklerine saklanan pire ve yumurtalarını tek seferde çözen profesyonel bir protokol uygular.",
    problemDesc:
      "Pireler 1-2 mm boyutunda, sıçrayarak hareket eden parazitlerdir. İnsan ve evcil hayvan kanıyla beslenir; bilek, ayak bileği ve baldır çevresinde grup halinde kırmızı/kaşıntılı ısırık bırakırlar. Halı dokusu, koltuk eki ve süpürgelik içi başlıca yumurta bırakma alanlarıdır. Tek bir genel temizlik sorunu çözmez; yumurtalar 7-14 gün içinde çıkarak yeniden bulaşa neden olur.",
    signs: [
      "Ayak bileği ve baldırlarda küçük kırmızı/kaşıntılı ısırıklar (genelde 3-4'lü grup)",
      "Beyaz çorap testi ile yerden zıplayan koyu noktalar",
      "Evcil hayvanın aşırı kaşınması ve postunda küçük siyah taneler",
      "Halı, kilim ve süpürgelik kenarında küçük siyah/açık renk pire dışkısı",
    ],
    process: [
      {
        title: "Saha kontrolü",
        desc: "Bulaş yoğunluğu, yumurta alanları ve evcil hayvan kullanımı değerlendirilir.",
      },
      {
        title: "Hazırlık",
        desc: "Halı, kilim ve mobilya altları derin vakumlanır; yıkama gerekli alanlar belirlenir.",
      },
      {
        title: "Profesyonel uygulama",
        desc: "Pire yumurtalarını da etkileyen IGR (büyüme düzenleyici) içeren karma ilaçlama yapılır.",
      },
      {
        title: "2. uygulama",
        desc: "10-14 gün sonra kalan yumurtalardan çıkan yeni nesil için takip uygulaması.",
      },
    ],
    methods: [
      {
        title: "IGR + insektisit kombinasyonu",
        desc: "Hem yetişkin hem yumurta/larva için kalıcı çözüm.",
      },
      {
        title: "Sis ve nokta sprey",
        desc: "Halı, kilim, koltuk altı ve süpürgelik için hassas uygulama.",
      },
      {
        title: "Bahçe ilaçlaması",
        desc: "Bahçeli evlerde dış mekan kaynak noktalarının ilaçlanması.",
      },
    ],
    benefits: [
      { title: "Aynı gün servis", desc: "Acil pire ihbarlarına aynı gün müdahale." },
      { title: "Evcil dostu protokol", desc: "Evcil hayvanın da güvende kalacağı ürün seçimi." },
      { title: "Garanti", desc: "Yazılı garanti kapsamında ikinci uygulama dahil." },
    ],
    pricing:
      "Pire ilaçlama; m² ve evcil hayvan varlığına göre fiyatlandırılır. Standart 2+1 dairede ekonomik paketimiz mevcuttur. Bilgi için arayın: 0542 429 46 34.",
    warranty: "Tüm pire uygulamalarımız 30 güne kadar yazılı garantilidir.",
    faqs: [
      {
        q: "Evcil hayvanım yok, neden pire çıktı?",
        a: "Sokak kedileri/köpekleri apartman ortak alanlarından, taşınılan eşyalardan veya bahçeden bulaşma olabilir. Boş duran daireler de sık karşılaşılan kaynaklardır.",
      },
      {
        q: "Halıları atmam gerekir mi?",
        a: "Hayır, doğru ilaçlama ile halı içinde saklanan yumurta ve yetişkin pireler etkisiz hale getirilir.",
      },
      {
        q: "Uygulama sonrası ne yapmalıyım?",
        a: "Kapalı tutma süresi sonrası halıları derinlemesine vakumlayın ve evcil hayvanınızı veteriner kontrolünden geçirin.",
      },
    ],
    relatedSlugs: ["tahtakurusu-ilaclama", "karinca-ilaclama"],
  },
  {
    slug: "karinca-ilaclama",
    pest: "Karınca",
    title: "Karınca İlaçlama İstanbul",
    metaTitle: "Karınca İlaçlama İstanbul | Yuva Tespitli | YNS Group",
    metaDesc:
      "Mutfakta karınca, bahçede karınca yuvası sorununa kalıcı çözüm. Yuva tespitli profesyonel uygulama. 0542 429 46 34",
    intro:
      "Karıncalar mutfak, banyo ve bahçeden eve geçen, kalabalık koloniler halinde yaşayan sosyal böceklerdir. YNS Group, yuva tespitli protokolü ile sadece görünen karıncaları değil tüm koloniyi etkisiz hale getirir.",
    problemDesc:
      "Karıncalar yiyecek depolarını kirletir, elektrik panolarına yuva yapabilir ve bazı türler ısırma/kaşıntı yapar. Marketten alınan spreyler yalnızca görünen işçi karıncaları öldürür; kraliçe yuvada kalmaya devam ettiği için sorun kısa sürede geri döner. Profesyonel jel yemleme yöntemi ile zehirli yem işçi karıncalar tarafından yuvaya taşınır ve kolonin tamamı etkilenir.",
    signs: [
      "Mutfak tezgahı, lavabo çevresi ve gıda dolaplarında karınca yolları",
      "Pencere, kapı çerçevesi veya süpürgelik dibinde küçük toprak yığınları",
      "Bahçe taşları arasında veya saksılarda yuva girişleri",
      "Yağlı/şekerli yiyeceklerin çevresinde kalabalık grup",
    ],
    process: [
      { title: "Tür ve yuva tespiti", desc: "Karınca türü ve yuva yeri tespit edilir." },
      {
        title: "Jel yem uygulaması",
        desc: "Yuvaya taşınacak özel formüllü jel yem stratejik noktalara konur.",
      },
      {
        title: "Sınır spreyi",
        desc: "Bina girişleri ve süpürgelik hatları boyunca bariyer uygulaması.",
      },
    ],
    methods: [
      { title: "Yem (gel bait)", desc: "Kolonin tamamını etkileyen kokusuz ve kalıcı yöntem." },
      {
        title: "Bariyer sprey",
        desc: "Yeni karıncaların eve girişini engelleyici dış cephe uygulaması.",
      },
    ],
    benefits: [
      { title: "Kalıcı çözüm", desc: "Yuva ortadan kalktığı için tekrar gelmez." },
      { title: "Kokusuz uygulama", desc: "Mutfakta dahi kullanılabilen güvenli ürünler." },
    ],
    pricing:
      "Karınca ilaçlama; iç mekan / dış mekan ve yuva sayısına göre fiyatlandırılır. Net teklif için arayın: 0542 429 46 34.",
    warranty: "30 güne kadar yazılı garanti.",
    faqs: [
      {
        q: "Sprey yeterli olmaz mı?",
        a: "Spreyler sadece işçi karıncaları öldürür; kraliçe yuvada üremeye devam eder. Jel yemleme yöntemi kalıcı çözüm sunar.",
      },
      {
        q: "Bahçeden geliyorlar, ne yapmalıyım?",
        a: "Bahçedeki yuvaların tespiti ve iç-dış kombine uygulama gerekir.",
      },
    ],
    relatedSlugs: ["hamambocegi-ilaclama", "isyeri-ilaclama"],
  },
  {
    slug: "ari-yuvasi-temizleme",
    pest: "Arı / Eşek Arısı",
    title: "Arı Yuvası Temizleme İstanbul",
    metaTitle: "Arı Yuvası Temizleme İstanbul | Acil 7/24 | YNS Group",
    metaDesc:
      "Balkon, çatı ve bahçede arı yuvası temizleme. Eşek arısı dahil güvenli söküm. 7/24 acil servis. 0542 429 46 34",
    intro:
      "Balkonda, klima dış ünitesinde, çatı saçağında veya bahçedeki ağaçlarda yapılan arı/eşek arısı yuvası ciddi sağlık riski oluşturur. YNS Group olarak; özel koruyucu ekipman, profesyonel söküm aletleri ve güvenli kimyasallarla aynı gün müdahale ediyoruz.",
    problemDesc:
      "Eşek arıları (yellow jacket, hornet) saldırgan ve grup halinde sokan türlerdir; alerjik bünyelerde anafilaksi gibi hayati tehlikeli reaksiyonlara neden olabilir. Yuvalar hızla büyür ve mevsim sonunda binlerce bireye ulaşabilir. Bireysel müdahale yerine profesyonel söküm her zaman daha güvenlidir.",
    signs: [
      "Çatı saçağı, balkon tavanı veya klima dış ünitesinde kağıt benzeri yuva",
      "Yoğun arı giriş-çıkış trafiği",
      "Bahçe ağacında veya çalı içinde gri/kahverengi top şeklinde yuva",
    ],
    process: [
      { title: "Hızlı müdahale", desc: "Acil ihbarlarda aynı gün ekip yönlendirme." },
      {
        title: "Güvenli söküm",
        desc: "Profesyonel arıcı kıyafeti ve özel kimyasal ile yuva nötralize edilir.",
      },
      {
        title: "Fiziksel temizlik",
        desc: "Yuva kalıntısı tamamen söküler; tekrar yuva yapma engellenir.",
      },
    ],
    methods: [
      {
        title: "Toz uygulama (gece operasyonu)",
        desc: "Tüm koloninin yuvada olduğu saatlerde uygulama.",
      },
      {
        title: "Doğrudan püskürtme",
        desc: "Acil durumlarda anlık etkili sprey ile etkisiz hale getirme.",
      },
    ],
    benefits: [
      { title: "Aynı gün servis", desc: "İstanbul içi 1-2 saat içinde ekip ulaşımı." },
      { title: "Tam söküm", desc: "Yuva fiziksel olarak kaldırılır, tekrar yapım engellenir." },
      { title: "Güvenli", desc: "Profesyonel ekipmanla riski sıfırlanmış müdahale." },
    ],
    pricing:
      "Arı yuvası temizleme; yuva büyüklüğüne ve erişim zorluğuna göre fiyatlandırılır. Acil durumlarda hemen arayın: 0542 429 46 34.",
    warranty:
      "Yuva tamamen kaldırılır; aynı noktaya 30 gün içinde tekrar yuva yapılırsa ücretsiz tekrar uygulama.",
    faqs: [
      {
        q: "Kendim yapsam olmaz mı?",
        a: "Özellikle eşek arısı yuvalarında çoklu sokma riski hayati tehlike yaratabilir. Profesyonel müdahale güvenlidir.",
      },
      {
        q: "Hangi mesafeden tehlikeli?",
        a: "Yuvaya 3-4 metre yaklaşmak bile saldırıyı tetikleyebilir. Mesafenizi koruyun ve bizi arayın.",
      },
    ],
    relatedSlugs: ["isyeri-ilaclama", "apartman-ilaclama"],
  },
  {
    slug: "isyeri-ilaclama",
    pest: "İş Yeri / Restoran / Ofis",
    title: "İş Yeri İlaçlama İstanbul",
    metaTitle: "İş Yeri İlaçlama İstanbul | Restoran & Ofis | YNS Group",
    metaDesc:
      "Restoran, kafe, ofis ve mağaza için profesyonel ilaçlama. HACCP uyumlu raporlama, mesai dışı çalışma. 0542 429 46 34",
    intro:
      "İş yerleri için haşere kontrolü, sadece bir uygulama değil, sürdürülebilir bir hijyen programıdır. YNS Group olarak restoran, kafe, mağaza, ofis, otel ve depo gibi tüm ticari alanlarda HACCP uyumlu, raporlu hizmet veriyoruz.",
    problemDesc:
      "Bir tek haşere olayı bile iş yerinizin itibarına ve hijyen denetim sonuçlarına ciddi zarar verebilir. Sosyal medyaya düşen tek bir kare yüz binlerce TL ciroya mal olabilir. Bu nedenle proaktif önleyici uygulamalar, reaktif müdahalelerden çok daha ekonomiktir.",
    signs: [
      "Mutfak/depo alanında haşere izi (dışkı, sökülmüş kabuk, hareket)",
      "Müşteri/çalışan şikayetleri",
      "Belediye veya bağımsız denetim raporlarında hijyen bulgusu",
      "Yıllık ilaçlama belgesinin yenilenme zamanı",
    ],
    process: [
      {
        title: "İlk denetim",
        desc: "Mutfak, depo, çöp alanı, kanalizasyon ve müşteri alanı detaylı denetimi.",
      },
      {
        title: "Risk haritası",
        desc: "Kritik kontrol noktaları, izleme istasyonu yerleri ve uygulama planı.",
      },
      {
        title: "Aylık uygulama + takip",
        desc: "ULV, jel, yem istasyonu ve uçucu kapanları ile entegre haşere yönetimi.",
      },
      {
        title: "Raporlama",
        desc: "Her ziyaret sonrası dijital rapor, denetim için arşivlenmiş belge.",
      },
    ],
    methods: [
      {
        title: "Entegre Haşere Yönetimi (IPM)",
        desc: "Kimyasalı minimuma indiren, mekanik ve önleyici tedbirlerle birleşik program.",
      },
      {
        title: "Uçucu sinek kapanları",
        desc: "UV ışıklı yapışkanlı kapanlarla restoran ve gıda alanlarında.",
      },
      {
        title: "Kemirgen yem istasyonu",
        desc: "Numaralı, harita üzerinde takip edilen istasyonlar.",
      },
      { title: "Aylık sözleşme", desc: "Belediye ve denetim için resmi belgeli aylık hizmet." },
    ],
    benefits: [
      { title: "HACCP/ISO uyumlu", desc: "Denetimlerde ibraz edilebilecek tüm belgeler." },
      {
        title: "Mesai dışı uygulama",
        desc: "İşletmenizin akışını bozmadan gece/erken sabah uygulama.",
      },
      { title: "Sertifikalı ekip", desc: "Lisanslı uzman personel." },
      { title: "Kurumsal fatura", desc: "KDV dahil tam belgeli." },
    ],
    pricing:
      "İş yeri ilaçlama; m², haşere risk profili ve sözleşme süresine göre fiyatlandırılır. Aylık sözleşme indirimlerimiz mevcuttur. Bilgi için: 0542 429 46 34.",
    warranty: "Sözleşme süresince ücretsiz acil müdahale dahildir.",
    faqs: [
      {
        q: "İlaçlama belgesini belediye istiyor, alıyor muyum?",
        a: "Evet, her uygulama sonrası belediye/denetim için geçerli resmi belge düzenlenir.",
      },
      {
        q: "Mutfak açıkken uygulanabilir mi?",
        a: "Mesai içi uygulama için kokusuz jel/yem yöntemleri kullanılır; ana uygulamalar mesai dışı planlanır.",
      },
    ],
    relatedSlugs: ["fare-ilaclama", "hamambocegi-ilaclama", "fabrika-ilaclama"],
  },
  {
    slug: "apartman-ilaclama",
    pest: "Apartman / Site",
    title: "Apartman İlaçlama İstanbul",
    metaTitle: "Apartman İlaçlama İstanbul | Yönetici Çözümü | YNS Group",
    metaDesc:
      "Apartman ve site genel ilaçlama. Bodrum, çöp odası, asansör boşluğu, ortak alanlar. Yıllık sözleşme. 0542 429 46 34",
    intro:
      "Apartmanlarda haşere sorunu daire bazlı çözülemez; bodrum, çöp odası, asansör boşluğu, ortak çatı ve kanalizasyon hatları profesyonel bir programla ele alınmalıdır. YNS Group, İstanbul'un dört bir yanındaki onlarca apartman yönetimine yıllık ilaçlama hizmeti vermektedir.",
    problemDesc:
      "Tek bir dairenin tek başına ilaçlanması, komşu dairelerden ve ortak alanlardan tekrar bulaşmasını engellemez. Apartman seviyesinde planlanmış bir program ise tüm bina için kalıcı sonuç verir ve daire başına maliyeti düşürür.",
    signs: [
      "Birden fazla daireden gelen hamamböceği/fare şikayeti",
      "Çöp odası, bodrum veya kazan dairesinde haşere izi",
      "Asansör boşluğundan veya tesisat şaftından gelen kokular",
      "Yıllık yasal ilaçlama belgesinin yenilenme zamanı",
    ],
    process: [
      {
        title: "Bina denetimi",
        desc: "Tüm ortak alanlar, çatı, bodrum, çöp odası, asansör boşluğu kontrol edilir.",
      },
      { title: "Yönetici toplantısı", desc: "Sonuçlar, plan ve teklif yönetici ile paylaşılır." },
      {
        title: "Genel uygulama",
        desc: "Sakinlere yazılı ön bilgilendirme ile 1 gün içinde tüm ortak alan tamamlanır.",
      },
      { title: "Periyodik takip", desc: "Aylık veya 3 aylık takip ziyaretleri, yıl sonu raporu." },
    ],
    methods: [
      {
        title: "Ortak alan uygulaması",
        desc: "Bodrum, çatı, çöp odası, asansör boşluğu, kazan dairesi.",
      },
      { title: "Daire içi opsiyonel", desc: "İsteyen dairelere indirimli özel uygulama." },
      { title: "Yem istasyonları", desc: "Bodrum ve çöp odasında numaralı kemirgen istasyonları." },
    ],
    benefits: [
      { title: "Yasal belge", desc: "Yıllık ilaçlama yükümlülüğü için belge sağlanır." },
      {
        title: "Düşük daire başı maliyet",
        desc: "Toplu uygulama ile aidat üzerinden ekonomik çözüm.",
      },
      { title: "Kalıcı sonuç", desc: "Daire bazlı uygulamaya göre çok daha etkili." },
      { title: "Yönetici raporu", desc: "Her uygulama sonrası dijital rapor." },
    ],
    pricing:
      "Apartman ilaçlama; daire sayısı, kat adedi ve ortak alan büyüklüğüne göre fiyatlandırılır. Yıllık sözleşme indirimleri mevcuttur. Yönetici görüşmesi için: 0542 429 46 34.",
    warranty: "Yıllık sözleşmelerde aralarda ücretsiz acil müdahale dahildir.",
    faqs: [
      {
        q: "Kira sözleşmesinde yönetici sorumlu mu?",
        a: "İlgili yönetmeliklere göre yıllık ortak alan ilaçlaması yönetim sorumluluğundadır.",
      },
      {
        q: "Bireysel daire de yaptırılabilir mi?",
        a: "Evet, hem genel hem isteyen daireler özel olarak uygulanabilir.",
      },
    ],
    relatedSlugs: ["hamambocegi-ilaclama", "fare-ilaclama"],
  },
  {
    slug: "fabrika-ilaclama",
    pest: "Fabrika / Endüstriyel Tesis",
    title: "Fabrika İlaçlama İstanbul",
    metaTitle: "Fabrika İlaçlama İstanbul | Endüstriyel IPM | YNS Group",
    metaDesc:
      "Fabrika, gıda üretim tesisi ve depo için endüstriyel haşere yönetimi. ISO/HACCP uyumlu, raporlu. 0542 429 46 34",
    intro:
      "Endüstriyel tesisler ve fabrikalar, ölçeği ve risk profili nedeniyle özel bir haşere yönetimi gerektirir. YNS Group, ISO 22000, BRC ve HACCP gibi uluslararası standartlara uygun, raporlu ve düzenli hizmet sunar.",
    problemDesc:
      "Gıda üretim hattında, ambalajlama bölümünde veya hammadde deposunda tespit edilen bir haşere; tüm partinin imhasına ve müşteri sözleşmelerinin iptaline neden olabilir. Endüstriyel düzeyde proaktif IPM (Entegre Haşere Yönetimi) bu kaybın önüne geçer.",
    signs: [
      "Üretim/depo alanında haşere veya ize rastlanması",
      "Müşteri denetiminde haşere kontrolü bulguları",
      "Sertifikasyon yenileme süreci",
      "Yeni tesis devreye alma öncesi temel hijyen kurulumu",
    ],
    process: [
      {
        title: "Risk değerlendirmesi",
        desc: "Hat hat saha analizi, kritik noktalar, dış cephe çevre denetimi.",
      },
      {
        title: "Plan ve dokümantasyon",
        desc: "Harita, istasyon planı, MSDS belgeleri, prosedür dokümanları.",
      },
      {
        title: "Uygulama ve takip",
        desc: "Aylık/2 haftalık düzenli ziyaret, dijital raporlama, eğilim grafiği.",
      },
      { title: "Denetim desteği", desc: "Müşteri denetimlerinde sahada destek." },
    ],
    methods: [
      {
        title: "Çevresel kemirgen istasyonları",
        desc: "Tesis dış cephe çevresi boyunca harita üzerinde numaralı istasyonlar.",
      },
      { title: "İç alan mekanik tuzaklar", desc: "Üretim alanı için kimyasalsız çözüm." },
      { title: "Uçucu izleme istasyonları", desc: "UV yapışkanlı kapanlar, eğilim raporlaması." },
      { title: "ULV alan ilaçlama", desc: "Plansız üretim duruşlarında derinlemesine temizlik." },
    ],
    benefits: [
      { title: "ISO/BRC/HACCP uyumlu", desc: "Tüm belge altyapısı dahil." },
      { title: "Dijital raporlama", desc: "Online portal üzerinden ziyaret raporu erişimi." },
      {
        title: "Eğilim analizi",
        desc: "Aylık raporda haşere trendi, risk skoru ve önerilen aksiyonlar.",
      },
    ],
    pricing:
      "Endüstriyel tesis ilaçlama; tesis büyüklüğü, üretim profili ve denetim sıklığına göre özel teklif olarak sunulur. Saha keşfi için: 0542 429 46 34.",
    warranty: "Sözleşme süresince acil müdahale ve ek uygulama dahildir.",
    faqs: [
      {
        q: "Üretim durmadan uygulama mümkün mü?",
        a: "Çoğu uygulama üretimi durdurmadan yapılır; ULV gibi yöntemler hafta sonu/mesai dışı planlanır.",
      },
      {
        q: "Belge ve raporlar dijital mi?",
        a: "Tüm raporlar PDF/dijital portal üzerinden sunulur.",
      },
    ],
    relatedSlugs: ["isyeri-ilaclama", "fare-ilaclama"],
  },
];

export function getService(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}

export const NAP_FOOTER = NAP_TAIL;
