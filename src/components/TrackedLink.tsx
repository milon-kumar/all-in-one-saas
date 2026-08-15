"use client";

import Link from "next/link";
import { trackClick } from "@/lib/analytics/actions";

export default function TrackedLink({
  href,
  contentType,
  contentId,
  className,
  children,
}: {
  href: string;
  contentType: "news" | "tolet";
  contentId: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => {
        const sessionId = sessionStorage.getItem("np_session_id") ?? crypto.randomUUID();
        trackClick(contentType, contentId, sessionId);
      }}
    >
      {children}
    </Link>
  );
}