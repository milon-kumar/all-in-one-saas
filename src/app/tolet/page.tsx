import Header from "@/components/Header";
import ToLetCard from "@/components/ToLetCard";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { Button } from "@/components/ui/button";
import divisions from "@/lib/locations/bd-division";
import districts from "@/lib/locations/bd-district";
import Link from "next/link";

export const revalidate = 30;

export default async function ToLetListingPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; district?: string; category?: string }>;
}) {
  const { division, district, category } = await searchParams;
  const supabase = await createClient();
  const { t } = await getDictionary();

  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, modules!inner(slug)")
    .eq("modules.slug", "to-let");

  let query = supabase
    .from("to_lets")
    .select("*, categories(id, name)")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (division) query = query.eq("division_id", division);
  if (district) query = query.eq("district_id", district);
  if (category) query = query.eq("category_id", category);

  const { data: listings } = await query;

  const filteredDistricts = division
    ? districts.filter((d) => d.division_id === division)
    : districts;

  const hasFilters = Boolean(division || district || category);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl flex-1 px-4 py-8">
        <h1 className="mb-6 inline-block border-b-2 border-emerald-700 pb-2 text-2xl font-bold">
          {t["tolet.title"]}
        </h1>

        <form method="get" className="mb-6 flex flex-wrap items-center gap-3">
          <select
            name="division"
            defaultValue={division ?? ""}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
          >
            <option value="">{t["tolet.field.divisionPlaceholder"]}</option>
            {divisions.map((d) => (
              <option key={d.id} value={d.id}>
                {d.bn_name}
              </option>
            ))}
          </select>

          <select
            name="district"
            defaultValue={district ?? ""}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
          >
            <option value="">{t["tolet.field.districtPlaceholder"]}</option>
            {filteredDistricts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.bn_name}
              </option>
            ))}
          </select>

          <select
            name="category"
            defaultValue={category ?? ""}
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
          >
            <option value="">{t["category.filterAll"]}</option>
            {categories?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <Button type="submit" size="sm" className="bg-emerald-700 hover:bg-emerald-800">
            {t["common.filter"]}
          </Button>

          {hasFilters && (
            <Link
              href="/tolet"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t["module.clearFilters"]}
            </Link>
          )}
        </form>

        {(!listings || listings.length === 0) && (
          <p className="py-16 text-center text-muted-foreground">{t["tolet.empty"]}</p>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings?.map((item) => (
            <ToLetCard key={item.id} toLet={item} />
          ))}
        </div>
      </main>
    </>
  );
}