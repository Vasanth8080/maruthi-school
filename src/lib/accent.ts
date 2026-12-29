/**
 * Headings may mark one accent word or phrase with *asterisks*, as the Nature
 * homepage does ("Room to *grow*"). It is shown in italic serif in the palette's
 * accent colour. Everything else is escaped, so a heading can never carry markup.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const accent = (t: string): string => esc(t).replace(/\*([^*]+)\*/g, '<em class="acc">$1</em>');

/** The same heading as plain text, for titles, labels and alt text. */
export const plain = (t: string): string => t.replace(/\*([^*]+)\*/g, '$1');
