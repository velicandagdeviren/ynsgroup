import { createFileRoute, Link } from "@tanstack/react-router";
import { posts } from "@/lib/seo/blog-data";
import { SeoHeader, SeoFooter, Breadcrumbs } from "@/components/seo/SeoPage";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog | YNS Group Böcek İlaçlama İstanbul" },
      {
        name: "description",
        content: "Böcek ilaçlama, haşere kontrolü, fare ve tahtakurusu hakkında uzman rehberler.",
      },
      { property: "og:title", content: "Blog | YNS Group" },
      { property: "og:description", content: "Haşere kontrolü uzman rehberleri." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SeoHeader />
      <main className="max-w-[1100px] mx-auto px-5 pt-8 pb-16">
        <Breadcrumbs items={[{ label: "Anasayfa", to: "/" }, { label: "Blog" }]} />
        <header className="mt-8 mb-12">
          <div className="text-xs uppercase tracking-[0.2em] text-secondary">Blog</div>
          <h1 className="mt-3 font-serif text-5xl text-primary">Uzman Rehberleri</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Böcek ilaçlama, haşere kontrolü ve önleyici tedbirler hakkında uzman içerikler.
          </p>
        </header>
        <div className="grid md:grid-cols-2 gap-5">
          {posts.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="rounded-2xl border border-border p-6 hover:border-secondary hover:shadow-md transition bg-card"
            >
              <div className="text-xs uppercase tracking-widest text-secondary">
                {p.category} · {p.readTime}
              </div>
              <h2 className="mt-3 font-serif text-2xl text-primary leading-tight">{p.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{p.excerpt}</p>
              <div className="mt-4 text-xs text-muted-foreground">{p.date}</div>
            </Link>
          ))}
        </div>
      </main>
      <SeoFooter />
    </div>
  );
}
