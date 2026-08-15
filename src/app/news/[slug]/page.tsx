import Header from "@/components/Header";
import NewsCard from "@/components/NewsCard";
import ViewTracker from "@/components/ViewTracker";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const revalidate = 30;

async function getArticle(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("news")
    .select("*, categories(id, name, slug)")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt ?? undefined };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  const { t } = await getDictionary();

  if (!article) notFound();

  const supabase = await createClient();
  const { data: related } = article.category_id
    ? await supabase
        .from("news")
        .select("*, categories(id, name, slug)")
        .eq("is_published", true)
        .eq("category_id", article.category_id)
        .neq("id", article.id)
        .order("published_at", { ascending: false })
        .limit(3)
    : { data: [] };

  return (
    <>
      <Header />
      <ViewTracker contentType="news" contentId={article.id} />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 py-10">
          {article.categories?.name && (
            <Link
              href={`/category/${article.categories.slug}`}
              className="inline-block rounded-full bg-red-700 px-3 py-1 text-xs font-semibold text-white hover:bg-red-800"
            >
              {article.categories.name}
            </Link>
          )}
          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {formatDate(article.published_at)}
          </p>

          {article.cover_image_url && (
            <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl bg-muted shadow-md">
              <Image
                src={article.cover_image_url}
                alt={article.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          )}

          {article.excerpt && (
            <p className="mt-6 border-l-4 border-red-700 pl-4 text-lg italic text-muted-foreground">
              {article.excerpt}
            </p>
          )}

          <div className="prose prose-lg mt-8 max-w-none whitespace-pre-wrap leading-relaxed">
            {article.content}
          </div>
        </article>

        {related && related.length > 0 && (
          <section className="border-t bg-muted/30">
            <div className="mx-auto max-w-6xl px-4 py-10">
              <h2 className="mb-5 inline-block border-b-2 border-red-700 pb-2 text-xl font-bold">
                {t["news.related"]}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <NewsCard key={r.id} article={r} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}