import Link from "next/link";
import { legalConfig, legalPagesReady, privacyPolicyReady } from "@/config/legal";
import { legalTranslations, type LegalLocale, type LegalPageType } from "./legalTranslations";

type Props = { locale: string; type: LegalPageType };

function getLocale(input: string): LegalLocale {
  const language = input.split("-")[0];
  if (language in legalTranslations) return language as LegalLocale;
  return "es";
}

export default function LegalPage({ locale, type }: Props) {
  const language = getLocale(locale);
  const t = legalTranslations[language];
  const page = t.pages[type];
  const pageReady =
    type === "privacy" ? privacyPolicyReady : legalPagesReady;
  const fields: Record<string, string> = {
    OWNER: legalConfig.ownerName || t.toConfirm,
    TAX_ID: legalConfig.identificationNumber || t.toConfirm,
    ADDRESS: legalConfig.businessAddress || t.toConfirm,
    EMAIL: legalConfig.contactEmail || t.toConfirm,
    PRIVACY_EMAIL: legalConfig.privacyEmail || t.toConfirm,
    REGISTER: legalConfig.businessRegistration || t.notApplicable,
    TOURISM: legalConfig.touristRegistration || t.toConfirm,
  };
  const fill = (text: string) => text.replace(/\{(OWNER|TAX_ID|ADDRESS|EMAIL|PRIVACY_EMAIL|REGISTER|TOURISM)\}/g, (_, key: string) => fields[key] ?? "");
  const base = `/${locale}`;
  const navigation = [
    { slug: "aviso-legal", label: t.pages.notice.title, key: "notice" },
    { slug: "privacidad", label: t.pages.privacy.title, key: "privacy" },
    { slug: "cookies", label: t.pages.cookies.title, key: "cookies" },
  ];

  return (
    <main id="contenido-legal" className="min-h-screen bg-[#F7F4EE] text-[#253B33]">
      <div className="mx-auto w-full max-w-350 px-6 py-14 sm:px-10 sm:py-18 lg:px-16 lg:py-22">
        <Link href={base} className="inline-flex min-h-10 items-center gap-2 border-b border-[#B77B61] text-sm font-medium text-[#29443B] hover:text-[#B77B61]">
          <span aria-hidden="true">←</span> {t.backHome}
        </Link>

        {!pageReady && (
          <div role="status" className="mt-8 border-l-3 border-[#B77B61] bg-[#EEE6DA] px-5 py-4 text-sm leading-6 text-[#634F43]">
            <strong className="font-semibold">{t.draftTitle}</strong> {t.draftDescription}
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-10 border-b border-[#D7CFC3] pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#AD7659]">{t.kicker}</p>
            <h1 className="mt-5 font-serif text-[clamp(2.75rem,5vw,5rem)] leading-[1.08] font-normal tracking-tight text-[#253B33]">{page.title}</h1>
          </div>
          <p className="max-w-160 text-base leading-8 text-[#61706B]">{fill(page.description)}</p>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:self-start">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A4775E]">{t.onThisPage}</p>
            <nav aria-label={t.onThisPage} className="mt-5">
              <ol className="space-y-3 border-l border-[#D8CFC3] pl-5">
                {page.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a href={`#apartado-${index + 1}`} className="text-sm leading-6 text-[#57675D] underline-offset-4 hover:text-[#A66E55] hover:underline">{section.heading}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div>
            {page.sections.map((section, index) => (
              <section key={section.heading} id={`apartado-${index + 1}`} className="scroll-mt-24 border-b border-[#D8CFC3] py-7 first:pt-0 last:border-b-0">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#B77B61]">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-serif text-2xl leading-tight text-[#253B33] sm:text-3xl">{section.heading}</h2>
                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-[15px] leading-8 text-[#5F6D66]">{fill(paragraph)}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="border-t border-[#D8CFC3] pt-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#AD7659]">{t.related}</p>
          <nav aria-label={t.related} className="mt-4 flex flex-wrap gap-x-7 gap-y-4">
            {navigation.filter((item) =>
        item.key !== type &&
        (process.env.NODE_ENV !== "production" ||
          (item.key === "privacy" ? privacyPolicyReady : legalPagesReady))
      ).map((item) => (
              <Link key={item.slug} href={`${base}/${item.slug}`} className="border-b border-[#B77B61] pb-1 text-sm font-medium text-[#29443B] hover:text-[#B77B61]">{item.label}</Link>
            ))}
          </nav>
        </div>
      </div>
    </main>
  );
}
