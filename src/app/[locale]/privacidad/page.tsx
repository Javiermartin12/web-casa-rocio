import { notFound } from "next/navigation";
import LegalPage from "@/components/legal/LegalPage";
import { privacyPolicyReady } from "@/config/legal";

type Props = { params: Promise<{ locale: string }> };

export default async function PrivacyPage({ params }: Props) {
  if (process.env.NODE_ENV === "production" && !privacyPolicyReady) notFound();
  const { locale } = await params;
  return <LegalPage locale={locale} type="privacy" />;
}
