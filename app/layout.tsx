import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--vertex-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--vertex-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vertex — Website Framework & Design System",
  description: "Explore the Vertex learning framework, components, and design tokens.",
  icons: { icon: "/vertex.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body>
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
