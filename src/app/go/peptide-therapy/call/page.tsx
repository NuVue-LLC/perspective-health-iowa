import type { Metadata } from "next";
import { PEPTIDE_FACTS } from "@/lib/peptide-funnel";
import { PeptideCallStep } from "@/components/funnel/PeptideCallStep";

export const metadata: Metadata = {
  title: "Call to Take the Next Step",
  description: "Call Perspective Health to take the next step.",
};

export default function PeptideCallPage() {
  return <PeptideCallStep step={2} total={2} pixelId={PEPTIDE_FACTS.pixelId} base={PEPTIDE_FACTS.base} />;
}
