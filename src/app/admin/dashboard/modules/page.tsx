import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteModuleButton from "@/components/admin/DeleteModuleButton";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pencil, Plus } from "lucide-react";

export default async function ModulesListPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q, status } = await searchParams;
  const supabase = await createClient();
  const { t } = await getDictionary();

  let query = supabase
    .from("modules")
    .select("id, title, slug, status, created_at")
    .order("created_at", { ascending: false });

  // Search: title OR description-এ মিলে যাচ্ছে কিনা
  if (q && q.trim()) {
    query = query.or(`title.ilike.%${q}%,description.ilike.%${q}%`);
  }

  // Filter: status
  if (status === "active" || status === "inactive") {
    query = query.eq("status", status);
  }

  const { data: modules } = await query;

  return (
    <>
      <AdminHeader pageTitle={t["module.title"]} />
      <main className="p-6 space-y-4">
        {/* Search + Filter ফর্ম — plain HTML GET form, কোনো JS লাগছে না */}
        <form
          method="get"
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-1 gap-3">
            <Input
              type="text"
              name="q"
              defaultValue={q ?? ""}
              placeholder={t["module.searchPlaceholder"]}
              className="max-w-sm"
            />
            <select
              name="status"
              defaultValue={status ?? ""}
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
            >
              <option value="">{t["module.statusAll"]}</option>
              <option value="active">{t["module.statusActive"]}</option>
              <option value="inactive">{t["module.statusInactive"]}</option>
            </select>
            <Button type="submit" variant="secondary" size="sm">
              {t["module.searchPlaceholder"].split(" ")[0]}
            </Button>
            {(q || status) && (
              <Link
                href="/admin/dashboard/modules"
                className="flex items-center text-sm text-muted-foreground hover:text-foreground"
              >
                {t["module.clearFilters"]}
              </Link>
            )}
          </div>

          <Link
            href="/admin/dashboard/modules/new"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            <Plus className="mr-1 h-4 w-4" />
            {t["module.new"]}
          </Link>
        </form>

        {(!modules || modules.length === 0) && (
          <p className="py-16 text-center text-muted-foreground">{t["module.empty"]}</p>
        )}

        {modules && modules.length > 0 && (
          <div className="overflow-hidden rounded-lg border bg-background">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t["module.colTitle"]}</TableHead>
                  <TableHead>{t["module.colSlug"]}</TableHead>
                  <TableHead>{t["module.colStatus"]}</TableHead>
                  <TableHead>{t["module.colDate"]}</TableHead>
                  <TableHead className="text-right">{t["dashboard.colAction"]}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {modules.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="max-w-xs truncate font-medium">
                      <Link
                        href={`/admin/dashboard/modules/${m.id}`}
                        className="hover:text-red-700 hover:underline"
                      >
                        {m.title}
                      </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground font-mono text-xs">
                      {m.slug}
                    </TableCell>
                    <TableCell>
                      <Badge variant={m.status === "active" ? "default" : "secondary"}>
                        {m.status === "active" ? t["module.statusActive"] : t["module.statusInactive"]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(m.created_at).toLocaleDateString("bn-BD")}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/dashboard/modules/edit/${m.id}`}
                          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <DeleteModuleButton
                          id={m.id}
                          label={t["dashboard.delete"]}
                          confirmMessage={t["dashboard.deleteConfirm"]}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </main>
    </>
  );
}