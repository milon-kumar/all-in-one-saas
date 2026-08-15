import Header from "@/components/Header";
import NewsCard from "@/components/NewsCard";
import ArchiveSidebar from "@/components/ArchiveSidebar";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildArchive } from "@/lib/archive";

export const revalidate = 30;

export default async function NewsListingPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string; month?: string }>;
}) {
  const { year, month } = await searchParams;
  const supabase = await createClient();
  const { locale, t } = await getDictionary();

  // Archive sidebar-এর জন্য শুধু তারিখ আনছি (হালকা query)
  const { data: allDates } = await supabase
    .from("news")
    .select("published_at")
    .eq("is_published", true);

  const archive = buildArchive((allDates ?? []).map((d) => d.published_at));

  let query = supabase
    .from("news")
    .select("*, categories(id, name, slug)")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  if (year) {
    const y = parseInt(year, 10);
    const m = month ? parseInt(month, 10) : null;
    const start = m ? `${y}-${String(m).padStart(2, "0")}-01` : `${y}-01-01`;
    const endDate = m ? new Date(y, m, 1) : new Date(y + 1, 0, 1);
    const end = endDate.toISOString().slice(0, 10);
    query = query.gte("published_at", start).lt("published_at", end);
  }

  const { data: articles } = await query;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl flex-1 px-4 py-8">
        <h1 className="mb-6 inline-block border-b-2 border-red-700 pb-2 text-2xl font-bold">
          {t["home.recent"]}
        </h1>
        <div className="flex flex-col gap-6 lg:flex-row">
          <ArchiveSidebar
            years={archive}
            activeYear={year ? parseInt(year, 10) : undefined}
            activeMonth={month ? parseInt(month, 10) : undefined}
            locale={locale}
            title={t["archive.title"]}
          />
          <div className="flex-1">
            {(!articles || articles.length === 0) && (
              <p className="py-16 text-center text-muted-foreground">{t["home.empty"]}</p>
            )}
            {articles && articles.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((a) => (
                  <NewsCard key={a.id} article={a} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}