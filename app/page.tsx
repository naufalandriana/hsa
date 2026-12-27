import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Modes } from "@/components/sections/Modes";
import { Services } from "@/components/sections/Services";
import { Advantages } from "@/components/sections/Advantages";
import { Process } from "@/components/sections/Process";
import { Clients } from "@/components/sections/Clients";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { ConsultDialog } from "@/components/ui/ConsultDialog";
import { RevealObserver } from "@/components/ui/RevealObserver";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Modes />
        <Services />
        <Advantages />
        <Process />
        <Clients />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <ConsultDialog />
      <RevealObserver />
    </>
  );
}
