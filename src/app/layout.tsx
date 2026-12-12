import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://hanymamdouh10.github.io/hany-portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hany Mamdouh — Cloud & Infrastructure Engineer",
  description:
    "Cloud & Infrastructure Engineer specializing in RHEL, VMware vSphere 8, AWS, Huawei Cloud, Docker/Kubernetes/OpenShift, Python/Bash automation, and Cloud & Network Security.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
