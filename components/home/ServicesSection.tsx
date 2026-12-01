import { ServicesList } from "@/components/home/ServicesList";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="section-y edge-top">
      <div className="container-x">
        <SectionHeader
          eyebrow="Services"
          title="Complete Building Solutions, All Under One Roof."
          lead="Six integrated services designed to take your project from the first concept and drawing to the final finishing touches ,ensuring a seamless experience at every stage."
        />
        <Reveal delay={0.15} className="block-gap">
          <ServicesList services={services} />
        </Reveal>
        <Reveal className="cta-gap">
          <Button href="/services" variant="outline">
            All Services
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
