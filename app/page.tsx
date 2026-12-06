import { Header } from "@/components/header";
import { About, Contact, Faq, Hero, Process, Sectors, Services, Stats, Testimonials } from "@/components/modelo-a/sections";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <Header />
      <Hero />
      <About />
      <Services />
      <Stats />
      <Process />
      <Sectors />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
  );
}
