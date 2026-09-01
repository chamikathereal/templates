const fs = require('fs');
const path = require('path');

const files = ['about/index.html', 'index.html', 'products/index.html', 'testimonials/index.html'];

function isHiddenHtmlElement(token, tag) {
  if (/\bhidden(?:\s|=|\/?>)/i.test(token) || /\baria-hidden\s*=\s*(?:"true"|'true')/i.test(token)) return true;
  if (tag === 'input') {
    const inputType = token.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if ((inputType?.[1] ?? inputType?.[2] ?? '').trim().toLowerCase() === 'hidden') return true;
  }
  const style = token.match(/\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const styleValue = style?.[1] ?? style?.[2] ?? '';
  return /\bdisplay\s*:\s*none\b/i.test(styleValue) || /\bvisibility\s*:\s*hidden\b/i.test(styleValue);
}

for (const file of files) {
  const fullPath = path.resolve('../shoe-template-premium/out', file);
  if (!fs.existsSync(fullPath)) continue;
  const html = fs.readFileSync(fullPath, 'utf-8');
  const stack = [];
  const tokens = html.matchAll(/<!--[\s\S]*?-->|<![^>]*>|<\/?[^>]+>|[^<]+/g);
  console.log('=== Checking', file, '===');
  for (const tokenMatch of tokens) {
    const token = tokenMatch[0];
    const offset = tokenMatch.index ?? 0;
    const parent = stack.at(-1);
    if (token.startsWith('<!--') || token.startsWith('<!')) continue;
    if (token.startsWith('</')) {
      const closingTag = token.slice(2, -1).trim().split(/\s+/)[0]?.toLowerCase();
      const matchingIndex = stack.map(e => e.tag).lastIndexOf(closingTag);
      if (matchingIndex >= 0) stack.splice(matchingIndex);
      continue;
    }
    if (token.startsWith('<')) {
      const tagMatch = token.match(/^<\s*([a-zA-Z0-9:-]+)/);
      if (!tagMatch) continue;
      const tag = tagMatch[1].toLowerCase();
      const hasField = /\bdata-preview-field-path\s*=/.test(token);
      const hasList = /\bdata-preview-list-path\s*=/.test(token);
      const hasItem = /\bdata-preview-item-path\s*=/.test(token);
      const hasStatic = /\bdata-preview-static\s*=/.test(token);
      const hasEdit = hasField || hasList || hasItem;
      const hidden = Boolean(parent?.hidden) || isHiddenHtmlElement(token, tag);
      if (hasEdit && hidden) {
        console.log('HIDDEN EDITABLE:', { tag, token: token.slice(0, 120), parent: parent?.tag, stack: stack.map(s => s.tag + (s.hidden ? '(hidden)' : '')) });
      }
      if (hasField && (tag === 'div' || tag === 'section' || tag === 'header' || tag === 'footer' || tag === 'main')) {
        console.log('BROAD FIELD CONTAINER:', { tag, token: token.slice(0, 120) });
      }
      if (hasStatic && (tag === 'div' || tag === 'section' || tag === 'header' || tag === 'footer' || tag === 'main')) {
        console.log('BROAD STATIC CONTAINER:', { tag, token: token.slice(0, 120) });
      }
      stack.push({ tag, hidden });
    }
  }
}
