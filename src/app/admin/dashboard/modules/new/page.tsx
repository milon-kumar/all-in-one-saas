import { createModule } from "../module-actions";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import ModuleForm from "@/components/admin/ModuleForm";

export default async function NewModulePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const { locale, t } = await getDictionary();

  return (
    <>
      <AdminHeader pageTitle={t["module.newTitle"]} />
      <main className="p-6">
        <ModuleForm action={createModule} error={error} locale={locale} />
      </main>
    </>
  );
}