"use client";

import Hero from "@/components/Hero";
import EditionPage from "@/components/EditionPage/EditionPage";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <section id="home">
        <Hero />
      </section>

      <EditionPage />

      <Footer />
    </>
  );
}
