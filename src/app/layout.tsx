import type { Metadata } from "next";
import "./globals.css";
import { AppFrame, CartProvider } from "./components";

export const metadata: Metadata = {
  title: "Abeba | Ethiopian Table & Trade",
  description: "Discover authentic Ethiopian food, cultural craft and exceptional highland coffee at Abeba.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <AppFrame>{children}</AppFrame>
        </CartProvider>
      </body>
    </html>
  );
}
