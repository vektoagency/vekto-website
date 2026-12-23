import type { Metadata } from "next";
import { OG_IMAGE } from "../lib/og";
import StartShell from "./StartShell";

export const metadata: Metadata = {
  title: "A free call about your ads — VEKTO",
  description:
    "A free 30-minute call about your brand and your ads. Fill in the form and a person gets in touch within 24 hours.",
  openGraph: {
    images: [OG_IMAGE],
    title: "A free call about your ads — VEKTO",
    description:
      "A free 30-minute call about your brand and your ads. Fill in the form and a person gets in touch within 24 hours.",
  },
};

export default function StartPage() {
  return <StartShell />;
}
