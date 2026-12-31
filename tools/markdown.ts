// Turns index.html into index.md, a plain copy of the text for AI agents. The build runs this,
// so the two can't drift apart. It only knows the tags and classes that this page uses.
interface Node {
  tag: string;
  attrs: Record<string, string>;
  children: (Node | string)[];
}

const VOID = new Set(['meta', 'link', 'br', 'img', 'input']);
const BLOCKS = new Set(['html', 'body', 'main', 'section', 'article', 'header', 'div', 'p', 'h1', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'details', 'summary']);
// Pictures, controls and the menu mean nothing without a screen
const SKIP_TAGS = new Set(['head', 'script', 'style', 'svg', 'nav', 'button', 'figure', 'footer']);
const SKIP_CLASSES = ['menubar', 'skip', 'stage', 'cue', 'legend', 'needs-js', 'gate'];
const ENTITIES: Record<string, string> = { '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"' };

function parse(html: string): Node {
  const root: Node = { tag: 'root', attrs: {}, children: [] };
  const open = [root];
  const code = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
  for (const [piece, close, tag, attrs] of code.matchAll(/<(\/?)([a-z][a-z0-9]*)([^>]*)>|[^<]+/g)) {
    if (!tag) open.at(-1)!.children.push(piece.replace(/&\w+;/g, (name) => ENTITIES[name] ?? name));
    else if (close) {
      if (open.pop()!.tag !== tag) throw new Error(`index.md: unexpected </${tag}>`);
    } else {
      const node: Node = { tag, attrs: {}, children: [] };
      for (const [, name, value] of attrs.matchAll(/([\w-]+)(?:="([^"]*)")?/g)) node.attrs[name] = value ?? '';
      open.at(-1)!.children.push(node);
      if (!VOID.has(tag) && !attrs.endsWith('/')) open.push(node);
    }
  }
  return root;
}

const classes = (node: Node) => (node.attrs.class ?? '').split(' ');
const skipped = (node: Node) =>
  SKIP_TAGS.has(node.tag) ||
  node.attrs['aria-hidden'] === 'true' ||
  classes(node).some((name) => SKIP_CLASSES.includes(name)) ||
  // Links to another part of the page lead nowhere here
  (node.tag === 'a' && node.attrs.href?.startsWith('#'));

// The text inside one block, on one line
function inline(node: Node | string): string {
  if (typeof node === 'string') return node.replace(/\s+/g, ' ');
  if (skipped(node)) return '';
  const text = node.attrs['aria-label'] ?? node.children.map(inline).join('');
  if (node.tag === 'a') return `[${text}](${node.attrs.href})`;
  if (node.tag === 'strong') return `**${text}**`;
  return text;
}

// A sentence of its own, also when the page leaves out the full stop
const sentence = (text: string) => (/[.!?”]$/.test(text) ? text : `${text}.`);

// One line for an item of a list: its heading in bold, then the rest
function item(node: Node): string {
  const parts: string[] = [];
  let title = '';
  const collect = (from: Node) => {
    for (const child of from.children) {
      if (typeof child === 'string' || skipped(child)) continue;
      if (child.tag === 'div') collect(child);
      else if (!title && /^(h\d|dt|b)$/.test(child.tag)) title = inline(child).trim();
      else parts.push(sentence(inline(child).trim()));
    }
  };
  if (node.children.some((child) => typeof child !== 'string' && /^(div|h\d|dt|b)$/.test(child.tag))) collect(node);
  return title ? `- **${title}:** ${parts.join(' ')}` : `- ${inline(node).trim()}`;
}

function blocks(node: Node, deeper: number): string[] {
  const out: string[] = [];
  for (const child of node.children) {
    if (typeof child === 'string' || skipped(child)) continue;
    const { tag, attrs } = child;
    if (classes(child).includes('steps')) out.push('## A made-up example: one leaking tap, four people', ...blocks(child, 1));
    else if (/^h\d$/.test(tag)) out.push(`${'#'.repeat(Math.max(2, Number(tag[1])) + deeper)} ${inline(child).trim()}`);
    else if (tag === 'ul' || tag === 'ol' || tag === 'dl') {
      if (attrs['aria-label']) out.push(`${attrs['aria-label']}:`);
      out.push(child.children.filter((x): x is Node => typeof x !== 'string' && !skipped(x)).map(item).join('\n'));
    } else if (tag === 'summary') out.push(`**${inline(child).trim()}**`);
    else if (tag === 'a') out.push(`- ${inline(child)}`);
    else if (tag === 'p' || !BLOCKS.has(tag)) out.push(inline(child).trim());
    else out.push(...blocks(child, deeper));
  }
  return out.filter(Boolean);
}

export function toMarkdown(html: string): string {
  const meta = (name: string) => new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`).exec(html)![1];
  return `${[
    `# ${meta('og:site_name')}`,
    `> ${meta('description')}`,
    `This is the text of ${meta('og:url')}, without the pictures and the parts you can press. Last changed on ${/"dateModified": "([\d-]+)/.exec(html)![1]}.`,
    ...blocks(parse(html), 0),
    'My email address is on the page too. A person has to press “Show my email” there and pass a short check.',
  ].join('\n\n')}\n`;
}
