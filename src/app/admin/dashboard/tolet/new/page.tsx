import { createClient } from "@/lib/supabase/server";
import { createToLet } from "../tolet-actions";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import ToLetForm from "@/components/admin/ToLetForm";

export default async function NewToLetPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const { locale, t } = await getDictionary();

  // শুধু "to-let" module এর ক্যাটাগরি দেখাবে, News এর ক্যাটাগরি না
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, modules!inner(slug)")
    .eq("modules.slug", "to-let");

  return (
    <>
      <AdminHeader pageTitle={t["tolet.newTitle"]} />
      <main className="p-6">
        <ToLetForm
          action={createToLet}
          categories={categories ?? []}
          error={error}
          locale={locale}
        />
      </main>
    </>
  );
}