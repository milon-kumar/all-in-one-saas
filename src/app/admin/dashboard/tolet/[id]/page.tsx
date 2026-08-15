import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteToLetButton from "@/components/admin/DeleteToLetButton";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import divisions from "@/lib/locations/bd-division";
import districts from "@/lib/locations/bd-district";
import { Pencil } from "lucide-react";

export default async function ToLetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { t } = await getDictionary();

  const { data: toLet } = await supabase
    .from("to_lets")
    .select("*, categories(name)")
    .eq("id", id)
    .single();

  if (!toLet) notFound();

  const cat = toLet.categories as unknown as { name: string } | null;
  const division = divisions.find((d) => d.id === toLet.division_id);
  const district = districts.find((d) => d.id === toLet.district_id);

  return (
    <>
      <AdminHeader pageTitle={t["tolet.detailsTitle"]} />
      <main className="max-w-3xl space-y-6 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Badge variant={toLet.is_published ? "default" : "secondary"}>
                {toLet.is_published ? t["dashboard.published"] : t["dashboard.draft"]}
              </Badge>
              {cat?.name && <Badge variant="outline">{cat.name}</Badge>}
            </div>
            <h1 className="text-2xl font-bold">{toLet.title}</h1>
            {toLet.sub_title && (
              <p className="mt-1 text-muted-foreground">{toLet.sub_title}</p>
            )}
            <p className="mt-1 text-sm text-muted-foreground">
              {district?.bn_name ?? ""} {division ? `, ${division.bn_name}` : ""}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Link
              href={`/admin/dashboard/tolet/edit/${toLet.id}`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              <Pencil className="mr-1 h-3.5 w-3.5" />
              {t["dashboard.edit"]}
            </Link>
            <DeleteToLetButton
              id={toLet.id}
              label={t["dashboard.delete"]}
              confirmMessage={t["dashboard.deleteConfirm"]}
            />
          </div>
        </div>

        {toLet.image_url && (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
            <Image src={toLet.image_url} alt={toLet.title} fill className="object-cover" sizes="100vw" />
          </div>
        )}

        {toLet.description && (
          <div
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: toLet.description }}
          />
        )}

        <div className="rounded-lg border p-4">
          <h2 className="mb-2 text-sm font-semibold">{t["tolet.field.contactInfo"]}</h2>
          <dl className="grid grid-cols-2 gap-2 text-sm">
            {Object.entries(toLet.contact_info || {}).map(([key, value]) =>
              value ? (
                <div key={key}>
                  <dt className="text-xs text-muted-foreground">{key}</dt>
                  <dd>{value as string}</dd>
                </div>
              ) : null
            )}
          </dl>
        </div>
      </main>
    </>
  );
}