import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eric Villarmea Magto — Interactive CV",
  description:
    "Computer Science educator, researcher, and technical product manager — an explorable, filterable timeline of education, teaching, research, and work history.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
