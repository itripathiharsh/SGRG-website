import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABand } from "@/components/home/CTABand";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore SGRG Group's 8 construction material categories — stone aggregates, fly ash, sand, bitumen, coal, cement, iron & steel, and paints.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero bg-[var(--color-brand-navy)]">
        <Image
          src="/images/rajendra-photo-2.jpg"
          alt="SGRG Products"
          fill
          className="object-cover"
          priority
        />
        <div className="container">
          <Reveal>
            <span className="text-eyebrow text-[var(--color-brand-amber)] block mb-4">
              Our Products
            </span>
            <h1 className="text-display-lg text-white mb-4">
              Construction Materials That Build India
            </h1>
            <p className="text-body-lg text-white/60 max-w-xl">
              8 core material categories sourced from verified quarries and
              leading manufacturers — powering highways, bridges, and
              urban infrastructure across the nation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Product Grid */}
      <section className="section-pad bg-white">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Material Categories"
              title="Premium Quality. Verified Sources."
              description="Every product is rigorously tested and sourced from established partners to meet the exacting standards of India's mega infrastructure projects."
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
            {products.map((product, i) => (
              <Reveal key={product.id} delay={i * 0.06}>
                <div className="card group h-full text-center">
                  <div className="relative w-full aspect-square -mx-[28px] -mt-[28px] mb-5 rounded-t-[14px] overflow-hidden" style={{ width: "calc(100% + 56px)" }}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
                  </div>
                  <h3 className="text-h4 text-[var(--color-brand-navy)] mb-2 group-hover:text-[var(--color-brand-orange)] transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-[var(--color-body)] line-clamp-3">
                    {product.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section className="py-16 bg-mesh-dark relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <Reveal>
            <h2 className="text-h2 text-white mb-4">
              Need a Material Quote?
            </h2>
            <p className="text-body-lg text-white/50 mb-8 max-w-lg mx-auto">
              Tell us your project requirements and we&apos;ll provide competitive
              pricing with reliable delivery timelines.
            </p>
            <a href="/contact" className="btn btn-primary">
              Request a Quote
            </a>
          </Reveal>
        </div>
      </section>

      <CTABand
        eyebrow="Materials & Supply"
        title="Need a Quote on Any of These?"
        description="Tell us the grade, the quantity and the delivery window. We source from verified quarries and manufacturers, and move it on our own fleet."
        ctaLabel="Request a Quote"
        ctaHref="/contact?topic=quote"
      />
    </>
  );
}
