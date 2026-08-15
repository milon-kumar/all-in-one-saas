import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import StatCard from "@/components/admin/StatCard";
import { Badge } from "@/components/ui/badge";
import { FileText, CheckCircle2, PenLine, FolderOpen } from "lucide-react";

export default async function DashboardOverviewPage() {
  const supabase = await createClient();
  const { t } = await getDictionary();

  const [
    { count: totalCount },
    { count: publishedCount },
    { count: draftCount },
    { count: categoryCount },
    { data: recent },
  ] = await Promise.all([
    supabase.from("news").select("*", { count: "exact", head: true }),
    supabase.from("news").select("*", { count: "exact", head: true }).eq("is_published", true),
    supabase.from("news").select("*", { count: "exact", head: true }).eq("is_published", false),
    supabase.from("categories").select("*", { count: "exact", head: true }),
    supabase
      .from("news")
      .select("id, title, is_published, created_at, categories(name)")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return (
    <>
      <AdminHeader pageTitle={t["sidebar.dashboard"]} />
      <main className="p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={FileText} label={t["overview.total"]} value={totalCount ?? 0} />
          <StatCard icon={CheckCircle2} label={t["dashboard.published"]} value={publishedCount ?? 0} />
          <StatCard icon={PenLine} label={t["dashboard.draft"]} value={draftCount ?? 0} />
          <StatCard icon={FolderOpen} label={t["overview.categories"]} value={categoryCount ?? 0} />
        </div>

        <div className="rounded-lg border bg-background">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <h2 className="text-sm font-semibold">{t["overview.recent"]}</h2>
            <Link href="/admin/dashboard/news" className="text-xs text-red-700 hover:underline">
              {t["overview.viewAll"]}
            </Link>
          </div>
          <div className="divide-y">
            {recent && recent.length > 0 ? (
              recent.map((a) => (
                <Link
                  key={a.id}
                  href={`/admin/dashboard/news/${a.id}`}
                  className="flex items-center justify-between px-4 py-3 hover:bg-muted/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{a.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {(a.categories as unknown as { name: string } | null)?.name ?? "—"}
                    </p>
                  </div>
                  <Badge variant={a.is_published ? "default" : "secondary"}>
                    {a.is_published ? t["dashboard.published"] : t["dashboard.draft"]}
                  </Badge>
                </Link>
              ))
            ) : (
              <p className="px-4 py-6 text-sm text-muted-foreground">{t["dashboard.empty"]}</p>
            )}
          </div>
        </div>
      </main>
    </>
  );
}