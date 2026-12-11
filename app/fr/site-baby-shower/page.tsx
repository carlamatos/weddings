import { TranslatedEventPageView, translatedEventMetadata } from '@/app/ui/marketing/translated-event-page';

export const metadata = translatedEventMetadata('fr', 'baby-showers');

export default function Page() {
  return <TranslatedEventPageView lang="fr" pageKey="baby-showers" />;
}
