import { TranslatedEventPageView, translatedEventMetadata } from '@/app/ui/marketing/translated-event-page';

export const metadata = translatedEventMetadata('es', 'canada');

export default function Page() {
  return <TranslatedEventPageView lang="es" pageKey="canada" />;
}
