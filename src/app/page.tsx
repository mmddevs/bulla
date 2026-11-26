import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Eco, Footer, Ingredients, Marquee, Reviews, Shop, Taste } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Ingredients />
        <Taste />
        <Eco />
        <Reviews />
        <Shop />
      </main>
      <Footer />
    </>
  );
}
