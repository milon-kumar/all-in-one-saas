import type { Category, NewsArticle } from "@/lib/types";
import type { Locale } from "@/lib/i18n/dictionaries";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

export default function NewsForm({
  action,
  categories,
  article,
  error,
  locale,
}: {
  action: (formData: FormData) => void;
  categories: Category[];
  article?: NewsArticle;
  error?: string;
  locale: Locale;
}) {
  const t = dictionaries[locale];

  return (
    <form action={action} className="space-y-5 max-w-2xl">
      {error && (
        <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="title">{t["form.title"]}</Label>
        <Input id="title" name="title" required defaultValue={article?.title} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category_id">{t["form.category"]}</Label>
        <select
          id="category_id"
          name="category_id"
          defaultValue={article?.category_id ?? ""}
          className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm"
        >
          <option value="">{t["form.categoryPlaceholder"]}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="excerpt">{t["form.excerpt"]}</Label>
        <Textarea id="excerpt" name="excerpt" rows={2} defaultValue={article?.excerpt ?? ""} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">{t["form.content"]}</Label>
        <Textarea id="content" name="content" rows={12} required defaultValue={article?.content} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="cover_image">
          {t["form.coverImage"]} {article ? t["form.coverImageEditNote"] : ""}
        </Label>
        <Input id="cover_image" name="cover_image" type="file" accept="image/*" />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="is_published"
          name="is_published"
          defaultChecked={article ? article.is_published : true}
        />
        <Label htmlFor="is_published" className="font-normal">
          {t["form.publishCheckbox"]}
        </Label>
      </div>

      <Button type="submit">
        {article ? t["form.submitUpdate"] : t["form.submitCreate"]}
      </Button>
    </form>
  );
}