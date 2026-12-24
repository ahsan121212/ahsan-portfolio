import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#080d19",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Muhammad Ahsan Arshad | Business Development & Technology",
  description:
    "Explore the professional portfolio of Muhammad Ahsan Arshad, a Business Development professional with a background in Software Engineering, AI, emerging technologies, and international business development.",
  metadataBase: new URL("https://ahsan.theuntolds.dev"),
  alternates: {
    canonical: "https://ahsan.theuntolds.dev",
  },
  openGraph: {
    title: "Muhammad Ahsan Arshad | Business Development & Technology",
    description:
      "Business Development professional with an academic foundation in Software Engineering. Connecting business opportunities with technology across international markets.",
    url: "https://ahsan.theuntolds.dev",
    siteName: "Muhammad Ahsan Arshad Portfolio",
    images: [
      {
        url: "/images/ahsan-profile.jpg",
        width: 1200,
        height: 630,
        alt: "Muhammad Ahsan Arshad - Business Development & Technology",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ahsan Arshad | Business Development & Technology",
    description:
      "Business Development professional with a foundation in Software Engineering, exploring opportunities across AI, emerging technologies, and digital innovation.",
    images: ["/images/ahsan-profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before paint to avoid a flash of the wrong theme. */}
        <script
          dangerouslySetInnerHTML={{
            __html: '(function(){try{var t=localStorage.getItem("ahsan-portfolio-theme");if(t==="light"){document.documentElement.dataset.theme="light";document.documentElement.classList.remove("dark");}}catch(e){}})();',
          }}
        />
      </head>
      <body className="min-h-screen bg-theme-body text-theme-copy antialiased selection:bg-blue-600/30 selection:text-theme-accent-soft">
        {children}
      </body>
    </html>
  );
}
