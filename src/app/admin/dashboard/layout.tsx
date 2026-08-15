import { cookies } from "next/headers";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar from "@/components/admin/AppSidebar";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false";
  const { t } = await getDictionary();

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar t={t} />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}