import type { Metadata } from "next";
import { PeptideCallStep } from "@/components/funnel/PeptideCallStep";

export const metadata: Metadata = {
  title: "Call to Take the Next Step",
  description: "Call Perspective Health to take the next step.",
};

export default function PeptideCallPage() {
  return <PeptideCallStep step={3} total={3} />;
}
