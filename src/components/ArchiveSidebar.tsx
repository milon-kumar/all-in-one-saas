import Link from "next/link";
import type { ArchiveYear } from "@/lib/archive";
import { monthNamesBn, monthNamesEn } from "@/lib/archive";
import type { Locale } from "@/lib/i18n/dictionaries";

export default function ArchiveSidebar({
  years,
  activeYear,
  activeMonth,
  locale,
  title,
}: {
  years: ArchiveYear[];
  activeYear?: number;
  activeMonth?: number;
  locale: Locale;
  title: string;
}) {
  const monthNames = locale === "bn" ? monthNamesBn : monthNamesEn;

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="rounded-xl border bg-background p-4">
        <h3 className="mb-3 text-sm font-semibold">{title}</h3>
        <ul className="space-y-1">
          {years.map((y) => {
            const isActiveYear = activeYear === y.year;
            return (
              <li key={y.year}>
                <Link
                  href={`/news?year=${y.year}`}
                  className={`flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-muted ${
                    isActiveYear && !activeMonth ? "bg-red-700/10 font-semibold text-red-700" : ""
                  }`}
                >
                  <span>{y.year}</span>
                  <span className="text-xs text-muted-foreground">{y.count}</span>
                </Link>
                {isActiveYear && (
                  <ul className="ml-3 mt-1 space-y-1 border-l pl-3">
                    {y.months.map((m) => {
                      const isActiveMonth = activeMonth === m.month;
                      return (
                        <li key={m.month}>
                          <Link
                            href={`/news?year=${y.year}&month=${m.month}`}
                            className={`flex items-center justify-between rounded-md px-2 py-1 text-xs hover:bg-muted ${
                              isActiveMonth
                                ? "bg-red-700/10 font-semibold text-red-700"
                                : "text-muted-foreground"
                            }`}
                          >
                            <span>{monthNames[m.month - 1]}</span>
                            <span>{m.count}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}