import type { Metadata } from "next";
import GlobeDemo from "./GlobeDemo";

// Internal showcase for the three.js globe that was the /preview-brutalism
// hero for one day (3756a20, removed in 1e89d6f). Kept off search engines
// and out of the sitemap: it is for the owner to look at, not for visitors.
export const metadata: Metadata = {
  title: "VEKTO — Lab: globe",
  robots: { index: false, follow: false },
};

export default function GlobeLabPage() {
  return <GlobeDemo />;
}
