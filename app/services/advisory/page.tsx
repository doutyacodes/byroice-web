import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo";
import AssessmentServiceView from "@/components/services/AssessmentServiceView";
import { ADVISORY_PAGE } from "@/lib/auditAdvisory";

export const metadata: Metadata = seoMetadata("/services/advisory");

export default function AdvisoryPage() {
  return <AssessmentServiceView page={ADVISORY_PAGE} />;
}
