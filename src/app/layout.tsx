import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Linkedin } from "@/components/icons";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.georgesung.com"),
  title: "George Sung | AI/ML Engineer — LLM Post-Training & RL",
  description:
    "Personal website, writing, and projects of Jou-ching (George) Sung — AI/ML engineer specializing in LLM post-training and RL. Ex-Amazon, BMW, and AMD.",
  authors: [{ name: "George Sung", url: "https://www.georgesung.com/about/" }],
  creator: "George Sung",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.georgesung.com/",
    siteName: "George Sung",
    title: "George Sung | AI/ML Engineer — LLM Post-Training & RL",
    description:
      "Personal website, writing, and projects of Jou-ching (George) Sung — AI/ML engineer specializing in LLM post-training and RL. Ex-Amazon, BMW, and AMD.",
    images: [
      {
        url: "/assets/img/profile_photo.png",
        alt: "George Sung",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "George Sung | AI/ML Engineer — LLM Post-Training & RL",
    description:
      "Personal website, writing, and projects of Jou-ching (George) Sung — AI/ML engineer specializing in LLM post-training and RL. Ex-Amazon, BMW, and AMD.",
    images: ["/assets/img/profile_photo.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="alternate"
          type="text/markdown"
          href="/georgesung.md"
          title="Full site content in Markdown"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-200">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JBMPXGG0W6"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-JBMPXGG0W6');
          `}
        </Script>
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
          <div className="site-frame container max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link 
              href="/" 
              className="text-lg font-bold tracking-tight hover:opacity-85 transition-opacity"
            >
              georgesung.com
            </Link>

            <nav className="flex items-center gap-6">
              <Link 
                href="/about/" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              
              <div className="h-4 w-[1px] bg-border" />

              <div className="flex items-center gap-2">
                <a 
                  href="https://www.linkedin.com/in/georgesung/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <ThemeToggle />
              </div>
            </nav>
          </div>
        </header>

        <main className="flex-1 flex flex-col">{children}</main>

        <footer className="border-t border-border bg-muted/30">
          <div className="site-frame container max-w-4xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Jou-ching (George) Sung</p>
            <p>
              AI-friendly full site dump:{" "}
              <a
                href="/georgesung.md"
                className="font-mono text-foreground/90 underline underline-offset-4 hover:text-foreground transition-colors"
              >
                georgesung.md
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
