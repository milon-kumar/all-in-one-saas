import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import TrackedLink from "@/components/TrackedLink";
import ViewCountBadge from "@/components/ViewCountBadge";
import type { NewsArticle } from "@/lib/types";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <TrackedLink
      href={`/news/${article.slug}`}
      contentType="news"
      contentId={article.id}
      className="group block overflow-hidden rounded-xl border bg-background shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
        {article.cover_image_url ? (
          <Image
            src={article.cover_image_url}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
            ছবি নেই
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/60 to-transparent" />
        {article.categories?.name && (
          <Badge className="absolute left-3 top-3 bg-red-700 text-white hover:bg-red-700">
            {article.categories.name}
          </Badge>
        )}
      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 text-lg font-bold leading-snug transition-colors group-hover:text-red-700">
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
            {article.excerpt}
          </p>
        )}
        <div className="mt-3 flex items-center justify-between border-t pt-3">
          <span className="text-xs text-muted-foreground">
            {formatDate(article.published_at)}
          </span>
          <ViewCountBadge contentType="news" contentId={article.id} />
        </div>
      </div>
    </TrackedLink>
  );
}