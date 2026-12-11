import { TranslatedEventPageView, translatedEventMetadata } from '@/app/ui/marketing/translated-event-page';

export const metadata = translatedEventMetadata('fr', 'canada');

export default function Page() {
  return <TranslatedEventPageView lang="fr" pageKey="canada" />;
}
