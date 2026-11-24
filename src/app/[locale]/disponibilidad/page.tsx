import {setRequestLocale} from 'next-intl/server';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';

export default async function Availability({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const nav = await getTranslations({locale, namespace: 'Navigation'});
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <Link href="/" className="text-sm underline">â† {nav('home')}</Link>
      <h1 className="mt-12 text-4xl font-semibold">{nav('availability')}</h1>
    </main>
  );
}
