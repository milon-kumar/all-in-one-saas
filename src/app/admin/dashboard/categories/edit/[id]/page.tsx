import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateCategory } from "../../category-actions";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import CategoryForm from "@/components/admin/CategoryForm";

export default async function EditCategoryPage({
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

  const [{ data: category }, { data: modules }] = await Promise.all([
    supabase.from("categories").select("*").eq("id", id).single(),
    supabase.from("modules").select("id, title").order("title"),
  ]);

  if (!category) notFound();

  const updateWithId = updateCategory.bind(null, id);

  return (
    <>
      <AdminHeader pageTitle={t["category.editTitle"]} />
      <main className="p-6">
        <CategoryForm
          action={updateWithId}
          category={category}
          modules={modules ?? []}
          error={error}
          locale={locale}
        />
      </main>
    </>
  );
}