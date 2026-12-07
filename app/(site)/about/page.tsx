import Image from "next/image";
import { CtaBanner } from "@/components/home/CtaBanner";
import { CloudImage } from "@/components/media/CloudImage";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Rise } from "@/components/ui/Rise";
import { companyTimeline, media, site, values } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Our Construction Company in Madurai",
  description: "UPEDGE, established in 2020 in Madurai and led by Hariharan, brings design, approvals and building under one accountable team.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A pinnacle of premium construction."
        lead="From concept to completion, we deliver thoughtfully designed spaces with precision, quality, and transparency."
      />

      {/* Story */}
      <section className="section-pb container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <Rise className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <figure>
            <div className="bezel">
              <div className="relative aspect-[4/5] overflow-hidden rounded-inner short:aspect-square">
                <CloudImage media={media.founder} sizes="(min-width: 1024px) 38vw, (min-width: 480px) 448px, 100vw" priority />
              </div>
            </div>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="h-px w-9 shrink-0 bg-accent" aria-hidden="true" />
              <span>
                <span className="font-medium">{site.founder}</span>
                <span className="text-muted">, Founder &amp; CEO</span>
              </span>
            </figcaption>
          </figure>
        </Rise>
        <div className="space-y-6 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <h2 className="display-3 text-balance">About {site.name}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-ink-2">
              Established in 2020 and based in GR Nagar, Madurai, {site.name} is a multidisciplinary firm offering integrated solutions in planning, construction, interior design, architecture, and landscaping.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-ink-2">
              Led by founder {site.founder}, we bring every aspect of a project together under one team, from initial design and statutory approvals to execution and final delivery.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="text-ink-2">
              Our approach is built on thoughtful planning, precision, and transparent communication. With clearly documented estimates, systematic quality checks, and attention to detail at every stage, we ensure a seamless and accountable project experience.
            </p>
          </Reveal>
          <Reveal delay={0.32}>
            <p className="text-ink-2">
              With a growing presence across districts throughout Tamil Nadu, Bangalore, and Kerala, {site.name} is committed to delivering spaces that combine functionality, quality, and thoughtful design.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="section-pb container-x">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="rounded-card bg-accent p-8 text-accent-ink sm:p-12">
            <h2 className="text-sm">Vision</h2>
            <p className="display-3 mt-10">To shape the future of building through excellence, integrity, and a commitment to every structure we create.</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-card bg-inverse p-8 text-on-inverse sm:p-12">
            <h2 className="text-sm text-on-inverse-muted">Mission</h2>
            <p className="display-3 mt-10">To deliver premium construction through careful planning, honest communication and uncompromising workmanship.</p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-y edge-top">
        <div className="container-x">
          <SectionHeader eyebrow="Values" title="What we stand for" />
          <ul className="block-gap grid sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 0.08} className="border-t border-line py-10 sm:pr-12 [&:nth-child(even)]:sm:pl-12 [&:nth-child(even)]:sm:border-l">
                <h3 className="display-3">{v.title}</h3>
                <p className="measure-sm mt-4 text-ink-2">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-y edge-top">
        <div className="container-x">
          <SectionHeader eyebrow="Timeline" title="Our journey" />
          <ol className="block-gap divide-y divide-line border-y border-line">
            {companyTimeline.map((t, i) => (
              <Reveal as="li" key={i} delay={i * 0.06} className="grid gap-3 py-8 md:grid-cols-12 md:items-center md:gap-8">
                <p className="display-3 tabular md:col-span-2">{t.year}</p>
                {t.photo && (
                  <div className="relative aspect-[4/5] w-40 overflow-hidden rounded-inner md:col-span-2">
                    <Image src={t.photo.src} alt={t.photo.alt} fill sizes="160px" className="object-cover" />
                  </div>
                )}
                <h3 className="text-xl font-medium md:col-span-3 md:col-start-6">{t.title}</h3>
                <p className="text-ink-2 md:col-span-4">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
