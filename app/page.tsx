import { About } from "@/components/about";
import { ContactCTA } from "@/components/contact-cta";
import { FAQ } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { PlatformStrip } from "@/components/platform-strip";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { Stats } from "@/components/stats";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="md:hidden">
        <Header variant="static" />
      </div>
      <Hero />
      <PlatformStrip />
      <About />
      <Gallery />
      <Stats />
      <Process />
      <Services />
      <Projects />
      <Testimonials />
      <FAQ />
      <ContactCTA />
      <Footer />
    </main>
  );
}
