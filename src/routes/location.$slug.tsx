import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { getLocation, type LocationData } from "@/lib/seo/locations-data";
import { getService } from "@/lib/seo/services-data";
import { SeoHeader, SeoFooter, Breadcrumbs, CallCTA, MapEmbed } from "@/components/seo/SeoPage";
import {
  COMPANY,
  PHONE_TEL,
  PHONE_DISPLAY,
  ADDRESS_FULL,
  RATING,
  REVIEW_COUNT,
} from "@/lib/seo/constants";

export const Route = createFileRoute("/location/$slug")({
  loader: ({ params }) => {
    const location = getLocation(params.slug);
    if (!location) throw notFound();
    return { location };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Bölge" }] };
    const { location } = loaderData;
    return {
      meta: [
        { title: location.metaTitle },
        { name: "description", content: location.metaDesc },
        { property: "og:title", content: location.metaTitle },
        { property: "og:description", content: location.metaDesc },
        { property: "og:url", content: `/location/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/location/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "PestControlService",
            name: `${COMPANY} - ${location.name}`,
            telephone: PHONE_TEL,
            address: ADDRESS_FULL,
            areaServed: location.name,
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
            mainEntity: location.localFaqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center">
      <p>Bölge bulunamadı.</p>
    </div>
  ),
  component: LocationPage,
});

function LocationPage() {
  const data = Route.useLoaderData() as { location: LocationData };
  const l: LocationData = data.location;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SeoHeader />
      <main className="max-w-[1100px] mx-auto px-5 pt-8 pb-16">
        <Breadcrumbs
          items={[{ label: "Anasayfa", to: "/" }, { label: "Bölgeler" }, { label: l.name }]}
        />
        <header className="mt-8 mb-12">
          <div className="text-xs uppercase tracking-[0.2em] text-secondary">Bölge · İstanbul</div>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-primary leading-tight">
            {l.name} Böcek İlaçlama
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-3xl leading-relaxed">{l.intro}</p>
          <a
            href={`tel:${PHONE_TEL}`}
            className="mt-6 inline-flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-primary-foreground text-sm font-medium"
          >
            Hemen Ara · {PHONE_DISPLAY}
          </a>
        </header>

        <section className="mb-10">
          <h2 className="font-serif text-3xl text-primary mb-4">{l.name} Hakkında</h2>
          <p className="text-foreground/85 leading-relaxed">{l.area}</p>
        </section>
        <section className="mb-10">
          <h2 className="font-serif text-3xl text-primary mb-4">
            Bölgede En Sık Karşılaşılan Sorunlar
          </h2>
          <p className="text-foreground/85 leading-relaxed">{l.problems}</p>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-3xl text-primary mb-4">Hizmet Verdiğimiz Mahalleler</h2>
          <div className="flex flex-wrap gap-2">
            {l.neighborhoods.map((n) => (
              <span
                key={n}
                className="px-3 py-1.5 rounded-full border border-border text-sm text-foreground/80"
              >
                {n}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-3xl text-primary mb-6">Neden {l.name}'de YNS Group?</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {l.whyHere.map((w) => (
              <div key={w.title} className="rounded-2xl border border-border p-6 bg-card">
                <div className="font-serif text-xl text-primary">{w.title}</div>
                <div className="text-sm text-muted-foreground mt-2">{w.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <CallCTA />

        <section className="mb-10">
          <h2 className="font-serif text-3xl text-primary mb-6">
            {l.name}'de Sunduğumuz Hizmetler
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {l.services.map((s) => {
              const sv = getService(s);
              if (!sv) return null;
              return (
                <Link
                  key={s}
                  to="/service/$slug"
                  params={{ slug: s }}
                  className="rounded-2xl border border-border p-5 hover:border-secondary transition"
                >
                  <div className="font-serif text-lg text-primary">{sv.title}</div>
                  <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {sv.metaDesc}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-serif text-3xl text-primary mb-6">
            {l.name} İçin Sıkça Sorulan Sorular
          </h2>
          <div className="space-y-3">
            {l.localFaqs.map((f) => (
              <details key={f.q} className="rounded-2xl border border-border p-5">
                <summary className="font-serif text-lg text-primary cursor-pointer">{f.q}</summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <MapEmbed />
      </main>
      <SeoFooter />
    </div>
  );
}
