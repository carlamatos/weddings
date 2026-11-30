import Link from 'next/link';
import { ADMIN_SEARCH_MAX } from '@/app/lib/admin-data';
import { buttonBase, c } from './styles';

// Search box for an admin table: a plain GET form, so the results page can be
// bookmarked and paginated (the term travels as ?q=).
// params: the page's other settings (a sort, a period), kept by Search and Clear.
export default function AdminSearch({ path, value, placeholder, params = {} }: { path: string; value: string; placeholder: string; params?: Record<string, string> }) {
  const clear = new URLSearchParams(params).toString();
  return (
    <form method="get" action={path} role="search" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
      {Object.entries(params).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <input
        type="search"
        name="q"
        defaultValue={value}
        placeholder={placeholder}
        aria-label={placeholder}
        maxLength={ADMIN_SEARCH_MAX}
        style={searchInput}
      />
      <button type="submit" style={{ ...buttonBase, padding: '8px 16px', background: c.ink, color: '#fff' }}>Search</button>
      {value && <Link href={clear ? `${path}?${clear}` : path} style={{ fontSize: 12, color: c.soft }}>Clear</Link>}
    </form>
  );
}

export const searchInput: React.CSSProperties = {
  padding: '8px 10px',
  borderRadius: 8,
  border: `1px solid ${c.line}`,
  background: '#fff',
  fontSize: 13,
  color: c.ink,
  width: 320,
  maxWidth: '100%',
};
