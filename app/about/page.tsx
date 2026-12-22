import type { Metadata } from "next";
import dynamic from "next/dynamic";
import SiteHeader from "../components/SiteHeader";
import { OG_IMAGE } from "../lib/og";
import AboutClient from "./AboutClient";

const Footer = dynamic(() => import("../components/Footer"));

const description =
  "VEKTO is a marketing agency from Bulgaria: ad videos made with AI and filmed with real people, Meta ads and the pages they lead to.";

export const metadata: Metadata = {
  title: "About — VEKTO",
  description,
  openGraph: { images: [OG_IMAGE], title: "About — VEKTO", description, type: "website" },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <AboutClient />
      <Footer />
    </>
  );
}
