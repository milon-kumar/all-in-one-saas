"use client";

import { useState } from "react";
import { dictionaries, type Locale } from "@/lib/i18n/dictionaries";
import type { ModuleItem } from "@/lib/types";
import { slugify } from "@/lib/slugify";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ModuleForm({
  action,
  module,
  error,
  locale,
}: {
  action: (formData: FormData) => void;
  module?: ModuleItem;
  error?: string;
  locale: Locale;
}) {
  const t = dictionaries[locale];

  const [title, setTitle] = useState(module?.title ?? "");
  const [slug, setSlug] = useState(module?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(false);

  function handleTitleChange(value: string) {
    setTitle(value);
    // ইউজার নিজে slug হাতে পরিবর্তন না করলে, title অনুযায়ী auto-update হবে
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  }

  return (
    <form action={action} className="space-y-5 max-w-2xl">
      {error && (
        <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2">
          {error === "INVALID_META_JSON" ? t["module.field.metaError"] : error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="title">{t["module.field.title"]}</Label>
        <Input
          id="title"
          name="title"
          required
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="slug">{t["module.field.slug"]}</Label>
        <Input
          id="slug"
          name="slug"
          value={slug}
          onChange={(e) => {
            setSlug(e.target.value);
            setSlugTouched(true);
          }}
          placeholder={t["module.field.slugHint"]}
        />
        <p className="text-xs text-muted-foreground">{t["module.field.slugHint"]}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">{t["module.field.description"]}</Label>
        <Textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={module?.description ?? ""}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">{t["module.field.status"]}</Label>
        <select
          id="status"
          name="status"
          defaultValue={module?.status ?? "active"}
          className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm"
        >
          <option value="active">{t["module.statusActive"]}</option>
          <option value="inactive">{t["module.statusInactive"]}</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="meta">{t["module.field.meta"]}</Label>
        <Textarea
          id="meta"
          name="meta"
          rows={5}
          className="font-mono text-sm"
          defaultValue={module ? JSON.stringify(module.meta, null, 2) : "{}"}
          placeholder={t["module.field.metaHint"]}
        />
        <p className="text-xs text-muted-foreground">{t["module.field.metaHint"]}</p>
      </div>

      <Button type="submit">
        {module ? t["form.submitUpdate"] : t["form.submitCreate"]}
      </Button>
    </form>
  );
}