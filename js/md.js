// Hiện Markdown cơ bản (tiêu đề, bảng, danh sách, trích dẫn). Luôn thoát ký tự HTML trước.
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/&#60;br\s*\/?&#62;/g, '<br>');

// Ô của một dòng bảng. '\|' là dấu gạch nằm trong ô, không phải vạch chia cột.
export const cells = (line) => line.replace(/\\\|/g, '\u0001').split('|').slice(1, -1)
  .map((c) => c.replace(/\u0001/g, '|').trim());

export function markdown(text) {
  const out = [];
  let table = [];
  let fence = false;
  let list = [];
  const flushList = () => {
    if (list.length) out.push(`<ul>${list.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`);
    list = [];
  };
  const flush = () => {
    if (!table.length) return;
    const rows = table.filter((r) => !/^[\s|:-]+$/.test(r)).map(cells);
    out.push(`<div class="table"><table>${rows.map((c, i) => `<tr>${c.map((x) => (i ? `<td>${inline(x)}</td>` : `<th>${inline(x)}</th>`)).join('')}</tr>`).join('')}</table></div>`);
    table = [];
  };
  for (const line of text.split(/\r?\n/)) {
    if (line.startsWith('```')) { flush(); fence = !fence; continue; }
    if (line.startsWith('|')) { flushList(); table.push(line); continue; }
    flush();
    const li = !fence && line.match(/^\s*[-+] (.*)$/);
    if (li) { list.push(li[1]); continue; }
    flushList();
    const h = line.match(/^(#{1,4}) (.*)$/);
    if (h) out.push(`<h${h[1].length + 1}>${inline(h[2])}</h${h[1].length + 1}>`);
    else if (/^\s*---+\s*$/.test(line)) out.push('<hr>');
    else if (line.startsWith('>')) out.push(`<blockquote>${inline(line.replace(/^>\s?/, ''))}</blockquote>`);
    else if (line.trim()) out.push(`<p>${inline(line)}</p>`);
  }
  flush();
  flushList();
  return out.join('');
}
