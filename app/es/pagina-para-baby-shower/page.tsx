import { TranslatedEventPageView, translatedEventMetadata } from '@/app/ui/marketing/translated-event-page';

export const metadata = translatedEventMetadata('es', 'baby-showers');

export default function Page() {
  return <TranslatedEventPageView lang="es" pageKey="baby-showers" />;
}
