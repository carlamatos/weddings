import { TranslatedEventPageView, translatedEventMetadata } from '@/app/ui/marketing/translated-event-page';

export const metadata = translatedEventMetadata('es', 'birthdays');

export default function Page() {
  return <TranslatedEventPageView lang="es" pageKey="birthdays" />;
}
