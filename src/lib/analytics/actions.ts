"use server";

import { createClient } from "@/lib/supabase/server";

type ContentType = "news" | "tolet";

export async function trackView(contentType: ContentType, contentId: string, sessionId: string) {
  const supabase = await createClient();
  await supabase.from("analytics_events").insert({
    content_type: contentType,
    content_id: contentId,
    event_type: "view",
    session_id: sessionId,
  });
}

export async function trackClick(contentType: ContentType, contentId: string, sessionId: string) {
  const supabase = await createClient();
  await supabase.from("analytics_events").insert({
    content_type: contentType,
    content_id: contentId,
    event_type: "click",
    session_id: sessionId,
  });
}

export async function trackDuration(
  contentType: ContentType,
  contentId: string,
  sessionId: string,
  durationSeconds: number
) {
  const supabase = await createClient();
  await supabase.from("analytics_events").insert({
    content_type: contentType,
    content_id: contentId,
    event_type: "duration",
    duration_seconds: durationSeconds,
    session_id: sessionId,
  });
}