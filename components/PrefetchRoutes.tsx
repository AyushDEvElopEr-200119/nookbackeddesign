"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// All pages are small and static, so we prefetch them once the app is idle.
// Every later click is served from the client cache with no network wait.
const ROUTES = [
  "/sign-in", "/dashboard", "/sign-in/help", "/sign-up",
  "/list-property", "/list-property/count", "/list-property/confirm", "/list-property/channels",
  "/list-property/location", "/list-property/channel-manager", "/list-property/photos",
  "/list-property/languages", "/list-property/rooms", "/list-property/name", "/list-property/amenities",
  "/list-property/services", "/list-property/rules", "/list-property/host", "/list-property/pricing",
  "/list-property/pricing/price", "/list-property/pricing/cancellation", "/list-property/pricing/availability",
  "/list-property/legal", "/list-property/legal/declaration", "/list-property/review",
];

export default function PrefetchRoutes() {
  const router = useRouter();
  useEffect(() => {
    const run = () => ROUTES.forEach((r) => router.prefetch(r));
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(run);
    else setTimeout(run, 300);
  }, [router]);
  return null;
}
