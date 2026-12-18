import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy — CX Network",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="[ LEGAL ]" title="Privacy Policy" />
      <section className="mx-auto max-w-[1280px] px-[clamp(1.25rem,5vw,4rem)] pb-[clamp(5rem,12vh,10rem)]">
        <Reveal className="flex max-w-[68ch] flex-col gap-6 text-ink-2">
          <p className="mono-label text-ink-3">LAST UPDATED: JANUARY 2026</p>
          <h2 className="text-xl font-semibold text-ink">Data we collect</h2>
          <p>
            CX Network collects only the information you submit through our
            contact forms and the operational data required to deliver
            contracted security services. We do not sell data, and we do not
            embed tracking pixels.
          </p>
          <h2 className="text-xl font-semibold text-ink">Retention</h2>
          <p>
            Contact request data is retained for 24 months. Operational
            telemetry retention is governed by your service agreement.
          </p>
          <h2 className="text-xl font-semibold text-ink">Your rights</h2>
          <p>
            To access, correct, or delete your data, contact
            privacy@cxnetwork.io. We respond within one business day.
          </p>
          <p className="mono-label text-ink-3">
            THIS IS A PLACEHOLDER — REPLACE WITH COUNSEL-REVIEWED TEXT.
          </p>
        </Reveal>
      </section>
    </>
  );
}
