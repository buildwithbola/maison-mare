"use client";

import { useStore } from "@/context/StoreContext";

export function LiveRegion() {
  const { liveAnnouncement } = useStore();
  return (
    <div aria-live="polite" aria-atomic="true" className="sr-only">
      {liveAnnouncement}
    </div>
  );
}
