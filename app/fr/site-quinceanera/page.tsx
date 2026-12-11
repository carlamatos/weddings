import { TranslatedEventPageView, translatedEventMetadata } from '@/app/ui/marketing/translated-event-page';

export const metadata = translatedEventMetadata('fr', 'quinceaneras');

export default function Page() {
  return <TranslatedEventPageView lang="fr" pageKey="quinceaneras" />;
}
