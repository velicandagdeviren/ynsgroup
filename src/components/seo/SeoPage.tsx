import { Link } from "@tanstack/react-router";
import {
  Phone,
  MessageCircle,
  MapPin,
  ChevronRight,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  WA_URL,
  ADDRESS_FULL,
  COMPANY,
  MAPS_EMBED,
  MAPS_LINK,
} from "@/lib/seo/constants";
import logoImg from "@/assets/logo.png";

export function SeoHeader() {
  return (
    <header className="sticky top-0 z-30 bg-background/90 backdrop-blur border-b border-border">
      <div className="max-w-[1300px] mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoImg} alt="YNS Group" className="h-9 w-9" />
          <span className="font-serif text-lg text-primary">YNS Group</span>
        </Link>
        <nav className="hidden md:flex items-center gap-5 text-sm text-foreground/80">
          <Link to="/" className="hover:text-primary">
            Anasayfa
          </Link>
          <Link
            to="/service/$slug"
            params={{ slug: "hamambocegi-ilaclama" }}
            className="hover:text-primary"
          >
            Hizmetler
          </Link>
          <Link
            to="/location/$slug"
            params={{ slug: "istanbul-bocek-ilaclama" }}
            className="hover:text-primary"
          >
            Bölgeler
          </Link>
          <Link to="/blog" className="hover:text-primary">
            Blog
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener"
            aria-label="WhatsApp"
            className="w-10 h-10 grid place-items-center rounded-full border border-border text-primary hover:bg-muted"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-primary text-primary-foreground text-sm font-medium"
          >
            <Phone className="w-3.5 h-3.5" />{" "}
            <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function SeoFooter() {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="max-w-[1300px] mx-auto px-5 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <img src={logoImg} alt="YNS Group" className="h-10 w-10 bg-background rounded p-1" />
            <span className="font-serif text-2xl">{COMPANY}</span>
          </div>
          <p className="mt-4 text-primary-foreground/70 max-w-md">
            İstanbul'un güvendiği lisanslı haşere kontrol uzmanı. 7/24 acil servis, yazılı garanti,
            Sağlık Bakanlığı onaylı uygulamalar.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-secondary" /> {ADDRESS_FULL}
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-secondary" />{" "}
              <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-secondary" />{" "}
              <a href={WA_URL} target="_blank" rel="noopener">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-secondary mb-4">Hizmetler</div>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            {[
              "hamambocegi-ilaclama",
              "fare-ilaclama",
              "tahtakurusu-ilaclama",
              "karinca-ilaclama",
              "ari-yuvasi-temizleme",
              "apartman-ilaclama",
              "isyeri-ilaclama",
              "fabrika-ilaclama",
            ].map((s) => (
              <li key={s}>
                <Link to="/service/$slug" params={{ slug: s }} className="hover:text-secondary">
                  {s.replace(/-/g, " ")}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-secondary mb-4">Bölgeler</div>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            {[
              "bahcelievler",
              "bakirkoy",
              "bagcilar",
              "kucukcekmece",
              "basaksehir",
              "esenler",
              "gungoren",
              "zeytinburnu",
              "istanbul",
            ].map((s) => (
              <li key={s}>
                <Link
                  to="/location/$slug"
                  params={{ slug: `${s}-bocek-ilaclama` }}
                  className="hover:text-secondary"
                >
                  {s} böcek ilaçlama
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} {COMPANY}. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; to?: string; params?: Record<string, string> }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5" />}
            {it.to ? (
              <Link to={it.to as never} params={it.params as never} className="hover:text-primary">
                {it.label}
              </Link>
            ) : (
              <span className="text-primary">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CallCTA() {
  return (
    <div
      className="rounded-3xl border border-secondary/40 p-8 my-12 flex flex-wrap items-center justify-between gap-6"
      style={{
        background: "linear-gradient(135deg, oklch(0.78 0.13 75 / 0.15), oklch(0.985 0.008 85))",
      }}
    >
      <div>
        <div className="font-serif text-2xl text-primary">Ücretsiz keşif ve net fiyat</div>
        <div className="text-muted-foreground mt-1">7/24 hattımız açık, garantili uygulama.</div>
      </div>
      <div className="flex gap-3">
        <a
          href={`tel:${PHONE_TEL}`}
          className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground font-medium"
        >
          <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
        </a>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 h-12 px-6 rounded-full text-white font-medium"
          style={{ background: "var(--whatsapp)" }}
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}

export function MapEmbed() {
  return (
    <section className="my-12">
      <h2 className="font-serif text-3xl text-primary mb-4">Bizi Bulun</h2>
      <p className="text-muted-foreground mb-4 flex items-center gap-2">
        <MapPin className="w-4 h-4 text-secondary" /> {ADDRESS_FULL}
      </p>
      <div className="rounded-3xl overflow-hidden border border-border aspect-[16/9] bg-muted">
        <iframe
          title="YNS Group konum"
          src={MAPS_EMBED}
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ border: 0 }}
        />
      </div>
      <a
        href={MAPS_LINK}
        target="_blank"
        rel="noopener"
        className="mt-3 inline-flex items-center gap-1 text-sm text-primary hover:text-secondary"
      >
        Yol tarifi al <ArrowUpRight className="w-4 h-4" />
      </a>
    </section>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-3 text-foreground/85">
          <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 shrink-0" /> <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
