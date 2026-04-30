import "./globals.css";
import { siteUrl } from "@/lib/metadata";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Stayhome Real Estate Platform",
    template: "%s | Stayhome",
  },
  description:
    "Stayhome is a Next.js real estate marketplace for property sale and rent with public listings, vendor dashboards, and admin approvals.",
  openGraph: {
    title: "Stayhome Real Estate Platform",
    description:
      "Browse homes for sale and rent, manage vendor listings, and review property inquiries with Stayhome.",
    type: "website",
    url: siteUrl,
    images: [
      {
        url: "/images/bg_2.jpg",
        width: 1200,
        height: 630,
        alt: "Stayhome real estate platform",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css?family=Poppins:100,200,300,400,500,600,700,800,900"
        />
        <link rel="stylesheet" href="/css/open-iconic-bootstrap.min.css" />
        <link rel="stylesheet" href="/css/animate.css" />
        <link rel="stylesheet" href="/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/css/owl.theme.default.min.css" />
        <link rel="stylesheet" href="/css/magnific-popup.css" />
        <link rel="stylesheet" href="/css/aos.css" />
        <link rel="stylesheet" href="/css/ionicons.min.css" />
        <link rel="stylesheet" href="/css/flaticon.css" />
        <link rel="stylesheet" href="/css/icomoon.css" />
        <link rel="stylesheet" href="/css/style.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
