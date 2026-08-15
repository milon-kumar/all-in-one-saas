"use client";

import { useState } from "react";
import { dictionaries, type Locale } from "@/lib/i18n/dictionaries";
import type { Category, ModuleOption } from "@/lib/types";
import { slugify } from "@/lib/slugify";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CategoryForm({
  action,
  category,
  modules,
  error,
  locale,
}: {
  action: (formData: FormData) => void;
  category?: Category;
  modules: ModuleOption[];
  error?: string;
  locale: Locale;
}) {
  const t = dictionaries[locale];

  const [name, setName] = useState(category?.name ?? "");
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(false);

  function handleNameChange(value: string) {
    setName(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  }

  return (
    <form action={action} className="space-y-5 max-w-xl">
      {error && (
        <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="name">{t["category.field.name"]}</Label>
        <Input
          id="name"
          name="name"
          required
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="slug">{t["category.field.slug"]}</Label>
        <Input
          id="slug"
          name="slug"
          value={slug}
          onChange={(e) => {
            setSlug(e.target.value);
            setSlugTouched(true);
          }}
        />
        <p className="text-xs text-muted-foreground">{t["category.field.slugHint"]}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="module_id">{t["category.field.module"]}</Label>
        <select
          id="module_id"
          name="module_id"
          defaultValue={category?.module_id ?? ""}
          className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm"
        >
          <option value="">{t["category.field.modulePlaceholder"]}</option>
          {modules.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>
      </div>

      <Button type="submit">
        {category ? t["form.submitUpdate"] : t["form.submitCreate"]}
      </Button>
    </form>
  );
}