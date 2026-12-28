import { FAQS } from "@/data/communityData";
import { LiquidAccordion } from "@/components/ui/liquid-glass-accordion";
import { FaqGlobeScene } from "@/components/home/FaqGlobeScene";

export function FaqSection() {
  return (
    <section id="faqs" className="py-10 sm:py-12 lg:py-16 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Eyebrow + Headline */}
          <div className="flex flex-col lg:col-span-4">
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal-700 sm:text-xs">
              Frequently asked questions
            </span>
            <h2 className="font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-charcoal-950 sm:text-4xl lg:text-5xl">
              A few things<br />
              to know.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-charcoal-700 leading-relaxed font-normal max-w-sm">
              Get a clearer picture of our editions, community, and ways to take part.
            </p>
            <FaqGlobeScene />
          </div>

          <div className="w-full lg:col-span-8">
            <LiquidAccordion
              items={FAQS}
              defaultOpen={0}
              headingLevel={3}
              tone="light"
              sound={true}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
