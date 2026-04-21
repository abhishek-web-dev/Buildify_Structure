import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { DoorAnimation } from "@/components/DoorAnimation";
import { InquiryPopup } from "@/components/InquiryPopup";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider defaultTheme="dark" attribute="class" enableSystem={false}>
      <DoorAnimation />
      <InquiryPopup />
      <div className="flex flex-col min-h-screen">
        <Header />
        <div className="flex-1">
          <Component {...pageProps} />
        </div>
        <Footer />
        <WhatsAppButton />
      </div>
    </ThemeProvider>
  );
}
