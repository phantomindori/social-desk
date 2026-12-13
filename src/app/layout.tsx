import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PulseFlow — Social Desk",
  description: "Research trends, create platform-ready posts, approve and schedule your social content."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
