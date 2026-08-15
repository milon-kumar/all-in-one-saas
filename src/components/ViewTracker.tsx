"use client";

import { useEffect, useRef } from "react";
import { trackView, trackDuration } from "@/lib/analytics/actions";

function getSessionId(): string {
  const key = "np_session_id";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(key, id);
  }
  return id;
}

export default function ViewTracker({
  contentType,
  contentId,
}: {
  contentType: "news" | "tolet";
  contentId: string;
}) {
  const startTimeRef = useRef<number>(Date.now());
  const trackedRef = useRef(false);

  useEffect(() => {
    // একই পেজে React strict-mode re-render এর কারণে দুইবার view count না হয়,
    // তাই একটা ref flag দিয়ে নিশ্চিত করছি এটা মাত্র একবারই চলবে
    if (trackedRef.current) return;
    trackedRef.current = true;

    const sessionId = getSessionId();
    startTimeRef.current = Date.now();
    trackView(contentType, contentId, sessionId);

    // ভিজিটর পেজ থেকে চলে যাওয়ার সময় (ট্যাব বন্ধ, অন্য পেজে যাওয়া) duration পাঠাও
    function sendDuration() {
      const seconds = Math.round((Date.now() - startTimeRef.current) / 1000);
      if (seconds < 1) return; // ১ সেকেন্ডের কম হলে গোনার দরকার নেই
      trackDuration(contentType, contentId, sessionId, seconds);
    }

    window.addEventListener("beforeunload", sendDuration);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") sendDuration();
    });

    return () => {
      sendDuration();
      window.removeEventListener("beforeunload", sendDuration);
    };
  }, [contentType, contentId]);

  return null; // এই কম্পোনেন্ট কিছু render করে না, শুধু background এ track করে
}