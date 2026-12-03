import type { Metadata } from "next";
import { Poppins, Zalando_Sans_Expanded } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext";

const poppins = Poppins({
  variable: "--next-font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const zalandoSansExpanded = Zalando_Sans_Expanded({
  variable: "--next-font-zalando-sans-expanded",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nilsey Diaz | Software Engineer & Team Lead",
  description:
    "Portfolio of Nilsey Diaz, a Software Engineer and Team Lead building web and mobile products with Next.js, React, React Native, Node.js, and AWS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="format-detection" content="telephone=no" />

        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>
      <body
        className={`${poppins.variable} ${zalandoSansExpanded.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
