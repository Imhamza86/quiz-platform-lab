import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Assessment Workspace — Product Preview",
  description: "An original workspace concept for authoring assessments, delivering them reliably, reviewing work and supporting better feedback.",
  applicationName: "Assessment Workspace"
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#101b2b" };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
