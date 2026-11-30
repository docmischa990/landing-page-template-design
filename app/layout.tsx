import type { Metadata, Viewport } from "next";
import "./globals.css";

const site = process.env.LANDING_SITE_URL
  ? new URL(process.env.LANDING_SITE_URL)
  : undefined;
if (
  site &&
  (site.protocol !== "https:" ||
    site.username ||
    site.password ||
    site.search ||
    site.hash ||
    site.pathname !== "/")
) {
  throw new Error("LANDING_SITE_URL must be an HTTPS origin.");
}

export const metadata: Metadata = {
  ...(site ? { metadataBase: site, alternates: { canonical: "/" } } : {}),
  title: "Landing Page Template Design",
  description:
    "An editable landing page template with a media-led hero, interactive examples, and motion controls.",
  robots: { index: Boolean(site), follow: Boolean(site) },
  openGraph: {
    type: "website",
    title: "Landing Page Template Design",
    description: "A cinematic, animated landing page template with editable sample content.",
    ...(site
      ? {
          url: site,
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Landing Page Template Design",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" className="motion-paused" suppressHydrationWarning>
      <body className="review">{children}</body>
    </html>
  );
}
