import { createFileRoute, notFound } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { getService, services, type ServiceData } from "@/lib/seo/services-data";
import {
  SeoHeader,
  SeoFooter,
  Breadcrumbs,
  CallCTA,
  MapEmbed,
  Checklist,
} from "@/components/seo/SeoPage";
import {
  COMPANY,
  PHONE_TEL,
  PHONE_DISPLAY,
  ADDRESS_FULL,
  RATING,
  REVIEW_COUNT,
} from "@/lib/seo/constants";

export const Route = createFileRoute("/service/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Hizmet" }] };
    const { service } = loaderData;
    return {
      meta: [
        { title: service.metaTitle },
        { name: "description", content: service.metaDesc },
        { property: "og:title", content: service.metaTitle },
        { property: "og:description", content: service.metaDesc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/service/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: service.metaTitle },
        { name: "twitter:description", content: service.metaDesc },
      ],
      links: [{ rel: "canonical", href: `/service/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            provider: {
              "@type": "PestControlService",
              name: COMPANY,
              telephone: PHONE_TEL,
              address: ADDRESS_FULL,
            },
            areaServed: "İstanbul",
            description: service.metaDesc,
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: RATING,
              reviewCount: String(REVIEW_COUNT),
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: service.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Anasayfa", item: "/" },
              {
                "@type": "ListItem",
                position: 2,
                name: "Hizmetler",
                item: "/service/hamambocegi-ilaclama",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: service.pest,
                item: `/service/${params.slug}`,
              },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center">
      <p>Hizmet bulunamadı.</p>
    </div>
  ),
  component: ServicePage,
});

function ServicePage() {
  const data = Route.useLoaderData() as { service: ServiceData };
  const service: ServiceData = data.service;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SeoHeader />
      <main className="max-w-[1100px] mx-auto px-5 pt-8 pb-16">
        <Breadcrumbs
          items={[{ label: "Anasayfa", to: "/" }, { label: "Hizmetler" }, { label: service.pest }]}
        />
        <header className="mt-8 mb-12">
          <div className="text-xs uppercase tracking-[0.2em] text-secondary">Hizmet · İstanbul</div>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-primary leading-tight">
            {service.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-3xl leading-relaxed">
            {service.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-primary-foreground text-sm font-medium"
            >
              Hemen Ara · {PHONE_DISPLAY}
            </a>
          </div>
        </header>

        <section className="mb-12">
          <h2 className="font-serif text-3xl text-primary mb-4">Sorun Nedir?</h2>
          <p className="text-foreground/85 leading-relaxed">{service.problemDesc}</p>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-serif text-3xl text-primary mb-4">Belirtiler</h2>
            <Checklist items={service.signs} />
          </div>
          <div>
            <h2 className="font-serif text-3xl text-primary mb-4">Faydalar</h2>
            <ul className="space-y-4">
              {service.benefits.map((b) => (
                <li key={b.title}>
                  <div className="font-medium text-primary">{b.title}</div>
                  <div className="text-sm text-muted-foreground">{b.desc}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-serif text-3xl text-primary mb-6">Süreç</h2>
          <ol className="grid md:grid-cols-2 gap-4">
            {service.process.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-border p-6 bg-card">
                <div className="text-secondary font-serif text-2xl">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-2 font-serif text-xl text-primary">{p.title}</div>
                <div className="text-sm text-muted-foreground mt-1">{p.desc}</div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="font-serif text-3xl text-primary mb-6">Uygulanan Yöntemler</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {service.methods.map((m) => (
              <div key={m.title} className="rounded-2xl border border-border p-6">
                <div className="font-serif text-xl text-primary">{m.title}</div>
                <div className="text-sm text-muted-foreground mt-2">{m.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <CallCTA />

        <section className="mb-12 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-serif text-3xl text-primary mb-4">Fiyatlandırma</h2>
            <p className="text-foreground/85 leading-relaxed">{service.pricing}</p>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-primary mb-4">Garanti</h2>
            <p className="text-foreground/85 leading-relaxed">{service.warranty}</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-serif text-3xl text-primary mb-6">Hizmet Bölgesi</h2>
          <p className="text-foreground/85 leading-relaxed mb-4">
            İstanbul'un Avrupa ve Anadolu yakasındaki tüm ilçelerine 7/24 hizmet veriyoruz.
            Bahçelievler, Bakırköy, Bağcılar, Küçükçekmece, Başakşehir, Esenler, Güngören,
            Zeytinburnu başta olmak üzere tüm bölgelere aynı gün servis sağlıyoruz.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="font-serif text-3xl text-primary mb-6">Sıkça Sorulan Sorular</h2>
          <div className="space-y-4">
            {service.faqs.map((f) => (
              <details key={f.q} className="rounded-2xl border border-border p-5 group">
                <summary className="font-serif text-lg text-primary cursor-pointer">{f.q}</summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {service.relatedSlugs && service.relatedSlugs.length > 0 && (
          <section className="mb-12">
            <h2 className="font-serif text-3xl text-primary mb-4">İlgili Hizmetler</h2>
            <div className="flex flex-wrap gap-3">
              {service.relatedSlugs.map((rs) => {
                const r = services.find((s) => s.slug === rs);
                if (!r) return null;
                return (
                  <Link
                    key={rs}
                    to="/service/$slug"
                    params={{ slug: rs }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-secondary text-sm"
                  >
                    {r.title}
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <MapEmbed />
      </main>
      <SeoFooter />
    </div>
  );
}
