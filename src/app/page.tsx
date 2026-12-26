import { Capabilities } from "@/components/capabilities";
import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <Capabilities />
        <Projects />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
