import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";

// Dynamic imports for client-side only components
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});
const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), {
  ssr: false,
});
const Navigation = dynamic(() => import("@/components/Navigation"), {
  ssr: false,
});
const About = dynamic(() => import("@/components/About"), { ssr: false });
const WorkGallery = dynamic(() => import("@/components/WorkGallery"), {
  ssr: false,
});
const Skills = dynamic(() => import("@/components/Skills"), { ssr: false });
const Process = dynamic(() => import("@/components/Process"), { ssr: false });
const Contact = dynamic(() => import("@/components/Contact"), { ssr: false });

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <SmoothScroll>
        <main>
          <Hero />
          <Marquee />
          <WorkGallery />
          <About />
          <Skills />
          <Process />
          <Contact />
          <Footer />
        </main>
      </SmoothScroll>
    </>
  );
}
