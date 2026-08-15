import { createClient } from "@/lib/supabase/server";
import { createCategory } from "../category-actions";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import CategoryForm from "@/components/admin/CategoryForm";

export default async function NewCategoryPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const { locale, t } = await getDictionary();

  const { data: modules } = await supabase.from("modules").select("id, title").order("title");

  return (
    <>
      <AdminHeader pageTitle={t["category.newTitle"]} />
      <main className="p-6">
        <CategoryForm
          action={createCategory}
          modules={modules ?? []}
          error={error}
          locale={locale}
        />
      </main>
    </>
  );
}