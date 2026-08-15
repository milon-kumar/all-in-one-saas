import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteToLetButton from "@/components/admin/DeleteToLetButton";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import divisions from "@/lib/locations/bd-division";
import districts from "@/lib/locations/bd-district";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pencil, Plus } from "lucide-react";

export default async function ToLetListPage() {
  const supabase = await createClient();
  const { t } = await getDictionary();

  const { data: listings } = await supabase
    .from("to_lets")
    .select("id, title, is_published, division_id, district_id, categories(name)")
    .order("created_at", { ascending: false });

  return (
    <>
      <AdminHeader pageTitle={t["tolet.title"]} />
      <main className="p-6 space-y-4">
        <div className="flex items-center justify-end">
          <Link
            href="/admin/dashboard/tolet/new"
            className={cn(buttonVariants({ size: "sm" }))}
          >
            <Plus className="mr-1 h-4 w-4" />
            {t["tolet.new"]}
          </Link>
        </div>

        {(!listings || listings.length === 0) && (
          <p className="py-16 text-center text-muted-foreground">{t["tolet.empty"]}</p>
        )}

        {listings && listings.length > 0 && (
          <div className="overflow-hidden rounded-lg border bg-background">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t["tolet.colTitle"]}</TableHead>
                  <TableHead>{t["tolet.colCategory"]}</TableHead>
                  <TableHead>{t["tolet.colLocation"]}</TableHead>
                  <TableHead>{t["tolet.colStatus"]}</TableHead>
                  <TableHead className="text-right">{t["dashboard.colAction"]}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {listings.map((l) => {
                  const cat = l.categories as unknown as { name: string } | null;
                  const division = divisions.find((d) => d.id === l.division_id);
                  const district = districts.find((d) => d.id === l.district_id);
                  return (
                    <TableRow key={l.id}>
                      <TableCell className="max-w-xs truncate font-medium">
                        <Link
                          href={`/admin/dashboard/tolet/${l.id}`}
                          className="hover:text-red-700 hover:underline"
                        >
                          {l.title}
                        </Link>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{cat?.name ?? "—"}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {district?.bn_name ?? division?.bn_name ?? "—"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={l.is_published ? "default" : "secondary"}>
                          {l.is_published ? t["dashboard.published"] : t["dashboard.draft"]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/dashboard/tolet/edit/${l.id}`}
                            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          <DeleteToLetButton
                            id={l.id}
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