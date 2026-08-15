import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateModule } from "../../module-actions";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import ModuleForm from "@/components/admin/ModuleForm";

export default async function EditModulePage({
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

  const { data: module } = await supabase.from("modules").select("*").eq("id", id).single();

  if (!module) notFound();

  const updateWithId = updateModule.bind(null, id);

  return (
    <>
      <AdminHeader pageTitle={t["module.editTitle"]} />
      <main className="p-6">
        <ModuleForm action={updateWithId} module={module} error={error} locale={locale} />
      </main>
    </>
  );
}