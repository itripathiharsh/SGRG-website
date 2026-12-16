import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { termsOfUse } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms on which SGRG Group makes this website available, including permitted use, intellectual property and limitation of liability.",
};

export default function TermsOfUsePage() {
  return <LegalPage doc={termsOfUse} />;
}
