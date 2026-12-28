"use client";

import Image from "next/image";
import { useState } from "react";

interface ContactIllustrationProps {
  visible: boolean;
  sent: boolean;
  titleId: string;
}

/** The supplied illustration sits directly on the Contact section surface. */
export function ContactIllustration({ visible, sent, titleId }: ContactIllustrationProps) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="contact-artwork-wrap" data-visible={visible} data-sent={sent} data-paused={paused}>
      <h2 id={titleId} className="sr-only">Contact us</h2>
      <div className="contact-artwork-figure">
        <Image
          src="/images/contact-us-artwork-cutout-v2.png"
          alt="Illustrated community member pointing to a Contact us sign"
          width={1280}
          height={667}
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="contact-artwork"
        />
        <svg className="contact-artwork-sparks" viewBox="0 0 1280 667" aria-hidden="true" focusable="false">
          <path d="M115 290l8 18 18 8-18 7-8 19-7-19-19-7 19-8z" />
          <path d="M1140 265l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" />
          <path d="M112 405l-18 9m22 6-13 15m1020-65 20-8m-18 23 15 8" />
        </svg>
      </div>
      <button type="button" onClick={() => setPaused((value) => !value)} className="contact-motion-toggle">
        {paused ? "Resume illustration motion" : "Pause illustration motion"}
      </button>
    </div>
  );
}
