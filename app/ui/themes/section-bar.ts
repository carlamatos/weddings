// The small row of buttons at the top right of a section in the editor:
// "Change background" (SectionBackgrounds.tsx) and the ↑ / ↓ and Hide
// buttons (SectionArrange.tsx) share it, so they sit side by side. Created
// on demand inside the section; both portal their buttons into it.
export const SECTION_BAR_CLASS = 'mg-sec-bar';

export function sectionBar(host: HTMLElement, place: 'section' | 'banner' = 'section'): HTMLElement {
  let bar = [...host.children].find((c): c is HTMLElement => c instanceof HTMLElement && c.classList.contains(SECTION_BAR_CLASS));
  if (!bar) {
    bar = document.createElement('div');
    bar.className = SECTION_BAR_CLASS;
    host.appendChild(bar);
  }
  const cs = getComputedStyle(host);
  if (cs.position === 'static') host.style.setProperty('position', 'relative');
  if (place === 'banner') {
    // Left of the banner, below the editor's sticky bar ("Change banner" is on the right).
    bar.style.top = '72px';
    bar.style.left = '14px';
    bar.style.right = 'auto';
  } else {
    // Below a wavy or masked top edge, where the buttons would be hidden.
    bar.style.top = cs.maskImage && cs.maskImage !== 'none' ? '72px' : '14px';
  }
  return bar;
}

// Changes made by these buttons (and the editor's other additions) that a
// MutationObserver watching the page should ignore.
export const EDITOR_ADDITIONS = '.mg-bg-btn, .mg-bg-layer, .mg-sec-bar, .mg-hidden-veil';
export function isEditorMutation(r: MutationRecord): boolean {
  if (r.target instanceof Element && r.target.closest('.mg-sec-bar, .mg-hidden-veil')) return true;
  const nodes = [...r.addedNodes, ...r.removedNodes];
  return nodes.length > 0 && nodes.every((n) => n instanceof Element && n.matches(EDITOR_ADDITIONS));
}
