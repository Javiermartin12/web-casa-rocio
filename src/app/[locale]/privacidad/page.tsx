import { notFound } from "next/navigation";
import LegalPage from "@/components/legal/LegalPage";
import { legalPagesReady } from "@/config/legal";

type Props = { params: Promise<{ locale: string }> };

export default async function PrivacyPage({ params }: Props) {
  if (process.env.NODE_ENV === "production" && !legalPagesReady) notFound();
  const { locale } = await params;
  return <LegalPage locale={locale} type="privacy" />;
}
