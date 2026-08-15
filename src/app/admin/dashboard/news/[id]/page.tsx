import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteNewsButton from "@/components/admin/DeleteNewsButton";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Pencil, ExternalLink } from "lucide-react";

export default async function NewsDetailAdminPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { t } = await getDictionary();

  const { data: article } = await supabase
    .from("news")
    .select("*, categories(name, slug)")
    .eq("id", id)
    .single();

  if (!article) notFound();

  return (
    <>
      <AdminHeader pageTitle={t["details.title"]} />
      <main className="max-w-3xl space-y-6 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Badge variant={article.is_published ? "default" : "secondary"}>
                {article.is_published ? t["dashboard.published"] : t["dashboard.draft"]}
              </Badge>
              {article.categories?.name && (
                <Badge variant="outline">{article.categories.name}</Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold">{article.title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {t["details.publishedAt"]}: {new Date(article.published_at).toLocaleString("bn-BD")}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Link
              href={`/admin/dashboard/news/edit/${article.id}`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              <Pencil className="mr-1 h-3.5 w-3.5" />
              {t["dashboard.edit"]}
            </Link>
            <DeleteNewsButton
              id={article.id}
              label={t["dashboard.delete"]}
              confirmMessage={t["dashboard.deleteConfirm"]}
            />
          </div>
        </div>

        {article.cover_image_url && (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
            <Image
              src={article.cover_image_url}
              alt={article.title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
        )}

        {article.excerpt && (
          <p className="border-l-2 border-red-700 pl-3 italic text-muted-foreground">
            {article.excerpt}
          </p>
        )}

        <article className="whitespace-pre-wrap text-sm leading-relaxed">
          {article.content}
        </article>

        {article.is_published && (
          <Link
            href={`/news/${article.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1 text-sm text-red-700 hover:underline"
          >
            {t["details.viewPublic"]} <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        )}
      </main>
    </>
  );
}