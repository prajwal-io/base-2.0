"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Phase2HeroCopy({ editionCount, venueCount }: { editionCount: number; venueCount?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 text-center sm:px-6">
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-charcoal-700 sm:mb-5 sm:text-xs">
        <span aria-hidden="true" className="size-2 rounded-full bg-brand-orange" />
        Hyderabad · Student-led community
      </span>
      <h1 className="mb-5 max-w-full font-display text-[clamp(2rem,7.4vw,4rem)] font-extrabold uppercase leading-[0.93] tracking-[-0.035em] text-charcoal-950 lg:text-[clamp(3.25rem,5.1vw,4.5rem)]">
        <span className="block overflow-hidden py-[0.02em]">
          <motion.span
            className="block lg:whitespace-nowrap"
            initial={reduceMotion ? false : { opacity: 0, y: "105%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 0.42, delay: reduceMotion ? 0 : 0.15, ease: EASE }}
          >
            From campus to industry.
          </motion.span>
        </span>
        <span className="block overflow-hidden py-[0.02em]">
          <motion.span
            className="block text-brand-orange-ink lg:whitespace-nowrap"
            initial={reduceMotion ? false : { opacity: 0, y: "105%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 0.42, delay: reduceMotion ? 0 : 0.27, ease: EASE }}
          >
            From learning to building.
          </motion.span>
        </span>
      </h1>
      <motion.p
        className="mb-7 max-w-xl text-balance text-base leading-relaxed text-charcoal-700 sm:text-lg"
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        A student-led community in Hyderabad where students, founders, creators and industry professionals learn, connect and build together.
      </motion.p>
      <motion.div
        className="flex flex-wrap items-center justify-center gap-3"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.4, ease: EASE }}
      >
        <Link
          href="/connect"
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-orange-ink px-6 text-sm font-bold text-white shadow-pill transition-[background-color,transform] duration-150 hover:bg-brand-orange-hover motion-safe:active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 motion-reduce:transition-none"
        >
          Join BacktoBase <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
        </Link>
        <Link
          href="/about#journey"
          className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong bg-white/85 px-6 text-sm font-semibold text-charcoal-900 transition-[background-color,border-color,transform] duration-150 hover:border-brand-orange/50 hover:bg-white motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 motion-reduce:transition-none"
        >
          Explore Our Journey <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
        </Link>
      </motion.div>
      {venueCount !== undefined && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-semibold text-charcoal-700 sm:mt-5 sm:text-sm">
          <Link href="/editions" className="rounded underline decoration-brand-orange/50 underline-offset-4 hover:text-brand-orange-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange">
            {String(editionCount).padStart(2, "0")} editions
          </Link>
          <span aria-hidden="true" className="size-1 rounded-full bg-brand-orange" />
          <span>{String(venueCount).padStart(2, "0")} host venues</span>
        </div>
      )}
    </div>
  );
}
