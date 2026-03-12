import "./globals.css";

export const metadata = {
  title: "AiAuksjon – AI-drevet auksjonsplattform for konkursbo, maskiner og bedriftsutstyr",
  description:
    "AiAuksjon automatiserer auksjonsprosessen med kunstig intelligens. Verdivurdering, kjøpermatching og digital auksjon for bostyrere, banker og bedrifter i Norge.",
  keywords: [
    "ai auksjon",
    "auksjonsplattform",
    "konkursauksjon",
    "auksjonssystem",
    "digital auksjon",
    "auksjon konkursbo",
    "ai verdivurdering",
    "kjøpermatching",
    "auksjonsinfrastruktur norge",
  ],
  authors: [{ name: "AiAuksjon" }],
  creator: "AiAuksjon",
  publisher: "AiAuksjon",
  metadataBase: new URL("https://aiauksjon.no"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AiAuksjon – AI-drevet auksjonsplattform",
    description:
      "Automatiser verdivurdering, kjøpermatching og salgsprosessen for konkursbo, industrimaskiner og bedriftsutstyr.",
    url: "https://aiauksjon.no",
    siteName: "AiAuksjon",
    locale: "nb_NO",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AiAuksjon – AI-drevet auksjonsplattform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AiAuksjon – AI-drevet auksjonsplattform",
    description:
      "Automatiser verdivurdering, kjøpermatching og salgsprosessen med kunstig intelligens.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="nb">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
