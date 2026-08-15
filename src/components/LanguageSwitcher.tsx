"use client";

import { useTransition } from "react";
import { setLocale } from "@/lib/i18n/actions";
import type { Locale } from "@/lib/i18n/dictionaries";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      value={locale}
      disabled={isPending}
      onChange={(e) => {
        const next = e.target.value as Locale;
        startTransition(() => {
          setLocale(next);
        });
      }}
      className="text-sm border rounded-md h-8 px-2 bg-background disabled:opacity-50"
    >
      <option value="bn">বাংলা</option>
      <option value="en">English</option>
    </select>
  );
}