import { permanentRedirect } from "next/navigation";

// Our Work is now two pages (Client Mandate and Independent Mandate); this keeps
// old links and bookmarks to /our-work working.
export default function OurWorkRedirectPage() {
  permanentRedirect("/our-work/client-mandate");
}
