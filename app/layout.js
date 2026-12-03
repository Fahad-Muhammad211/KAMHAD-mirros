import "./globals.css";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import BottomNav from "@/components/BottomNav";
import Toast from "@/components/Toast";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--f-display" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-sans" });

export const metadata = {
  title: "KAMHAD — Luxury Mirrors",
  description: "Handcrafted luxury standing and wall mirrors.",
};
export const viewport = { width: "device-width", initialScale: 1, maximumScale: 1, themeColor: "#FAF7F2", viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <StoreProvider>
          <div className="app">
            <main className="screen">{children}</main>
            <Toast />
            <BottomNav />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
