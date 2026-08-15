import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteCategoryButton from "@/components/admin/DeleteCategoryButton";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Pencil } from "lucide-react";

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { t } = await getDictionary();

  const { data: category } = await supabase
    .from("categories")
    .select("*, modules(id, title)")
    .eq("id", id)
    .single();

  if (!category) notFound();

  const mod = category.modules as unknown as { id: string; title: string } | null;

  return (
    <>
      <AdminHeader pageTitle={t["category.detailsTitle"]} />
      <main className="max-w-2xl space-y-6 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            {mod && <Badge variant="outline" className="mb-2">{mod.title}</Badge>}
            <h1 className="text-2xl font-bold">{category.name}</h1>
            <p className="mt-1 font-mono text-sm text-muted-foreground">{category.slug}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Link
              href={`/admin/dashboard/categories/edit/${category.id}`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              <Pencil className="mr-1 h-3.5 w-3.5" />
              {t["dashboard.edit"]}
            </Link>
            <DeleteCategoryButton
              id={category.id}
              label={t["dashboard.delete"]}
              confirmMessage={t["dashboard.deleteConfirm"]}
            />
          </div>
        </div>
      </main>
    </>
  );
}