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
  title: "Studio — Landing page template design",
  description:
    "A flexible landing page template design with editable sample copy and visual placeholders.",
  robots: { index: Boolean(site), follow: Boolean(site) },
  openGraph: {
    type: "website",
    title: "Studio — Landing page template design",
    description: "An editable landing page template design.",
    ...(site
      ? {
          url: site,
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio — Landing page template design",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
    >
      <body>{children}</body>
    </html>
  );
}
