import React from 'react';
import { Link } from 'react-router-dom';
import { nb } from '../lib/typo';

/*
 * The text format of the guides. A blank line starts a new block:
 *   "## " and "### " open subheadings, lines starting with "- " form a list, lines starting with "1. " a numbered one.
 * Inside a line: **bold**, `code` and [text](address). Addresses starting with "/" stay on the site.
 */
const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

const inline = (text, fix) =>
  text.split(INLINE).map((part, index) => {
    const key = `${index}-${part.slice(0, 12)}`;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={key}>{fix(part.slice(2, -2))}</strong>;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return <code key={key}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, to] = link;
      return to.startsWith('/') ? (
        <Link key={key} className="link" to={to}>
          {fix(label)}
        </Link>
      ) : (
        <a key={key} className="link" href={to} target="_blank" rel="noopener noreferrer">
          {fix(label)}
        </a>
      );
    }
    return fix(part);
  });

const plain = (text) => text;

const ArticleBody = ({ content, lang = 'pl' }) => {
  // nb() is Polish typesetting: it must not touch English text.
  const fix = lang === 'pl' ? nb : plain;
  return String(content)
    .split(/\n{2,}/)
    .map((block, index) => {
      const text = block.trim();
      const key = `${index}-${text.slice(0, 24)}`;
      if (text.startsWith('### ')) return <h3 key={key}>{inline(text.slice(4), fix)}</h3>;
      if (text.startsWith('## ')) return <h2 key={key}>{inline(text.slice(3), fix)}</h2>;
      const lines = text.split('\n');
      const items = (cut) => lines.map((line) => <li key={line}>{inline(line.replace(cut, ''), fix)}</li>);
      if (lines.every((line) => line.startsWith('- '))) return <ul key={key}>{items(/^- /)}</ul>;
      if (lines.every((line) => /^\d+\. /.test(line))) return <ol key={key}>{items(/^\d+\. /)}</ol>;
      return <p key={key}>{inline(text, fix)}</p>;
    });
};

export default ArticleBody;
