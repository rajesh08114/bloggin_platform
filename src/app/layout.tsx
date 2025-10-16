import "./globals.css";
import Providers from "./providers";

import { Toaster, toast } from "sonner";
import Header from "@/components/landing/Header";
import Head from "next/head";



export const metadata = {
  title: "My Blog Platform",
};



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      
      <body className="dark:bg-gray-900 dark:text-white transition-colors duration-300">
        <Providers>
           <Header />
          
          <Toaster position="top-right" richColors />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
