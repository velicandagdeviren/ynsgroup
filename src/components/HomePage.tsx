import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Star,
  Shield,
  Leaf,
  Zap,
  Award,
  Wrench,
  CheckCircle2,
  ChevronDown,
  Bug,
  Rat,
  Bed,
  Send,
  Mail,
  Building2,
  Factory,
  Home,
  ArrowUpRight,
  Quote,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  HelpCircle,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import logoImg from "@/assets/logo.png";
import detailImg from "@/assets/detail.jpg";

const PHONE_DISPLAY = "0542 429 46 34";
const PHONE_TEL = "+905424294634";
const WA_URL =
  "https://wa.me/905424294634?text=Merhaba%2C%20b%C3%B6cek%20ila%C3%A7lama%20hizmeti%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.";
const ADDRESS = "Siyavuşpaşa Mah. Gülhatmi Sok. No:5, Bahçelievler / İstanbul";

const services = [
  { icon: Bug, title: "Hamamböceği", desc: "Jel ve sprey yöntemiyle kalıcı çözüm." },
  { icon: Rat, title: "Fare & Kemirgen", desc: "İstasyon kurulumu ve takip." },
  { icon: Bed, title: "Tahtakurusu", desc: "Sıcak buhar ve özel kimyasal." },
  { icon: Bug, title: "Karınca", desc: "Yuva tespiti ve eradikasyon." },
  { icon: Shield, title: "Arı Yuvası", desc: "Güvenli söküm ve uzaklaştırma." },
  { icon: Building2, title: "İş Yeri & Ofis", desc: "Restoran, kafe, ofis hijyeni." },
  { icon: Home, title: "Apartman", desc: "Toplu yaşam alanı protokolü." },
  { icon: Factory, title: "Fabrika & Tesis", desc: "Endüstriyel haşere yönetimi." },
];

const reasons = [
  {
    icon: Award,
    title: "Lisanslı Uzman Ekip",
    desc: "Sağlık Bakanlığı sertifikalı kadro ile çalışıyoruz.",
  },
  { icon: Leaf, title: "Çevre Dostu", desc: "Onaylı, doğa ve aile dostu ürün portföyü." },
  {
    icon: Shield,
    title: "İnsan & Evcil Hayvan Güvenliği",
    desc: "Uygulama sonrası endişesiz yaşam alanı.",
  },
  { icon: Zap, title: "Hızlı Müdahale", desc: "İstanbul içi 1 saat içinde ekip yönlendirme." },
  {
    icon: CheckCircle2,
    title: "Yazılı Garanti",
    desc: "Garanti süresince ücretsiz tekrar uygulama.",
  },
  { icon: Wrench, title: "Profesyonel Ekipman", desc: "ULV, sisleme ve termal cihazlar." },
];

const stats = [
  { value: 228, suffix: "+", label: "Müşteri yorumu" },
  { value: 5, suffix: ".0", label: "Google puanı" },
  { value: 24, suffix: "/7", label: "Kesintisiz hizmet" },
  { value: 12, suffix: " yıl", label: "Sektör tecrübesi" },
];

const reviews = [
  {
    name: "Ayşe K.",
    role: "Bahçelievler",
    text: "Hamamböcek problemimiz vardı. Gerçekten çok memnun kaldım. Uygulama sonrası tek bir tane bile görmedik. Kesinlikle tavsiye ederim.",
  },
  {
    name: "Mehmet Y.",
    role: "Bakırköy",
    text: "Evin önünde arılar yuva yapmıştı, çocuklar bahçeye çıkamıyordu. Aynı gün gelip sorunu çözdüler. Çok profesyoneller.",
  },
  {
    name: "Fatma D.",
    role: "Zeytinburnu",
    text: "Sağolsunlar hızlıca geldiler, koca kovanı çıkarttılar evden. Fiyat da çok uygundu. Teşekkürler YNS ekibi.",
  },
  {
    name: "Burak S.",
    role: "Avcılar",
    text: "Apartmanımızın yıllık ilaçlamasını üstlendiler. Hem temiz çalışıyorlar hem de süreç hakkında detaylı bilgi veriyorlar.",
  },
  {
    name: "Selin Ö.",
    role: "Beşiktaş",
    text: "Mutfakta karınca sorununu kalıcı olarak çözdüler. Geleceğe dönük garanti vermeleri çok değerli.",
  },
];

