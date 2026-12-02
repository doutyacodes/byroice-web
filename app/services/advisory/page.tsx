import type { Metadata } from "next";
import AssessmentServiceView from "@/components/services/AssessmentServiceView";
import { ADVISORY_PAGE } from "@/lib/auditAdvisory";

export const metadata: Metadata = {
  title: `${ADVISORY_PAGE.title} — ByRoice`,
  description: ADVISORY_PAGE.metaDescription,
};

export default function AdvisoryPage() {
  return <AssessmentServiceView page={ADVISORY_PAGE} />;
}
