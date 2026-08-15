import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteCategoryButton from "@/components/admin/DeleteCategoryButton";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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

export default async function CategoriesListPage({
  searchParams,
}: {
  searchParams: Promise<{ module?: string }>;
}) {
  const { module: moduleFilter } = await searchParams;
  const supabase = await createClient();
  const { t } = await getDictionary();

  // Filter dropdown populate করার জন্য সব module আনছি
  const { data: modules } = await supabase
    .from("modules")
    .select("id, title")
    .order("title");

  let query = supabase
    .from("categories")
    .select("id, name, slug, created_at, modules(id, title)")
    .order("name");

  if (moduleFilter) {
    query = query.eq("module_id", moduleFilter);
  }

  const { data: categories } = await query;

  return (
    <>
      <AdminHeader pageTitle={t["category.title"]} />
      <main className="p-6 space-y-4">
        <form
          method="get"
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <select
              name="module"
              defaultValue={moduleFilter ?? ""}
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
            >
              <option value="">{t["category.filterAll"]}</option>
              {modules?.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>
            <Button type="submit" variant="secondary" size="sm">
              {t["category.filterModule"]}
            </Button>
            {moduleFilter && (
              <Link
                href="/admin/dashboard/categories"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                {t["module.clearFilters"]}
              </Link>
            )}
          </div>

          <Link
            href="/admin/dashboard/categories/new"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            <Plus className="mr-1 h-4 w-4" />
            {t["category.new"]}
          </Link>
        </form>

        {(!categories || categories.length === 0) && (
          <p className="py-16 text-center text-muted-foreground">{t["category.empty"]}</p>
        )}

        {categories && categories.length > 0 && (
          <div className="overflow-hidden rounded-lg border bg-background">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t["category.colName"]}</TableHead>
                  <TableHead>{t["category.colSlug"]}</TableHead>
                  <TableHead>{t["category.colModule"]}</TableHead>
                  <TableHead className="text-right">{t["dashboard.colAction"]}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((c) => {
                  const mod = c.modules as unknown as { id: string; title: string } | null;
                  return (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/admin/dashboard/categories/${c.id}`}
                          className="hover:text-red-700 hover:underline"
                        >
                          {c.name}
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground font-mono text-xs">
                        {c.slug}
                      </TableCell>
                      <TableCell>
                        {mod ? (
                          <Badge variant="outline">{mod.title}</Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            {t["category.noModule"]}
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/dashboard/categories/edit/${c.id}`}
                            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          <DeleteCategoryButton
                            id={c.id}
                            label={t["dashboard.delete"]}
                            confirmMessage={t["dashboard.deleteConfirm"]}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </main>
    </>
  );
}