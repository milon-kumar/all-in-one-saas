"use client";

import { useState, useMemo } from "react";
import divisions from "@/lib/locations/bd-division";
import districts from "@/lib/locations/bd-district";
import type { Locale } from "@/lib/i18n/dictionaries";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { Label } from "@/components/ui/label";

export default function LocationSelect({
  defaultDivisionId,
  defaultDistrictId,
  locale,
}: {
  defaultDivisionId?: string | null;
  defaultDistrictId?: string | null;
  locale: Locale;
}) {
  const t = dictionaries[locale];
  const [divisionId, setDivisionId] = useState(defaultDivisionId ?? "");

  // নির্বাচিত division অনুযায়ী district ফিল্টার করা হচ্ছে
  const filteredDistricts = useMemo(
    () => districts.filter((d) => d.division_id === divisionId),
    [divisionId]
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="division_id">{t["tolet.field.division"]}</Label>
        <select
          id="division_id"
          name="division_id"
          value={divisionId}
          onChange={(e) => setDivisionId(e.target.value)}
          className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm"
        >
          <option value="">{t["tolet.field.divisionPlaceholder"]}</option>
          {divisions.map((d) => (
            <option key={d.id} value={d.id}>
              {locale === "bn" ? d.bn_name : d.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="district_id">{t["tolet.field.district"]}</Label>
        <select
          id="district_id"
          name="district_id"
          defaultValue={defaultDistrictId ?? ""}
          disabled={!divisionId}
          className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm disabled:opacity-50"
        >
          <option value="">{t["tolet.field.districtPlaceholder"]}</option>
          {filteredDistricts.map((d) => (
            <option key={d.id} value={d.id}>
              {locale === "bn" ? d.bn_name : d.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}