import { defaultTreeAdapter, parse, parseFragment, serialize } from "parse5";

export { parse, serialize };

function* descendants(root) {
  const pending = [...(root.childNodes ?? [])].reverse();
  while (pending.length) {
    const node = pending.pop();
    yield node;
    const children = node.content?.childNodes ?? node.childNodes ?? [];
    for (let index = children.length - 1; index >= 0; index--) pending.push(children[index]);
  }
}

export function elements(root, tag) {
  return Array.from(descendants(root)).filter(node => node.tagName && (!tag || node.tagName === tag));
}

export function attr(node, name) {
  return node?.attrs.find(attribute => attribute.name === name)?.value;
}

export function setAttr(node, name, value) {
  const existing = node?.attrs.find(attribute => attribute.name === name);
  if (existing) existing.value = String(value);
  else node?.attrs.push({ name, value: String(value) });
}

export function hasToken(node, name, token) {
  return (attr(node, name) ?? "").split(/\s+/).includes(token);
}

export function textContent(node) {
  return node ? Array.from(descendants(node), child => child.nodeName === "#text" ? child.value : "").join("") : "";
}

export function insertHtml(parent, html, prepend = false) {
  if (!parent) return;
  const fragment = parseFragment(parent, html);
  const first = prepend ? parent.childNodes[0] : undefined;
  for (const child of fragment.childNodes) {
    if (first) defaultTreeAdapter.insertBefore(parent, child, first);
    else defaultTreeAdapter.appendChild(parent, child);
  }
}
