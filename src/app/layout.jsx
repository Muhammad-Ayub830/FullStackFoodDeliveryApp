import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import StoreContextProvider from "@/storeContext/storeContext";
import Navbar from "@/components/Navbar";

const geistSans = Outfit({
  subsets: ["latin"],
});



export const metadata = {
  title: "Food Delivery App",
  description: "Food devlivery app build by aks",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body className={` ${geistSans.className} app w-[80%] m-auto `}>
        <StoreContextProvider>
          <Navbar />
          {children}
        </StoreContextProvider>

      </body>
    </html>
  );
}