const steps = [
  {
    n: "01",
    title: "Bizi arayın",
    desc: "7/24 ulaşabileceğiniz uzman ekibimiz size en uygun çözümü sunar.",
  },
  {
    n: "02",
    title: "Ücretsiz keşif",
    desc: "Adresinize gelip detaylı analiz ve net fiyat teklifi sunarız.",
  },
  {
    n: "03",
    title: "Profesyonel uygulama",
    desc: "Sertifikalı ekiplerle güvenli ve etkili uygulama.",
  },
  { n: "04", title: "Kalıcı koruma", desc: "Periyodik takip ve garantili koruma programı." },
];

const faqs = [
  {
    q: "İlaçlama ne kadar sürer?",
    a: "Standart bir daire uygulaması 30–60 dakika arasında tamamlanır. Uygulama sonrası 2–4 saat havalandırma önerilir.",
  },
  {
    q: "Evcil hayvanlar için güvenli mi?",
    a: "Kullandığımız ürünler Sağlık Bakanlığı onaylıdır ve insan ile evcil hayvan sağlığına zarar vermez. Uygulama sonrası 2 saat alanı boş bırakmanız yeterlidir.",
  },
  {
    q: "Garantili hizmet veriyor musunuz?",
    a: "Tüm uygulamalarımız yazılı garanti kapsamındadır. Garanti süresi içinde ücretsiz tekrar uygulama yapılır.",
  },
  {
    q: "Hangi bölgelere hizmet veriyorsunuz?",
    a: "İstanbul'un tüm Avrupa ve Anadolu yakası ilçelerine 7/24 hizmet veriyoruz.",
  },
  {
    q: "Fiyatlar nasıl belirleniyor?",
    a: "Fiyatlandırma; alan büyüklüğü, haşere türü ve uygulama yöntemine göre belirlenir. Ücretsiz keşif sonrası net fiyat verilir.",
  },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1800, bounce: 0 });
  const rounded = useTransform(spring, (v) => Math.floor(v).toString());
  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, to, mv]);
  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-secondary">
      <span className="w-6 h-px bg-secondary" /> {children}
    </div>
  );
}

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewDir, setReviewDir] = useState(1);

  useEffect(() => {
    const t = setInterval(() => {
      setReviewDir(1);
      setReviewIdx((i) => (i + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const goReview = (dir: number) => {
    setReviewDir(dir);
    setReviewIdx((i) => (i + dir + reviews.length) % reviews.length);
  };

  const navLinks = [
    { href: "#hizmetler", label: "Hizmetler" },
    { href: "#neden-biz", label: "Neden Biz" },
    { href: "#yorumlar", label: "Yorumlar" },
    { href: "#sss", label: "SSS" },
    { href: "#iletisim", label: "İletişim" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-40">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl border-b border-border/50" />
        <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <img
              src={logoImg}
              alt="YNS Group"
              className="h-12 w-12 object-contain transition-transform group-hover:scale-105"
              width={96}
              height={96}
            />
            <span className="leading-tight hidden sm:block">
              <span className="block font-serif text-xl text-primary tracking-tight">
                YNS Group
              </span>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-secondary -mt-0.5">
                Böcek İlaçlama
              </span>
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-1 bg-card/60 border border-border rounded-full px-2 py-1.5">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm text-foreground/75 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {/* Elegant compound CTA */}
            <div className="hidden sm:flex items-stretch h-12 rounded-full bg-card border border-border shadow-sm overflow-hidden group hover:border-secondary/60 transition-colors">
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center gap-3 pl-5 pr-4 text-primary hover:bg-muted/60 transition"
              >
                <span className="relative grid place-items-center w-7 h-7 rounded-full bg-secondary/15 text-secondary">
                  <Phone className="w-3.5 h-3.5" strokeWidth={2} />
                  <span className="absolute inset-0 rounded-full animate-ping bg-secondary/30" />
                </span>
                <span className="flex flex-col leading-tight text-left">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    7/24 Hat
                  </span>
                  <span className="font-serif text-base text-primary">{PHONE_DISPLAY}</span>
                </span>
              </a>
              <span className="w-px bg-border" />
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp"
                className="grid place-items-center w-12 text-primary hover:text-primary-foreground transition relative overflow-hidden"
                style={{ background: "transparent" }}
              >
                <span
                  className="absolute inset-0 opacity-0 hover:opacity-100 transition"
                  style={{ background: "var(--whatsapp)" }}
                />
                <MessageCircle className="relative w-4 h-4" />
              </a>
            </div>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Menü"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-border text-primary bg-card"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-primary/30 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: [0.22, 1, 0.36, 1], duration: 0.4 }}
              className="absolute right-0 top-0 bottom-0 w-[88%] max-w-sm bg-background p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-10">
                <img src={logoImg} alt="YNS Group" className="h-12 w-12 object-contain" />
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Kapat"
                  className="w-11 h-11 rounded-full border border-border grid place-items-center text-primary"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {navLinks.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="font-serif text-3xl text-primary border-b border-border py-4 flex items-center justify-between group"
                  >
                    {l.label}
                    <ArrowUpRight className="w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition" />
                  </motion.a>
                ))}
              </nav>
              <div className="mt-auto pt-8 space-y-3">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-center justify-center gap-2 h-13 py-3 rounded-full bg-primary text-primary-foreground font-medium"
                >
                  <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
                </a>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center justify-center gap-2 h-13 py-3 rounded-full text-white font-medium"
                  style={{ background: "var(--whatsapp)" }}
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp'tan Yaz
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO — split screen */}
      <section id="top" className="relative pt-24 lg:pt-28 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-stretch min-h-[calc(100svh-6rem)]">
          {/* LEFT — copy */}
          <div className="flex flex-col justify-center py-10 lg:py-20">
            <FadeIn>
              <SectionLabel>İstanbul · Bahçelievler · 7/24</SectionLabel>
            </FadeIn>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-serif text-[clamp(2.6rem,6.2vw,5.2rem)] leading-[1.02] tracking-tight text-primary"
            >
              Eviniz için <em className="italic text-secondary">sessiz</em>,
              <br />
              kalıcı bir <em className="italic">koruma</em>.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="mt-7 text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              YNS Group, İstanbul'da 12 yıldır lisanslı kadrosu ve garantili uygulamasıyla
              evlerinizi haşerelerden arındırıyor. Aile ve evcil hayvan dostu.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href={`tel:${PHONE_TEL}`}
                className="group inline-flex items-center gap-3 h-13 pl-6 pr-2 py-2 rounded-full font-medium text-primary-foreground bg-primary hover:bg-primary-glow transition-all"
              >
                Hemen Ara · {PHONE_DISPLAY}
                <span className="w-10 h-10 rounded-full bg-background/15 grid place-items-center group-hover:rotate-45 transition-transform">
                  <Phone className="w-4 h-4" strokeWidth={2} />
                </span>
              </a>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 h-13 px-6 rounded-full font-medium text-primary border border-primary/20 hover:bg-primary/5 transition"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2} /> WhatsApp'tan Yaz
              </a>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-12 pt-8 border-t border-border/70 grid grid-cols-3 gap-6"
            >
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <div className="mt-2 font-serif text-2xl text-primary">5.0 / 228+</div>
                <div className="text-xs text-muted-foreground mt-0.5">Google yorumları</div>
              </div>
              <div>
                <div className="font-serif text-2xl text-primary">~ 1 saat</div>
                <div className="text-xs text-muted-foreground mt-0.5">Hızlı müdahale süresi</div>
              </div>
              <div>
                <div className="font-serif text-2xl text-primary">Yazılı</div>
                <div className="text-xs text-muted-foreground mt-0.5">Garantili uygulama</div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] lg:aspect-auto lg:self-stretch lg:min-h-[600px] lg:max-h-[820px] rounded-[2rem] overflow-hidden bg-muted"
          >
            <img
              src={heroImg}
              alt="YNS Group profesyonel böcek ilaçlama uzmanı, lüks İstanbul dairesinde uygulama yaparken"
              className="absolute inset-0 w-full h-full object-cover"
              width={1280}
              height={1600}
            />
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-xs rounded-2xl bg-background/95 backdrop-blur-xl p-5 shadow-[var(--shadow-elegant)] border border-border"
            >
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full grid place-items-center bg-secondary/20 text-secondary">
                  <Leaf className="w-5 h-5" strokeWidth={1.8} />
                </span>
                <div>
                  <div className="font-serif text-lg text-primary leading-tight">Çevre dostu</div>
                  <div className="text-xs text-muted-foreground">
                    Sağlık Bakanlığı onaylı ürünler
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <div className="text-xs text-muted-foreground">Ücretsiz keşif</div>
                <a
                  href="#iletisim"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-secondary transition"
                >
                  Talep et <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Marquee strip */}
        <div className="mt-16 border-y border-border/60 bg-muted/40 overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-5 flex items-center gap-10 text-xs uppercase tracking-[0.25em] text-muted-foreground whitespace-nowrap overflow-x-auto scrollbar-none">
            <span className="text-primary font-medium">Hizmet bölgeleri →</span>
            {[
              "Bahçelievler",
              "Bakırköy",
              "Zeytinburnu",
              "Avcılar",
              "Küçükçekmece",
              "Fatih",
              "Beşiktaş",
              "Şişli",
              "Kadıköy",
              "Üsküdar",
              "Maltepe",
              "Ataşehir",
            ].map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES — warm bento */}
      <section id="hizmetler" className="py-28 sm:py-36 relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <FadeIn>
              <div className="inline-flex justify-center">
                <SectionLabel>Hizmetlerimiz</SectionLabel>
              </div>
              <h2 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl text-primary leading-[1.05]">
                Her haşere için <em className="italic text-secondary">özel</em> bir çözüm.
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Ev, iş yeri, fabrika ve toplu yaşam alanları için kalıcı, garantili uygulamalar.
              </p>
            </FadeIn>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 auto-rows-[minmax(180px,auto)]">
            {/* Featured large card */}
            <FadeIn>
              <a
                href="#iletisim"
                className="group relative block rounded-3xl overflow-hidden lg:col-span-3 lg:row-span-2 h-full min-h-[400px]"
              >
                <img
                  src={detailImg}
                  alt="Profesyonel haşere kontrolü"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 30%, oklch(0.22 0.03 150 / 0.85) 100%)",
                  }}
                />
                <div className="relative h-full flex flex-col justify-end p-8 sm:p-10 text-primary-foreground">
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-secondary">
                    <span className="w-6 h-px bg-secondary" /> Öne Çıkan
                  </span>
                  <h3 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight">
                    Profesyonel <em className="italic text-secondary">Haşere Yönetimi</em>
                  </h3>
                  <p className="mt-3 text-primary-foreground/80 max-w-md">
                    Tek seferlik uygulamadan yıllık koruma programlarına; alanınıza özel çözüm.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                    Keşif talep et{" "}
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
                  </span>
                </div>
              </a>
            </FadeIn>

            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.04}>
                <a
                  href="#iletisim"
                  className="group relative h-full flex flex-col justify-between rounded-3xl border border-border bg-card p-6 lg:col-span-3 hover:border-secondary/50 hover:shadow-[var(--shadow-elegant)] hover:-translate-y-0.5 transition-all duration-500"
                >
                  <div className="flex items-start justify-between">
                    <span className="w-12 h-12 rounded-2xl grid place-items-center bg-secondary/15 text-secondary group-hover:bg-secondary group-hover:text-primary transition-colors">
                      <s.icon className="w-5 h-5" strokeWidth={1.6} />
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-secondary group-hover:rotate-45 transition-all" />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-serif text-2xl text-primary leading-tight">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </a>
              </FadeIn>
            ))}
          </div>

          {/* Trust row */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-secondary" /> Sağlık Bakanlığı onaylı
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-secondary" /> Yazılı garanti
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-secondary" /> Aile & evcil dostu
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-secondary" /> Aynı gün servis
            </span>
          </div>
        </div>
      </section>

      {/* WHY — warm, light, premium */}
      <section id="neden-biz" className="relative py-28 sm:py-36 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, oklch(0.93 0.04 80 / 0.5), transparent 70%)",
          }}
        />
        <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <FadeIn>
              <div className="inline-flex justify-center">
                <SectionLabel>Neden YNS Group</SectionLabel>
              </div>
              <h2 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl text-primary leading-[1.04]">
                İstanbul'un <em className="italic text-secondary">güvendiği</em> uzman ekip.
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                12 yıllık saha tecrübemizin ardındaki altı ilke — her uygulamamızda hissedilen fark.
              </p>
            </FadeIn>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reasons.map((r, i) => (
              <FadeIn key={r.title} delay={i * 0.05}>
                <div className="group relative h-full rounded-3xl bg-card border border-border p-8 hover:border-secondary/50 hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1 transition-all duration-500">
                  <div className="flex items-center justify-between">
                    <span
                      className="w-14 h-14 rounded-2xl grid place-items-center text-secondary"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.78 0.13 75 / 0.18), oklch(0.78 0.13 75 / 0.04))",
                      }}
                    >
                      <r.icon className="w-6 h-6" strokeWidth={1.5} />
                    </span>
                    <span className="font-serif text-3xl text-secondary/40 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 font-serif text-2xl text-primary leading-tight">{r.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{r.desc}</p>
                  <div className="mt-6 h-px bg-gradient-to-r from-secondary/40 via-border to-transparent" />
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Promise band */}
          <FadeIn delay={0.2}>
            <div
              className="mt-16 rounded-3xl border border-secondary/30 p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.13 75 / 0.12), oklch(0.985 0.008 85))",
              }}
            >
              <div className="flex items-center gap-5">
                <span className="w-14 h-14 rounded-full bg-primary text-primary-foreground grid place-items-center">
                  <Shield className="w-6 h-6" strokeWidth={1.6} />
                </span>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl text-primary">
                    Sözümüz: Memnun kalmazsanız tekrar uygularız.
                  </div>
                  <div className="text-muted-foreground mt-1">
                    Tüm uygulamalarımız yazılı garanti kapsamındadır.
                  </div>
                </div>
              </div>
              <a
                href="#iletisim"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary-glow transition"
              >
                Ücretsiz keşif <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 sm:py-24 bg-primary text-primary-foreground">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-primary-foreground/15 pl-6">
              <div className="font-serif text-5xl sm:text-6xl text-primary-foreground">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-sm text-primary-foreground/70 uppercase tracking-[0.18em]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS — slider */}
      <section id="yorumlar" className="py-28 sm:py-36 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <FadeIn>
              <div>
                <SectionLabel>Yorumlar</SectionLabel>
                <h2 className="mt-5 font-serif text-4xl sm:text-5xl text-primary leading-[1.05] max-w-2xl">
                  228+ müşteri, <em className="italic text-secondary">5.0</em> puan.
                </h2>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
                <span className="ml-1 text-sm text-muted-foreground">Google Doğrulanmış</span>
              </div>
            </FadeIn>
          </div>

          <FadeIn>
            <div className="relative rounded-[2.5rem] border border-border bg-card overflow-hidden">
              <div className="relative min-h-[360px] sm:min-h-[320px]">
                <AnimatePresence mode="wait" custom={reviewDir}>
                  <motion.div
                    key={reviewIdx}
                    custom={reviewDir}
                    initial={{ opacity: 0, x: reviewDir * 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: reviewDir * -60 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="p-10 sm:p-16 lg:p-20"
                  >
                    <Quote className="w-10 h-10 text-secondary" strokeWidth={1.2} />
                    <p className="mt-8 font-serif text-2xl sm:text-3xl lg:text-4xl text-primary leading-[1.25] max-w-4xl">
                      "{reviews[reviewIdx].text}"
                    </p>
                    <div className="mt-10 flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full grid place-items-center font-serif text-xl text-primary-foreground bg-primary">
                        {reviews[reviewIdx].name[0]}
                      </div>
                      <div>
                        <div className="font-medium text-primary text-lg">
                          {reviews[reviewIdx].name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {reviews[reviewIdx].role} · Doğrulanmış Müşteri
                        </div>
                      </div>
                      <div className="hidden sm:flex gap-0.5 ml-auto">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="w-4 h-4 fill-secondary text-secondary" />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between px-6 sm:px-10 pb-8 pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  {reviews.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setReviewDir(i > reviewIdx ? 1 : -1);
                        setReviewIdx(i);
                      }}
                      aria-label={`Yorum ${i + 1}`}
                      className={`h-1 rounded-full transition-all ${i === reviewIdx ? "w-10 bg-primary" : "w-5 bg-border hover:bg-muted-foreground/40"}`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-serif text-sm text-muted-foreground tabular-nums">
                    {String(reviewIdx + 1).padStart(2, "0")} /{" "}
                    {String(reviews.length).padStart(2, "0")}
                  </span>
                  <button
                    onClick={() => goReview(-1)}
                    aria-label="Önceki"
                    className="w-11 h-11 rounded-full border border-border grid place-items-center text-primary hover:bg-muted transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => goReview(1)}
                    aria-label="Sonraki"
                    className="w-11 h-11 rounded-full grid place-items-center bg-primary text-primary-foreground hover:bg-primary-glow transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-28 sm:py-36 bg-muted/40">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <SectionLabel>Süreç</SectionLabel>
              <h2 className="mt-5 font-serif text-4xl sm:text-5xl text-primary leading-[1.05]">
                4 adımda <em className="italic text-secondary">kalıcı</em> çözüm.
              </h2>
            </div>
          </FadeIn>
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {steps.map((s, i) => (
              <FadeIn key={s.n} delay={i * 0.08}>
                <div className="border-t border-primary/20 pt-6">
                  <div className="text-xs tracking-[0.25em] text-secondary">{s.n}</div>
                  <h3 className="mt-6 font-serif text-2xl text-primary">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — editorial split */}
      <section id="sss" className="relative py-28 sm:py-36 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left — sticky intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <FadeIn>
                <SectionLabel>S.S.S.</SectionLabel>
                <h2 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl text-primary leading-[1.02]">
                  Sık sorulan, <em className="italic text-secondary">net</em> cevaplananlar.
                </h2>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Aklınızdaki sorulara açık, samimi cevaplar. Bulamadığınız bir konu varsa bir
                  telefon kadar uzaktayız.
                </p>
                <div className="mt-10 flex flex-col gap-3">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="inline-flex items-center justify-between gap-2 h-14 pl-6 pr-2 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary-glow transition"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-background/15 grid place-items-center">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                  <a
                    href={WA_URL}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 h-14 px-6 rounded-full border border-border bg-card text-primary font-medium hover:border-secondary/50 transition"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp'tan yazın
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-8">
            <ul className="border-t border-border">
              {faqs.map((f, i) => {
                const isOpen = openFaq === i;
                return (
                  <li key={i} className="border-b border-border">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="group w-full text-left flex items-start gap-6 py-7 sm:py-8"
                    >
                      <span className="font-serif text-sm tabular-nums text-secondary pt-2 w-10 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-6">
                          <h3
                            className={`font-serif text-2xl sm:text-3xl leading-tight transition-colors ${isOpen ? "text-secondary" : "text-primary group-hover:text-secondary"}`}
                          >
                            {f.q}
                          </h3>
                          <span
                            className={`shrink-0 w-10 h-10 rounded-full border grid place-items-center transition-all duration-500 ${isOpen ? "border-secondary bg-secondary text-primary rotate-45" : "border-border text-primary group-hover:border-secondary"}`}
                          >
                            <span className="relative w-3 h-3">
                              <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.5px] bg-current" />
                              <span
                                className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-current transition-transform duration-500 ${isOpen ? "scale-y-0" : ""}`}
                              />
                            </span>
                          </span>
                        </div>
                        <motion.div
                          initial={false}
                          animate={{
                            height: isOpen ? "auto" : 0,
                            opacity: isOpen ? 1 : 0,
                            marginTop: isOpen ? 16 : 0,
                          }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl pb-2">
                            {f.a}
                          </p>
                        </motion.div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="iletisim" className="py-28 sm:py-36 bg-muted/40">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20">
          <FadeIn>
            <div>
              <SectionLabel>İletişim</SectionLabel>
              <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl text-primary leading-[1.02]">
                Ücretsiz keşif <em className="italic text-secondary">talep edin</em>.
              </h2>
              <p className="mt-6 text-lg text-muted-foreground max-w-md">
                Formu doldurun, en kısa sürede sizi arayalım. Acil durumlar için 7/24 hattımız açık.
              </p>

              <div className="mt-10 space-y-px bg-border rounded-2xl overflow-hidden border border-border">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-center gap-5 p-5 bg-card hover:bg-muted/50 transition"
                >
                  <Phone className="w-5 h-5 text-secondary" strokeWidth={1.5} />
                  <div className="flex-1">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      Telefon
                    </div>
                    <div className="font-serif text-xl text-primary">{PHONE_DISPLAY}</div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
                </a>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-5 p-5 bg-card hover:bg-muted/50 transition"
                >
                  <MessageCircle className="w-5 h-5 text-secondary" strokeWidth={1.5} />
                  <div className="flex-1">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      WhatsApp
                    </div>
                    <div className="font-serif text-xl text-primary">Anında yanıt</div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
                </a>
                <div className="flex items-center gap-5 p-5 bg-card">
                  <MapPin className="w-5 h-5 text-secondary" strokeWidth={1.5} />
                  <div className="flex-1">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      Adres
                    </div>
                    <div className="text-sm text-primary leading-snug mt-0.5">{ADDRESS}</div>
                  </div>
                </div>
                <div className="flex items-center gap-5 p-5 bg-card">
                  <Clock className="w-5 h-5 text-secondary" strokeWidth={1.5} />
                  <div className="flex-1">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">
                      Çalışma Saatleri
                    </div>
                    <div className="font-serif text-xl text-primary">7 gün 24 saat</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl overflow-hidden border border-border aspect-[16/10]">
                <iframe
                  title="YNS Group Konum"
                  src="https://www.google.com/maps?q=Siyavu%C5%9Fpa%C5%9Fa+Mahallesi+G%C3%BClhatmi+Sokak+No+5+Bah%C3%A7elievler+%C4%B0stanbul&output=embed"
                  className="w-full h-full grayscale"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-[2rem] p-8 sm:p-10 bg-card border border-border shadow-[var(--shadow-elegant)] lg:sticky lg:top-28"
            >
              <h3 className="font-serif text-3xl text-primary">Hızlı teklif formu</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Bilgileriniz güvendedir. Sadece teklif amaçlı kullanılır.
              </p>
              <div className="mt-8 space-y-5">
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">
                    Ad Soyad
                  </label>
                  <input
                    required
                    maxLength={80}
                    className="mt-2 w-full h-12 border-b border-border bg-transparent px-1 outline-none focus:border-primary transition"
                    placeholder="Adınız"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">
                    Telefon
                  </label>
                  <input
                    required
                    type="tel"
                    maxLength={20}
                    className="mt-2 w-full h-12 border-b border-border bg-transparent px-1 outline-none focus:border-primary transition"
                    placeholder="05XX XXX XX XX"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">
                    Hizmet Türü
                  </label>
                  <select className="mt-2 w-full h-12 border-b border-border bg-transparent px-1 outline-none focus:border-primary transition">
                    <option>Hamamböceği İlaçlama</option>
                    <option>Fare İlaçlama</option>
                    <option>Tahtakurusu İlaçlama</option>
                    <option>Karınca İlaçlama</option>
                    <option>Apartman / İş Yeri İlaçlama</option>
                    <option>Diğer</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">
                    Mesajınız
                  </label>
                  <textarea
                    maxLength={1000}
                    rows={3}
                    className="mt-2 w-full border-b border-border bg-transparent px-1 py-2 outline-none focus:border-primary transition resize-none"
                    placeholder="Probleminizi kısaca anlatın..."
                  />
                </div>
                <button
                  type="submit"
                  className="group w-full h-14 rounded-full font-medium text-primary-foreground bg-primary hover:bg-primary-glow transition inline-flex items-center justify-center gap-3 mt-4"
                >
                  Ücretsiz Keşif Talep Et
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                {sent && (
                  <div className="text-sm text-secondary font-medium text-center">
                    Talebiniz alındı. En kısa sürede sizi arayacağız.
                  </div>
                )}
              </div>
            </form>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary text-primary-foreground pt-20 pb-28 md:pb-12">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-12 gap-10 pb-14 border-b border-primary-foreground/15">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="w-14 h-14 rounded-full grid place-items-center bg-primary-foreground/95 p-1.5">
                  <img
                    src={logoImg}
                    alt="YNS Group"
                    className="w-full h-full object-contain"
                    width={56}
                    height={56}
                  />
                </span>
                <span className="font-serif text-2xl">YNS Group</span>
              </div>
              <p className="mt-6 text-primary-foreground/70 max-w-md leading-relaxed">
                İstanbul genelinde 7/24 profesyonel haşere kontrolü ve böcek ilaçlama hizmetleri.
                Lisanslı ekip, garantili çözüm, çevre dostu uygulamalar.
              </p>
            </div>
            <div className="md:col-span-3 md:col-start-7">
              <div className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50 mb-4">
                Hizmetler
              </div>
              <ul className="space-y-3 text-sm text-primary-foreground/80">
                <li>Hamamböceği İlaçlama</li>
                <li>Fare İlaçlama</li>
                <li>Tahtakurusu İlaçlama</li>
                <li>Apartman İlaçlama</li>
                <li>Fabrika İlaçlama</li>
              </ul>
            </div>
            <div className="md:col-span-3">
              <div className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50 mb-4">
                İletişim
              </div>
              <ul className="space-y-3 text-sm text-primary-foreground/80">
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                  {PHONE_DISPLAY}
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                  info@ynsgroup.com
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-secondary shrink-0" />
                  {ADDRESS}
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap justify-between gap-3 text-xs text-primary-foreground/50">
            <div>© {new Date().getFullYear()} YNS Group Böcek İlaçlama. Tüm hakları saklıdır.</div>
            <div>İstanbul · Bahçelievler · Profesyonel Haşere Kontrolü</div>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp ile yaz"
        className="fixed z-50 right-5 bottom-24 md:bottom-6 w-14 h-14 rounded-full grid place-items-center text-white shadow-2xl hover:scale-110 transition"
        style={{ background: "var(--whatsapp)" }}
      >
        <MessageCircle className="w-6 h-6" />
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-25"
          style={{ background: "var(--whatsapp)" }}
        />
      </a>

      {/* Mobile sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur-xl border-t border-border grid grid-cols-2 gap-2 p-3">
        <a
          href={`tel:${PHONE_TEL}`}
          className="h-12 rounded-full inline-flex items-center justify-center gap-2 font-medium text-primary-foreground bg-primary"
        >
          <Phone className="w-4 h-4" /> Hemen Ara
        </a>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener"
          className="h-12 rounded-full inline-flex items-center justify-center gap-2 font-medium text-white"
          style={{ background: "var(--whatsapp)" }}
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
