"use client";
import Image from "next/image";
import useSWR from "swr";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Contact from "@/components/Contact";
export default function Home() {
  return (
    <div className=" relative  h-screen bg-[url(/steel.jpg)]  bg-cover bg-center">
      <div className="absolute inset-0 bg-white/30 backdrop-blur-sm">
        <Navbar />

        <Hero />
        <About />
        <Contact />
      </div>
    </div>
  );
}
