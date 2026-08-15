"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Newspaper, Boxes, FolderTree, Home, Settings } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const navItems = [
  { key: "sidebar.dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { key: "sidebar.categories", href: "/admin/dashboard/categories", icon: FolderTree },
  { key: "sidebar.news", href: "/admin/dashboard/news", icon: Newspaper },
  // { key: "sidebar.modules", href: "/admin/dashboard/modules", icon: Boxes },
    { key: "sidebar.tolet", href: "/admin/dashboard/tolet", icon: Home },
  { key: "sidebar.settings", href: "/admin/dashboard/settings", icon: Settings },
];

export default function AppSidebar({ t }: { t: Record<string, string> }) {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-1.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-red-700 text-white font-bold text-sm">
            নি
          </div>
          <span className="font-bold text-sm truncate group-data-[collapsible=icon]:hidden">
            {t["app.title"]}
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t["sidebar.menu"]}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive =
                  item.href === "/admin/dashboard"
                    ? pathname === "/admin/dashboard"
                    : pathname.startsWith(item.href);
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton isActive={isActive} tooltip={t[item.key]}>
                      <Link href={item.href} className="flex gap-3">
                        <item.icon />
                        <span>{t[item.key]}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}