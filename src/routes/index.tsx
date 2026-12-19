import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/forma/about";
import { Advantages } from "@/components/forma/advantages";
import { ContactForm } from "@/components/forma/contact-form";
import { Hero } from "@/components/forma/hero";
import { Process } from "@/components/forma/process";
import { Projects } from "@/components/forma/projects";
import { Services } from "@/components/forma/services";
import { SiteFooter, BackToTop } from "@/components/forma/site-footer";
import { SiteHeader } from "@/components/forma/site-header";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div id="top">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:px-4 focus:py-3"
      >
        К содержанию
      </a>
      <SiteHeader />
      <main id="content">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <Advantages />
        <ContactForm />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
