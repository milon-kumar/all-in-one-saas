import { Eye } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function ViewCountBadge({
  contentType,
  contentId,
}: {
  contentType: "news" | "tolet";
  contentId: string;
}) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("analytics_summary")
    .select("total_views")
    .eq("content_type", contentType)
    .eq("content_id", contentId)
    .single();

  const views = data?.total_views ?? 0;

  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
      <Eye className="h-3 w-3" />
      {views}
    </span>
  );
}