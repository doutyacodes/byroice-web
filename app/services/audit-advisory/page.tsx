import { permanentRedirect } from "next/navigation";

/** Legacy combined route split into `/services/audit` and `/services/advisory`. */
export default function AuditAdvisoryRedirectPage() {
  permanentRedirect("/services/audit");
}
