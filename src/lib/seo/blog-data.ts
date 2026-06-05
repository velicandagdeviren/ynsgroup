export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  content: { heading: string; body: string }[];
}

export const posts: BlogPost[] = [
  {
    slug: "evde-hamambocegi-nasil-yok-edilir",
    title: "Evde Hamamböceği Nasıl Yok Edilir? — 2026 Rehberi",
    metaTitle: "Evde Hamamböceği Nasıl Yok Edilir? | YNS Group",
    metaDesc:
      "Evde hamamböceğinden kalıcı olarak kurtulmanın adım adım profesyonel yolları. Jel, sprey ve önleyici tedbirler.",
    excerpt:
      "Mutfakta ve banyoda hamamböceği gördüyseniz, kalıcı çözüm için doğru adımları bilmek kritik. İşte profesyonel rehber.",
    date: "2026-03-12",
    readTime: "6 dk",
    category: "Hamamböceği",
    content: [
      {
        heading: "Hamamböceği neden çıkar?",
        body: "Nem, sıcaklık ve yiyecek artıkları hamamböceği için ideal ortamdır. İstanbul'un nemli iklimi, eski tesisat ve apartman ortak alanları başlıca taşıyıcı faktörlerdir.",
      },
      {
        heading: "Sprey yeterli mi?",
        body: "Marketten alınan spreyler yalnızca yetişkin böcekleri etkiler. Yumurtalar (ootheca) kimyasala dirençlidir; profesyonel jel + rezidüel uygulama ile iki aşamalı çözüm gerekir.",
      },
      {
        heading: "Önleyici 7 adım",
        body: "1) Gece mutfak tezgahını kuru bırakın. 2) Çöp poşetini ağzı kapalı tutun. 3) Lavabo ve duş giderlerini düzenli temizleyin. 4) Yiyecekleri kapalı kapta saklayın. 5) Süpürgelik çatlaklarını silikonlayın. 6) Apartman çöp odası ilaçlamasını takip edin. 7) Yılda en az 1 kez profesyonel ilaçlama yaptırın.",
      },
      {
        heading: "Profesyonel destek",
        body: "Sorun süreklilik kazandıysa YNS Group'u arayın: 0542 429 46 34. Yazılı garantili uygulama ile kalıcı çözüm.",
      },
    ],
  },
  {
    slug: "bocek-ilaclama-sonrasi-yapilmasi-gerekenler",
    title: "Böcek İlaçlama Sonrası Yapılması Gerekenler",
    metaTitle: "Böcek İlaçlama Sonrası Ne Yapmalı? | YNS Group",
    metaDesc: "İlaçlama sonrası havalandırma, temizlik, güvenli kullanım: uzman önerileri.",
    excerpt:
      "İlaçlama sonrası ilk 24 saat, uygulamanın başarısını doğrudan etkiler. İşte yapmanız ve yapmamanız gerekenler.",
    date: "2026-02-28",
    readTime: "5 dk",
    category: "Rehber",
    content: [
      {
        heading: "İlk 2-4 saat: havalandırma",
        body: "Uygulama sonrası alanı 2-4 saat boş bırakın ve mümkünse pencereleri açın.",
      },
      {
        heading: "Yüzey temizliği",
        body: "Tezgah, masa gibi gıdayla temas eden yüzeyleri sabunlu suyla silin. Süpürgelik ve dolap arkalarını silmeyin — kalıntı koruma için gereklidir.",
      },
      {
        heading: "Ölü böcekler normaldir",
        body: "Uygulamadan sonraki günlerde ölü böcek görmeniz uygulamanın işe yaradığını gösterir.",
      },
      {
        heading: "Tekrar görürseniz",
        body: "Garanti süresi içinde ekibimizi arayın, ücretsiz tekrar uygulama yapılır.",
      },
    ],
  },
  {
    slug: "fare-problemi-nasil-cozulur",
    title: "Fare Problemi Nasıl Çözülür?",
    metaTitle: "Fare Problemi Nasıl Çözülür? | YNS Group",
    metaDesc:
      "Evde, iş yerinde, apartmanda fare problemine kalıcı çözüm: yem istasyonu, tuzak ve sızdırmazlık.",
    excerpt:
      "Fareyi yalnızca öldürmek yetmez; girişleri kapatmadan sorun geri döner. İşte kalıcı çözümün adımları.",
    date: "2026-02-10",
    readTime: "7 dk",
    category: "Fare",
    content: [
      {
        heading: "Giriş noktalarını bulun",
        body: "Kapı altı, havalandırma kanalı, duvar deliği ve gider boruları en sık giriş yollarıdır.",
      },
      {
        heading: "Yem istasyonu mu, tuzak mı?",
        body: "Gıda alanında mekanik tuzak, dış cephe/bodrumda kapalı yem istasyonu önerilir.",
      },
      {
        heading: "Sızdırmazlık (proofing)",
        body: "Çelik yün, silikon ve metal ızgara ile delikleri kapatmak kalıcı çözümün anahtarıdır.",
      },
    ],
  },
  {
    slug: "tahtakurusu-belirtileri",
    title: "Tahtakurusu Belirtileri Nelerdir?",
    metaTitle: "Tahtakurusu Belirtileri | Erken Tespit | YNS Group",
    metaDesc: "Tahtakurusu (bed bug) belirtileri ve erken tespit rehberi.",
    excerpt:
      "Sabahları hizalı kaşıntılı ısırıklar mı görüyorsunuz? Tahtakurusunun erken belirtilerini bilmek hızlı çözümün ilk adımı.",
    date: "2026-01-18",
    readTime: "6 dk",
    category: "Tahtakurusu",
    content: [
      {
        heading: "Vücudunuzdaki işaretler",
        body: "Hizalı 3'lü, kaşıntılı ısırıklar — özellikle açıkta uyuyan bölgelerde.",
      },
      {
        heading: "Yatakta arayın",
        body: "Çarşaf ve yatak ekinde küçük kan/dışkı lekeleri, baza dikiş yerlerinde böcek kalıntısı.",
      },
      {
        heading: "Profesyonel sıcak buhar",
        body: "Yumurtaları dahi etkisiz hale getiren tek yöntem termal uygulamadır.",
      },
    ],
  },
  {
    slug: "bocek-ilaclama-fiyatlari-2026",
    title: "Böcek İlaçlama Fiyatları 2026",
    metaTitle: "Böcek İlaçlama Fiyatları 2026 | İstanbul | YNS Group",
    metaDesc:
      "2026 İstanbul böcek ilaçlama fiyatları, fiyatları etkileyen faktörler ve ekonomik paketler.",
    excerpt:
      "2026 yılı güncel İstanbul böcek ilaçlama fiyatları ve ne için ne kadar ödediğinizin şeffaf rehberi.",
    date: "2026-01-05",
    readTime: "5 dk",
    category: "Fiyat",
    content: [
      {
        heading: "Fiyatı belirleyen faktörler",
        body: "Alan büyüklüğü (m²), haşere türü, bulaş seviyesi ve yöntem (jel/sprey/buhar).",
      },
      {
        heading: "Ortalama aralıklar",
        body: "Standart 2+1 daire hamamböceği uygulaması ekonomik paketle başlar; tahtakurusu ve termal uygulamalar daha yüksek bütçe gerektirir.",
      },
      { heading: "Ücretsiz keşif", body: "Net fiyat için ücretsiz keşif: 0542 429 46 34." },
    ],
  },
  {
    slug: "yaz-aylarinda-hasere-sorunlari",
    title: "Yaz Aylarında Haşere Sorunları",
    metaTitle: "Yaz Aylarında Haşere Sorunları | YNS Group",
    metaDesc: "Yaz mevsiminde artan haşere türleri ve korunma rehberi.",
    excerpt:
      "Sıcaklık artışıyla birlikte karınca, eşek arısı ve sivrisinek aktivitesi artar. Yazı sorunsuz geçirmenin yolları.",
    date: "2026-05-20",
    readTime: "4 dk",
    category: "Mevsimsel",
    content: [
      { heading: "Karınca", body: "Mutfak tezgahı ve yiyecek dolaplarında jel yem uygulaması." },
      { heading: "Eşek arısı", body: "Balkon ve klima dış ünitelerinde yuva kontrolü." },
      { heading: "Sivrisinek", body: "Bahçe ve durgun su noktalarında larvasit uygulaması." },
    ],
  },
  {
    slug: "apartmanlarda-bocek-ilaclama-rehberi",
    title: "Apartmanlarda Böcek İlaçlama Rehberi",
    metaTitle: "Apartman Böcek İlaçlama Rehberi | YNS Group",
    metaDesc: "Yöneticiler ve sakinler için apartman ilaçlama rehberi.",
    excerpt:
      "Apartman bazlı çözümler daire bazlı uygulamalardan neden daha etkili? İşte yönetici rehberi.",
    date: "2026-04-02",
    readTime: "6 dk",
    category: "Apartman",
    content: [
      {
        heading: "Neden toplu uygulama?",
        body: "Ortak kanalizasyon, çöp odası ve asansör boşluğu kaynaklı bulaşma yalnızca apartman bazında çözülebilir.",
      },
      {
        heading: "Yasal yükümlülük",
        body: "Apartman yönetimleri yıllık ortak alan ilaçlamasıyla yükümlüdür.",
      },
      {
        heading: "Sürdürülebilir program",
        body: "Yıllık sözleşmeli takip programı ile kalıcı sonuç.",
      },
    ],
  },
  {
    slug: "restoranlar-icin-hasere-kontrolu",
    title: "Restoranlar İçin Haşere Kontrolü",
    metaTitle: "Restoran Haşere Kontrolü | HACCP | YNS Group",
    metaDesc: "Restoran ve kafelerde HACCP uyumlu haşere kontrol programı.",
    excerpt:
      "Tek bir haşere olayı restoranınızın itibarına ciddi zarar verebilir. Önleyici program her zaman ucuzdur.",
    date: "2026-03-25",
    readTime: "6 dk",
    category: "İş Yeri",
    content: [
      {
        heading: "HACCP uyumlu program",
        body: "Aylık ziyaret, izleme istasyonu, dijital raporlama.",
      },
      {
        heading: "Mesai dışı uygulama",
        body: "İşletmenizin akışını bozmadan gece/erken sabah uygulama.",
      },
      { heading: "Belge desteği", body: "Denetimlerde ibraz edilebilecek tüm belgeler." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
