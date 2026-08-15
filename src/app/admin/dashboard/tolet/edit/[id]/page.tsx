import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateToLet } from "../../tolet-actions";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import ToLetForm from "@/components/admin/ToLetForm";

export default async function EditToLetPage({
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

  const [{ data: toLet }, { data: categories }] = await Promise.all([
    supabase.from("to_lets").select("*").eq("id", id).single(),
    supabase.from("categories").select("id, name, modules!inner(slug)").eq("modules.slug", "to-let"),
  ]);

  if (!toLet) notFound();

  const updateWithId = updateToLet.bind(null, id);

  return (
    <>
      <AdminHeader pageTitle={t["tolet.editTitle"]} />
      <main className="p-6">
        <ToLetForm
          action={updateWithId}
          toLet={toLet}
          categories={categories ?? []}
          error={error}
          locale={locale}
        />
      </main>
    </>
  );
}