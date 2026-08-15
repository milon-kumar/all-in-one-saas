import Image from "next/image";
import { MapPin, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import TrackedLink from "@/components/TrackedLink";
import ViewCountBadge from "@/components/ViewCountBadge";
import divisions from "@/lib/locations/bd-division";
import districts from "@/lib/locations/bd-district";
import type { ToLet } from "@/lib/types";

export default function ToLetCard({ toLet }: { toLet: ToLet }) {
  const district = districts.find((d) => d.id === toLet.district_id);
  const division = divisions.find((d) => d.id === toLet.division_id);

  return (
    <TrackedLink
      href={`/tolet/${toLet.slug}`}
      contentType="tolet"
      contentId={toLet.id}
      className="group block overflow-hidden rounded-xl border bg-background shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {toLet.image_url ? (
          <Image
            src={toLet.image_url}
            alt={toLet.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
            ছবি নেই
          </div>
        )}
        {toLet.categories?.name && (
          <Badge className="absolute left-3 top-3 bg-emerald-700 text-white hover:bg-emerald-700">
            {toLet.categories.name}
          </Badge>
        )}
      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 text-lg font-bold leading-snug transition-colors group-hover:text-emerald-700">
          {toLet.title}
        </h3>
        {toLet.sub_title && (
          <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{toLet.sub_title}</p>
        )}
        <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
          {district && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {district.bn_name}
            </span>
          )}
          {toLet.available_from && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(toLet.available_from).toLocaleDateString("bn-BD")}
            </span>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between border-t pt-3">
          <span className="text-xs text-muted-foreground">{division?.bn_name ?? ""}</span>
          <ViewCountBadge contentType="tolet" contentId={toLet.id} />
        </div>
      </div>
    </TrackedLink>
  );
}