import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import ProductShowcase from "@/components/ProductShowcase";
import Ingredients from "@/components/Ingredients";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <main className="flex-grow">
      <Hero />
      <Benefits />
      <Ingredients />
      <ProductShowcase />
      <Testimonials />
      <Newsletter />
    </main>
  );
}
