import Link from 'next/link';
import { appHref } from '@/app/lib/app-url';
import type { ArticleBlock, ArticleSection } from '@/app/lib/marketing/blog';
import { startQuery } from '@/app/lib/start-intent';
import { THEME_CARDS } from '@/app/lib/marketing/theme-cards';
import { previewImage } from '@/app/ui/themes/preview-image';
import BudgetTool from './budget-tool';
import GuestTool from './guest-tool';
import PaletteTool from './palette-tool';
import RsvpTool from './rsvp-tool';
import { ThemeGrid } from './theme-grid';
import { ZoomableScreenshot } from './zoomable-screenshot';
import { Rich } from './rich';
import { BLOG_UI } from '@/app/lib/marketing/blog-i18n';

type Lang = keyof typeof BLOG_UI;

// Article markup ([link text](/path) and **bold**) is rendered by Rich.
export { Rich };

function Block({ block, lang = 'en' }: { block: ArticleBlock; lang?: Lang }) {
  const ui = BLOG_UI[lang];
  // Text in the article's language links "Live Party" to its own Live Party page.
  const rich = (text: string) => <Rich text={text} liveParty={ui.liveParty} />;
  switch (block.type) {
    case 'p':
      return <p>{rich(block.text)}</p>;
    case 'h3':
      return <h3 className="mk-h3">{block.text}</h3>;
    case 'list':
    case 'checklist':
      return (
        <ul className={block.type === 'checklist' ? 'mk-checklist' : 'mk-list'}>
          {block.items.map((li) => <li key={li}>{rich(li)}</li>)}
        </ul>
      );
    case 'note':
      return <p className="mk-note">{rich(block.text)}</p>;
    case 'image':
      return (
        <figure className="mk-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...previewImage(block.src, '(max-width: 820px) 100vw, 780px')} alt={block.alt} />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case 'screenshot':
      return (
        <div className={block.narrow ? 'mk-article-shot mk-article-shot--narrow' : 'mk-article-shot'}>
          <ZoomableScreenshot shot={block} />
        </div>
      );
    case 'try':
      return (
        <p className="mk-try">
          <Link href={appHref(ui.register) + startQuery('website', undefined, block.occasion).replace('?', ui.register.includes('?') ? '&' : '?')} data-cta="guide-try">
            {ui.tryIt} <span aria-hidden="true">→</span>
          </Link>
          <span>{block.text}</span>
        </p>
      );
    case 'templates': {
      const themes = block.slugs.map((s) => THEME_CARDS.find((t) => t.slug === s)).filter((t) => t !== undefined);
      return <div className="mk-article-templates"><ThemeGrid themes={themes} columns={2} /></div>;
    }
    case 'palette-tool':
      return <PaletteTool lang={lang} />;
    case 'tool':
      return block.tool === 'budget' ? <BudgetTool lang={lang} /> : block.tool === 'rsvp' ? <RsvpTool lang={lang} /> : <GuestTool lang={lang} />;
    case 'cta':
      return (
        <div className="mk-article-cta">
          <p className="mk-article-cta-title">{block.title}</p>
          <p>{block.text}</p>
          <Link href={appHref(ui.register)} className="btn-primary" data-cta="blog">{block.button}</Link>
        </div>
      );
  }
}

export function ArticleSections({ sections, lang = 'en' }: { sections: ArticleSection[]; lang?: Lang }) {
  return (
    <>
      {sections.map((s, i) => (
        <section className="mk-block" id={s.id} key={s.heading ?? i}>
          {s.heading && <h2 className="mk-h2">{s.heading}</h2>}
          {s.blocks.map((b, j) => <Block key={j} block={b} lang={lang} />)}
        </section>
      ))}
    </>
  );
}
