import type { Metadata } from "next";
import AssessmentServiceView from "@/components/services/AssessmentServiceView";
import { AUDIT_PAGE } from "@/lib/auditAdvisory";

export const metadata: Metadata = {
  title: `${AUDIT_PAGE.title} — ByRoice`,
  description: AUDIT_PAGE.metaDescription,
};

export default function AuditPage() {
  return <AssessmentServiceView page={AUDIT_PAGE} />;
}
