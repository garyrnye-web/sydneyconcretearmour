import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { Services } from "@/components/site/services";
import { Process } from "@/components/site/process";
import { ProcessDetail } from "@/components/site/process-detail";
import { Colours } from "@/components/site/colours";
import { WhyUs } from "@/components/site/why-us";
import { Contact } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Process />
        <ProcessDetail />
        <Colours />
        <WhyUs />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
