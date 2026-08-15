"use client";

import { useTransition } from "react";
import { Check } from "lucide-react";
import { setLocale } from "@/lib/i18n/actions";
import type { Locale } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

export default function LanguageOptionCard({
  value,
  label,
  current,
}: {
  value: Locale;
  label: string;
  current: Locale;
}) {
  const [isPending, startTransition] = useTransition();
  const isSelected = current === value;

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => startTransition(() => setLocale(value))}
      className={cn(
        "flex items-center justify-between rounded-lg border p-4 text-left text-sm transition-colors hover:bg-muted/50 disabled:opacity-50",
        isSelected && "border-red-700 bg-red-700/5"
      )}
    >
      <span className="font-medium">{label}</span>
      {isSelected && <Check className="h-4 w-4 text-red-700" />}
    </button>
  );
}