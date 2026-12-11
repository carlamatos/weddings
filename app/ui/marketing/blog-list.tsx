'use client';

import Link from 'next/link';
import type { ImgHTMLAttributes } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';

// The blog index's cards, with a search box and pages of PAGE_SIZE. The
// server passes every post (so the first page is in the HTML and crawlers
// still find every article through the sitemap and the pages' links); the
// search and the page live in the URL (?q=…&page=2) so a result can be
// shared or reloaded, without making the page dynamic.

export type BlogListCard = {
  href: string;
  img: ImgHTMLAttributes<HTMLImageElement>;
  meta: string;
  title: string;
  summary: string;
  search: string; // title, summary, topic and keywords, for the search box
};

type Lang = 'en' | 'es' | 'fr';

const WORDS: Record<Lang, {
  label: string; placeholder: string; clear: string; read: string; none: (q: string) => string; count: (n: number) => string;
  prev: string; next: string; page: (n: number, of: number) => string; pages: string;
}> = {
  en: {
    label: 'Search the blog', placeholder: 'Search articles: seating, RSVP, budget…', clear: 'Clear', read: 'Read the article',
    none: (q) => `No articles match “${q}”. Try another word.`, count: (n) => `${n} article${n === 1 ? '' : 's'}`,
    prev: '← Previous', next: 'Next →', page: (n, of) => `Page ${n} of ${of}`, pages: 'Blog pages',
  },
  es: {
    label: 'Buscar en el blog', placeholder: 'Busca artículos: mesas, invitaciones, presupuesto…', clear: 'Borrar', read: 'Leer la guía',
    none: (q) => `Ningún artículo coincide con «${q}». Prueba con otra palabra.`, count: (n) => `${n} artículo${n === 1 ? '' : 's'}`,
    prev: '← Anterior', next: 'Siguiente →', page: (n, of) => `Página ${n} de ${of}`, pages: 'Páginas del blog',
  },
  fr: {
    label: 'Rechercher dans le blogue', placeholder: 'Rechercher : plan de table, invitations, budget…', clear: 'Effacer', read: 'Lire le guide',
    none: (q) => `Aucun article ne correspond à « ${q} ». Essayez un autre mot.`, count: (n) => `${n} article${n === 1 ? '' : 's'}`,
    prev: '← Précédent', next: 'Suivant →', page: (n, of) => `Page ${n} sur ${of}`, pages: 'Pages du blogue',
  },
};

export const BLOG_PAGE_SIZE = 9;

// Lower case without accents, so "quinceanera" finds "quinceañera".
const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function BlogList({ cards, lang = 'en', readLabel }: { cards: BlogListCard[]; lang?: Lang; readLabel?: string }) {
  const w = WORDS[lang];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);

  // Start from the URL (?q=…&page=…), after the first render so the HTML matches.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q') ?? '';
    const p = Number(params.get('page')) || 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the URL once on load
    if (q) setQuery(q);
    if (p > 1) setPage(p);
  }, []);

  const index = useMemo(() => cards.map((c) => fold(c.search)), [cards]);
  const words = fold(query).split(/\s+/).filter(Boolean);
  const matches = words.length ? cards.filter((_, i) => words.every((t) => index[i].includes(t))) : cards;
  const pageCount = Math.max(1, Math.ceil(matches.length / BLOG_PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const shown = matches.slice((current - 1) * BLOG_PAGE_SIZE, current * BLOG_PAGE_SIZE);

  // Keep the URL in step, without adding a history entry for every key.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set('q', query.trim()); else url.searchParams.delete('q');
    if (current > 1) url.searchParams.set('page', String(current)); else url.searchParams.delete('page');
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
  }, [query, current]);

  const go = (p: number) => {
    setPage(p);
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={top} style={{ scrollMarginTop: 90 }}>
      <form className="mk-blog-search" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="blog-search" className="mk-visually-hidden">{w.label}</label>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" className="mk-blog-search-icon">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16.5 16.5 L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          id="blog-search"
          type="search"
          value={query}
          placeholder={w.placeholder}
          autoComplete="off"
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
        />
        {query && <button type="button" onClick={() => { setQuery(''); setPage(1); }}>{w.clear}</button>}
      </form>
      <p className="mk-blog-count" aria-live="polite">
        {words.length ? (matches.length ? w.count(matches.length) : w.none(query.trim())) : w.count(cards.length)}
      </p>

      {shown.length > 0 && (
        <div className="mk-cards">
          {shown.map((c) => (
            <Link key={c.href} href={c.href} className="mk-card mk-post-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...c.img} alt="" className="mk-post-card-img" />
              <span className="mk-post-meta">{c.meta}</span>
              <h2 className="mk-card-title">{c.title}</h2>
              <p>{c.summary}</p>
              <span className="mk-card-more">{readLabel ?? w.read} →</span>
            </Link>
          ))}
        </div>
      )}

      {pageCount > 1 && (
        <nav className="mk-pager" aria-label={w.pages}>
          <button type="button" onClick={() => go(current - 1)} disabled={current === 1}>{w.prev}</button>
          <span className="mk-pager-pages">
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" onClick={() => go(n)} aria-current={n === current ? 'page' : undefined} aria-label={w.page(n, pageCount)}>{n}</button>
            ))}
          </span>
          <button type="button" onClick={() => go(current + 1)} disabled={current === pageCount}>{w.next}</button>
        </nav>
      )}
    </div>
  );
}
