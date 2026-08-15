import { createClient } from "@/lib/supabase/server";
import { createNews } from "../news-actions";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import NewsForm from "@/components/admin/NewsForm";

export default async function NewArticlePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const { locale, t } = await getDictionary();
  const { data: categories } = await supabase.from("categories").select("*").order("name");

  return (
    <>
      <AdminHeader pageTitle={t["form.newTitle"]} />
      <main className="p-6">
        <NewsForm
          action={createNews}
          categories={categories ?? []}
          error={error}
          locale={locale}
        />
      </main>
    </>
  );
}