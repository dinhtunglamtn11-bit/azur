// Hiện Markdown cơ bản (tiêu đề, bảng, danh sách, trích dẫn). Luôn thoát ký tự HTML trước.
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');

export function markdown(text) {
  const out = [];
  let table = [];
  let fence = false;
  const flush = () => {
    if (!table.length) return;
    const rows = table.filter((r) => !/^[\s|:-]+$/.test(r)).map((r) => r.split('|').slice(1, -1));
    out.push(`<div class="table"><table>${rows.map((c, i) => `<tr>${c.map((x) => (i ? `<td>${inline(x.trim())}</td>` : `<th>${inline(x.trim())}</th>`)).join('')}</tr>`).join('')}</table></div>`);
    table = [];
  };
  for (const line of text.split(/\r?\n/)) {
    if (line.startsWith('```')) { flush(); fence = !fence; continue; }
    if (line.startsWith('|') && !fence) { table.push(line); continue; }
    flush();
    const h = line.match(/^(#{1,4}) (.*)$/);
    if (h) out.push(`<h${h[1].length + 1}>${inline(h[2])}</h${h[1].length + 1}>`);
    else if (/^\s*---+\s*$/.test(line)) out.push('<hr>');
    else if (line.startsWith('>')) out.push(`<blockquote>${inline(line.replace(/^>\s?/, ''))}</blockquote>`);
    else if (line.trim()) out.push(`<p>${inline(line)}</p>`);
  }
  flush();
  return out.join('');
}
