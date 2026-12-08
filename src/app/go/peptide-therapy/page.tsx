import type { Metadata } from "next";
import Image from "next/image";
import { PEPTIDE_FACTS, PEPTIDE_FUNNEL } from "@/lib/peptide-funnel";
import { MetaPixel } from "@/components/funnel/MetaPixel";
import { Qualifier } from "@/components/funnel/Qualifier";
import { Steps } from "@/components/funnel/Steps";

export const metadata: Metadata = {
  title: "Peptide Therapy in the Des Moines Metro",
  description: "Find out if peptide therapy is right for you.",
};

// Third peptide funnel (2026-12-08): same shape as /go/peptide-consult, kept
// fully separate (own pages, own Meta dataset) for the second ad account.
// Original note on the layout: The hook and the
// three qualifying taps share one screen, so the first thing a visitor does is
// answer a question instead of pressing "Next". /go/peptides is left as it was.
export default function PeptideConsultPage() {
  return (
    // -my-2 on phones wins back layout padding so the page fits one screen.
    <div className="mx-auto -my-2 w-full max-w-xl text-center sm:my-0">
      <MetaPixel pixelId={PEPTIDE_FACTS.pixelId} events={["ViewContent"]} />
      {/* Step dots only where there is room: phones need the height for the questions. */}
      <div className="hidden sm:block">
        <Steps current={1} total={2} />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-purple sm:text-base">Des Moines Metro</p>
      <h1 className="mt-1 text-[27px] font-medium leading-[1.1] text-[#2B2B2B] sm:text-[44px]">
        Is peptide therapy <strong className="font-extrabold text-teal">right for you?</strong>
      </h1>
      <div className="mx-auto mb-2 mt-1.5 flex max-w-md items-center gap-3 text-left sm:mb-5 sm:mt-4">
        <Image
          src="/images/stacey-darnold.jpg"
          alt="Stacey Darnold, FNP-C"
          width={96}
          height={96}
          priority
          className="h-12 w-12 flex-none rounded-full object-cover object-top ring-2 ring-teal sm:h-14 sm:w-14"
        />
        <p className="text-[13px] leading-snug text-[#4A4A4A] sm:text-sm">
          Every plan starts with a Zoom visit with <strong className="font-semibold text-[#2B2B2B]">Stacey Darnold, FNP-C</strong>.
          Nothing is prescribed without one.
        </p>
      </div>
      <Qualifier
        questions={PEPTIDE_FUNNEL.questions}
        yesHref="/go/peptide-therapy/call"
        noHref="/go/peptide-therapy/not-a-fit"
        cta="See if it's a fit"
        startEvent="InitiateCheckout"
        compact
      />
    </div>
  );
}
