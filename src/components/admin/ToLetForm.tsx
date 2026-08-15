"use client";

import { useState } from "react";
import { dictionaries, type Locale } from "@/lib/i18n/dictionaries";
import type { ToLet } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import RichTextEditor from "@/components/ui/rich-text-editor";
import ContactInfoEditor from "./ContactInfoEditor";
import LocationSelect from "./LocationSelect";

export default function ToLetForm({
  action,
  toLet,
  categories,
  error,
  locale,
}: {
  action: (formData: FormData) => void;
  toLet?: ToLet;
  categories: { id: string; name: string }[];
  error?: string;
  locale: Locale;
}) {
  const t = dictionaries[locale];
  const [title, setTitle] = useState(toLet?.title ?? "");

  return (
    <form action={action} className="space-y-6 max-w-3xl">
      {error && (
        <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="category_id">{t["tolet.field.category"]}</Label>
        <select
          id="category_id"
          name="category_id"
          defaultValue={toLet?.category_id ?? ""}
          className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm"
        >
          <option value="">{t["tolet.field.categoryPlaceholder"]}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title">{t["tolet.field.title"]}</Label>
        <Input
          id="title"
          name="title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="sub_title">{t["tolet.field.subTitle"]}</Label>
        <Input id="sub_title" name="sub_title" defaultValue={toLet?.sub_title ?? ""} />
      </div>

      <div className="space-y-2">
        <Label>{t["tolet.field.description"]}</Label>
        <RichTextEditor name="description" defaultValue={toLet?.description ?? ""} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">{t["tolet.field.image"]}</Label>
        <Input id="image" name="image" type="file" accept="image/*" />
      </div>

      <LocationSelect
        defaultDivisionId={toLet?.division_id}
        defaultDistrictId={toLet?.district_id}
        locale={locale}
      />

      <div className="space-y-2">
        <Label htmlFor="available_from">{t["tolet.field.availableFrom"]}</Label>
        <Input
          id="available_from"
          name="available_from"
          type="date"
          defaultValue={toLet?.available_from ?? ""}
          className="max-w-xs"
        />
      </div>

      <div className="space-y-3 rounded-lg border p-4">
        <Label className="text-sm font-semibold">{t["tolet.field.contactInfo"]}</Label>
        <ContactInfoEditor defaultValue={toLet?.contact_info} locale={locale} />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="is_published"
          name="is_published"
          defaultChecked={toLet ? toLet.is_published : true}
        />
        <Label htmlFor="is_published" className="font-normal">
          {t["form.publishCheckbox"]}
        </Label>
      </div>

      <Button type="submit">
        {toLet ? t["form.submitUpdate"] : t["form.submitCreate"]}
      </Button>
    </form>
  );
}