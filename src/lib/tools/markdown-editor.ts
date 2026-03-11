/**
 * Markdown Editor Tool
 *
 * Renders markdown to HTML
 *
 * @MX:NOTE - Simple markdown parser for preview functionality
 */

/**
 * Renders markdown to HTML
 *
 * @param markdown - Markdown text
 * @returns HTML string
 */
export function renderMarkdown(markdown: string | null | undefined): string {
  if (!markdown) return ''

  let html = markdown

  // Escape HTML to prevent XSS (except for markdown syntax characters)
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Code blocks (```language\ncode\n```)
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (match, lang, code) => {
    return `<pre><code class="language-${lang}">${code}</code></pre>`
  })

  // Inline code (`code`)
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>')

  // Headings (#, ##, ###)
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>')
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>')
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>')

  // Bold (**text**)
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')

  // Italic (*text*)
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>')

  // Links [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')

  // Unordered lists (- item)
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>')
  html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')

  // Ordered lists (1. item)
  html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
  html = html.replace(/(<li>.*<\/li>\n?)+/g, (match) => {
    if (match.includes('<ul>')) return match // Skip if already wrapped
    return `<ol>${match}</ol>`
  })

  // Blockquotes (&gt; quote - after escaping)
  html = html.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>')

  // Horizontal rules (--- or ***)
  html = html.replace(/^[-*]{3,}$/gm, '<hr />')

  // Paragraphs (double newline)
  html = html.replace(/\n\n/g, '</p><p>')

  // Wrap in paragraphs if not already wrapped
  if (!html.startsWith('<')) {
    html = `<p>${html}</p>`
  }

  return html
}
