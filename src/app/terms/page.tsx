import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Terms of Service — CX Network",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="[ LEGAL ]" title="Terms of Service" />
      <section className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] pb-[clamp(5rem,12vh,10rem)]">
        <Reveal className="flex max-w-[68ch] flex-col gap-6 text-ink-2">
          <p className="mono-label text-ink-3">LAST UPDATED: JANUARY 2026</p>
          <h2 className="text-xl font-semibold text-ink">Services</h2>
          <p>
            Engagement scope, SLAs, and fees are defined in individual service
            agreements. This site does not create a contract for services.
          </p>
          <h2 className="text-xl font-semibold text-ink">Responsible disclosure</h2>
          <p>
            Security researchers may report vulnerabilities to
            security@cxnetwork.io. We acknowledge valid reports within one
            business day and do not pursue good-faith research conducted within
            our published scope.
          </p>
          <p className="mono-label text-ink-3">
            THIS IS A PLACEHOLDER — REPLACE WITH COUNSEL-REVIEWED TEXT.
          </p>
        </Reveal>
      </section>
    </>
  );
}
