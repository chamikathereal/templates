const fs = require('fs');
const html = fs.readFileSync('../shoe-template-premium/out/about/index.html', 'utf-8');

const stack = [];
const tokens = html.matchAll(/<!--[\s\S]*?-->|<![^>]*>|<\/?[^>]+>|[^<]+/g);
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
    const hasEdit = hasField || hasList || hasItem;
    const isSelfHidden = isHiddenHtmlElement(token, tag);
    const hidden = Boolean(parent?.hidden) || isSelfHidden;
    if (isSelfHidden) {
      console.log('SELF HIDDEN ELEMENT:', { tag, token: token.slice(0, 150), stackTags: stack.map(s => s.tag).join(' > ') });
    }
    stack.push({ tag, hidden });
  }
}
