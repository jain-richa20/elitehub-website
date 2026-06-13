import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ElliteHub — Digital Branding Agency",
  description: "We build brands with purpose.",
  icons: {
    icon: "/icon.svg",
  },
  verification: {
    google: "UVonZ8xQWlSmS0uE612aDkw2EyxxVoJMODwf7vpLCAM",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full antialiased">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
