import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import UserMenu from "@/components/admin/UserMenu";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function AdminHeader({ pageTitle }: { pageTitle: string }) {
  const supabase = await createClient();
  const { locale, t } = await getDictionary();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <h1 className="text-sm font-semibold">{pageTitle}</h1>
      <div className="ml-auto flex items-center gap-3">
        
        <LanguageSwitcher locale={locale} />
        <UserMenu
          email={user?.email ?? ""}
          settingsLabel={t["sidebar.settings"]}
          logoutLabel={t["dashboard.logout"]}
        />
      </div>
    </header>
  );
}