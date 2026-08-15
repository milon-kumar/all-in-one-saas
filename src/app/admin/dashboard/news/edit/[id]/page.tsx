import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateNews } from "../../news-actions";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import NewsForm from "@/components/admin/NewsForm";

export default async function EditArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const supabase = await createClient();
  const { locale, t } = await getDictionary();

  const [{ data: article }, { data: categories }] = await Promise.all([
    supabase.from("news").select("*").eq("id", id).single(),
    supabase.from("categories").select("*").order("name"),
  ]);

  if (!article) notFound();

  const updateWithId = updateNews.bind(null, id);

  return (
    <>
      <AdminHeader pageTitle={t["form.editTitle"]} />
      <main className="p-6">
        <NewsForm
          action={updateWithId}
          categories={categories ?? []}
          article={article}
          error={error}
          locale={locale}
        />
      </main>
    </>
  );
}