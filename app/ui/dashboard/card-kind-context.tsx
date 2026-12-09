'use client';

import { createContext, useContext } from 'react';
import type { CardKind } from '@/app/lib/card-kind';

// Which card the host chose in the Design step (app/lib/card-kind.ts), and
// the thank-you message as saved: the Send step (InvitationSender, rendered
// on the server and passed in) sends what the designer shows.
export const CardKindContext = createContext<{ kind: CardKind; thankYouMessage: string }>({ kind: 'invitation', thankYouMessage: '' });

export const useCardKind = () => useContext(CardKindContext);
