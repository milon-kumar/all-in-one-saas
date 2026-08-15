import Header from "@/components/Header";
import NewsCard from "@/components/NewsCard";
import ToLetCard from "@/components/ToLetCard";
import SectionHeader from "@/components/SectionHeader";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import TrackedLink from "@/components/TrackedLink";
import Image from "next/image";

export const revalidate = 30;

export default async function HomePage() {
  const supabase = await createClient();
  const { t } = await getDictionary();

  const [{ data: news }, { data: toLets }] = await Promise.all([
    supabase
      .from("news")
      .select("*, categories(id, name, slug)")
      .eq("is_published", true)
      .order("published_at", { ascending: false })
      .limit(9),
    supabase
      .from("to_lets")
      .select("*, categories(id, name)")
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .limit(6),
  ]);

  const [lead, ...restNews] = news ?? [];

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* ============ HERO SECTION ============ */}
        {lead && (
          <section className="border-b bg-gradient-to-b from-muted/50 to-background">
            <div className="mx-auto max-w-6xl px-4 py-10">
              <TrackedLink
                href={`/news/${lead.slug}`}
                contentType="news"
                contentId={lead.id}
                className="group grid gap-6 md:grid-cols-2 md:items-center"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted shadow-md">
                  {lead.cover_image_url ? (
                    <Image
                      src={lead.cover_image_url}
                      alt={lead.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      ছবি নেই
                    </div>
                  )}
                </div>
                <div>
                  {lead.categories?.name && (
                    <span className="inline-block rounded-full bg-red-700 px-3 py-1 text-xs font-semibold text-white">
                      {lead.categories.name}
                    </span>
                  )}
                  <h1 className="mt-3 text-3xl font-bold leading-tight transition-colors group-hover:text-red-700 sm:text-4xl">
                    {lead.title}
                  </h1>
                  {lead.excerpt && (
                    <p className="mt-4 line-clamp-3 text-muted-foreground">{lead.excerpt}</p>
                  )}
                </div>
              </TrackedLink>
            </div>
          </section>
        )}

        <div className="mx-auto max-w-6xl space-y-14 px-4 py-10">
          {/* ============ NEWS SECTION ============ */}
          {restNews.length > 0 && (
            <section>
              <SectionHeader
                title={t["home.recent"]}
                href="/news"
                viewAllLabel={t["overview.viewAll"]}
                accentColor="red"
              />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {restNews.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}

          {/* ============ TO-LET SECTION ============ */}
          {toLets && toLets.length > 0 && (
            <section>
              <SectionHeader
                title={t["tolet.title"]}
                href="/tolet"
                viewAllLabel={t["overview.viewAll"]}
                accentColor="emerald"
              />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {toLets.map((item) => (
                  <ToLetCard key={item.id} toLet={item} />
                ))}
              </div>
            </section>
          )}

          {!lead && (!toLets || toLets.length === 0) && (
            <p className="py-24 text-center text-muted-foreground">{t["home.empty"]}</p>
          )}
        </div>
      </main>
    </>
  );
}