import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeader({
  title,
  href,
  viewAllLabel,
  accentColor = "red",
}: {
  title: string;
  href?: string;
  viewAllLabel?: string;
  accentColor?: "red" | "emerald";
}) {
  const borderColor = accentColor === "red" ? "border-red-700" : "border-emerald-700";
  const textColor = accentColor === "red" ? "text-red-700" : "text-emerald-700";

  return (
    <div className="mb-5 flex items-end justify-between">
      <h2 className={`border-b-2 ${borderColor} pb-2 text-xl font-bold sm:text-2xl`}>
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className={`inline-flex items-center gap-1 text-sm font-medium ${textColor} hover:underline`}
        >
          {viewAllLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}