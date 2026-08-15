import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default async function Header() {
  const supabase = await createClient();
  const { locale, t } = await getDictionary();

  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, slug")
    .order("name");

  return (
    <header className="border-b bg-background sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-2xl font-bold text-red-700 tracking-tight"
          >
            {t["app.title"]}
          </Link>
          <div className="flex items-center gap-4">
            <LanguageSwitcher locale={locale} />
            <Link
              href="/admin/login"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t["nav.admin"]}
            </Link>
          </div>
        </div>
        <nav className="flex gap-6 overflow-x-auto pb-3 text-sm font-medium">
          <Link href="/" className="hover:text-red-700 whitespace-nowrap">
            {t["nav.home"]}
          </Link>
          <Link href="/news" className="hover:text-red-700 whitespace-nowrap">
            {t["nav.news"]}
          </Link>
          <Link
            href="/tolet"
            className="hover:text-emerald-700 whitespace-nowrap"
          >
            {t["nav.tolet"]}
          </Link>
          {categories?.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="hover:text-red-700 whitespace-nowrap"
            >
              {cat.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
