import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppProvider";
import { AppShell } from "@/components/AppShell";
import { MotionRoot } from "@/components/MotionRoot";
import { getModuleMeta } from "@/data/curriculum";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const title = "UX Mastery Lab: belajar UI/UX sampai paham alasannya";
const description =
  "Kurikulum UI/UX 12 bulan dalam bahasa sehari-hari. Lihat contoh sebelum dan sesudah, coba langsung di browser, lalu uji pemahamanmu. Tanpa login.";

export const metadata: Metadata = {
  // Netlify mengisi URL dengan alamat utama situs saat build.
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, locale: "id_ID", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceef1" },
    { media: "(prefers-color-scheme: dark)", color: "#131418" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const boot = `(function(){var c=document.documentElement.classList;c.add('js');try{var t=localStorage.getItem('uxlab:theme');if((t?JSON.parse(t):matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')==='dark')c.add('dark')}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={poppins.variable} suppressHydrationWarning>
      {/* Skrip tema sengaja di <body>: Netlify menyisipkan teks ke <head>, dan <head> buatan sendiri membuat hidrasi gagal. */}
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <AppProvider modules={getModuleMeta()}>
          <AppShell>{children}</AppShell>
        </AppProvider>
        <MotionRoot />
      </body>
    </html>
  );
}
