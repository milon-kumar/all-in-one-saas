import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import LanguageOptionCard from "@/components/admin/LanguageOptionCard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { locale, t } = await getDictionary();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      <AdminHeader pageTitle={t["sidebar.settings"]} />
      <main className="max-w-2xl space-y-6 p-6">
        <Card>
          <CardHeader>
            <CardTitle>{t["settings.account"]}</CardTitle>
            <CardDescription>{user?.email}</CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t["settings.language"]}</CardTitle>
            <CardDescription>{t["settings.languageDesc"]}</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <LanguageOptionCard value="bn" label="বাংলা" current={locale} />
            <LanguageOptionCard value="en" label="English" current={locale} />
          </CardContent>
        </Card>
      </main>
    </>
  );
}