import { Geist } from "next/font/google";
import Navbar from "@/components/Navbar";
import Head  from "next/head";
import { Hero } from "@/components/pages/Hero";
import { Menu } from "@/components/pages/Menu";
import { About } from "@/components/pages/About";
import { Contact } from "@/components/pages/Contact";
import { Footer } from "@/components/pages/Footer";
import { ChatBotWidget } from "@/components/ChatBotWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
    <Head>
      <title>BistroCook</title>
      <link rel="icon" href="/favicon.ico" />
    </Head>
    <main className={`container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl ${geistSans.className}`}>
      <Navbar/>
      <Hero/>
      <Menu/>
      <About/>
      <Contact/>
      <Footer/>
    </main>
    <ChatBotWidget/>
    </>
  );
}
