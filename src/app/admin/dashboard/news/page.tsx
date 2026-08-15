import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteNewsButton from "@/components/admin/DeleteNewsButton";
import { buttonVariants } from "@/components/ui/button";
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

export default async function NewsListPage() {
  const supabase = await createClient();
  const { t } = await getDictionary();

  const { data: articles } = await supabase
    .from("news")
    .select("id, title, is_published, published_at, categories(name)")
    .order("created_at", { ascending: false });

  return (
    <>
      <AdminHeader pageTitle={t["sidebar.news"]} />
      <main className="p-6 space-y-4">
        <div className="flex items-center justify-end">
          <Link
            href="/admin/dashboard/news/new"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            <Plus className="mr-1 h-4 w-4" />
            {t["dashboard.newButton"]}
          </Link>
        </div>

        {(!articles || articles.length === 0) && (
          <p className="py-16 text-center text-muted-foreground">{t["dashboard.empty"]}</p>
        )}

        {articles && articles.length > 0 && (
          <div className="overflow-hidden rounded-lg border bg-background">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t["dashboard.colTitle"]}</TableHead>
                  <TableHead>{t["dashboard.colCategory"]}</TableHead>
                  <TableHead>{t["dashboard.colStatus"]}</TableHead>
                  <TableHead>{t["dashboard.colDate"]}</TableHead>
                  <TableHead className="text-right">{t["dashboard.colAction"]}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {articles.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell className="max-w-xs truncate font-medium">
                      <Link
                        href={`/admin/dashboard/news/${a.id}`}
                        className="hover:text-red-700 hover:underline"
                      >
                        {a.title}
                      </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {(a.categories as unknown as { name: string } | null)?.name ?? "—"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={a.is_published ? "default" : "secondary"}>
                        {a.is_published ? t["dashboard.published"] : t["dashboard.draft"]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(a.published_at).toLocaleDateString("bn-BD")}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/dashboard/news/edit/${a.id}`}
                          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <DeleteNewsButton
                          id={a.id}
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