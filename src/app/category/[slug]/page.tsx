import Header from "@/components/Header";
import NewsCard from "@/components/NewsCard";
import ToLetCard from "@/components/ToLetCard";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";

export const revalidate = 30;

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const { t } = await getDictionary();

  const { data: category } = await supabase
    .from("categories")
    .select("id, name, slug, modules(slug, title)")
    .eq("slug", slug)
    .single();

  if (!category) notFound();

  const mod = category.modules as unknown as { slug: string; title: string } | null;

  // ============ To-Let module হলে ============
  if (mod?.slug === "to-let") {
    const { data: listings } = await supabase
      .from("to_lets")
      .select("*, categories(id, name)")
      .eq("is_published", true)
      .eq("category_id", category.id)
      .order("created_at", { ascending: false });

    return (
      <>
        <Header />
        <main className="mx-auto max-w-6xl flex-1 px-4 py-8">
          <h1 className="mb-6 inline-block border-b-2 border-emerald-700 pb-2 text-2xl font-bold">
            {category.name}
          </h1>
          {(!listings || listings.length === 0) && (
            <p className="py-12 text-muted-foreground">{t["tolet.empty"]}</p>
          )}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listings?.map((item) => (
              <ToLetCard key={item.id} toLet={item} />
            ))}
          </div>
        </main>
      </>
    );
  }

  // ============ ডিফল্ট: News module ============
  const { data: articles } = await supabase
    .from("news")
    .select("*, categories(id, name, slug)")
    .eq("is_published", true)
    .eq("category_id", category.id)
    .order("published_at", { ascending: false });

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl flex-1 px-4 py-8">
        <h1 className="mb-6 inline-block border-b-2 border-red-700 pb-2 text-2xl font-bold">
          {category.name}
        </h1>
        {(!articles || articles.length === 0) && (
          <p className="py-12 text-muted-foreground">{t["category.empty"]}</p>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles?.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </main>
    </>
  );
}