import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo";
import AssessmentServiceView from "@/components/services/AssessmentServiceView";
import { AUDIT_PAGE } from "@/lib/auditAdvisory";

export const metadata: Metadata = seoMetadata("/services/audit");

export default function AuditPage() {
  return <AssessmentServiceView page={AUDIT_PAGE} />;
}
