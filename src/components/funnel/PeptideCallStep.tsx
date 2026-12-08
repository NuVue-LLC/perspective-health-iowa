import { SITE_CONFIG } from "@/lib/constants";
import { CALLBACKS_ENABLED, PEPTIDE_FUNNEL } from "@/lib/peptide-funnel";
import { MetaPixel } from "@/components/funnel/MetaPixel";
import { VslPlayer } from "@/components/funnel/VslPlayer";
import { CallPanel } from "@/components/funnel/CallPanel";
import { Steps } from "@/components/funnel/Steps";

// The "you're a fit, call now" step. Shared by both peptide funnels, which
// differ only in how many steps come before it.
export function PeptideCallStep({
  step,
  total,
  pixelId = PEPTIDE_FUNNEL.pixelId,
  base = "/go/peptides",
}: {
  step: number;
  total: number;
  /** Which Meta dataset this funnel reports to. */
  pixelId?: string;
  /** Where this funnel's callback pages live. */
  base?: string;
}) {
  const { video } = PEPTIDE_FUNNEL;
  return (
    <div className="mx-auto w-full max-w-5xl text-center">
      {/* Reaching this page means all three qualifying answers were Yes. */}
      <MetaPixel pixelId={pixelId} events={["Lead"]} />
      <Steps current={step} total={total} />
      <h1 className="text-[26px] font-medium leading-[1.15] text-[#2B2B2B] sm:text-[38px]">
        You&apos;re a fit. <strong className="font-extrabold text-teal">Call now</strong> to take the next step.
      </h1>
      <div className="mt-4 text-left">
        <VslPlayer
          src={video.src}
          poster={video.poster}
          duration={video.duration}
          chapters={video.chapters}
          startTitle="Meet Stacey first"
          startSub="1 minute, sound on"
          endText="Call us to take the next step."
          aside={
            <CallPanel
              phone={SITE_CONFIG.phone}
              phoneRaw={SITE_CONFIG.phoneRaw}
              hours={PEPTIDE_FUNNEL.officeHours}
              callbacks={CALLBACKS_ENABLED}
              offer={PEPTIDE_FUNNEL.offer}
              callbackHref={`${base}/book`}
            />
          }
        />
      </div>
    </div>
  );
}
