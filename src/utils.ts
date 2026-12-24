/** Page boundaries remain valid when a filter or deletion shrinks the dataset. */
export function paginate<T>(items: T[], requested: number, size: number) {
  const limit = Math.max(1, Math.floor(size) || 1);
  const pages = Math.max(1, Math.ceil(items.length / limit));
  const page = Math.min(pages, Math.max(1, Math.floor(requested) || 1));
  const offset = (page - 1) * limit;
  return { items: items.slice(offset, offset + limit), page, pages,
    start: items.length ? offset + 1 : 0, end: Math.min(offset + limit, items.length) };
}
/** Quote CSV fields and neutralize spreadsheet formula prefixes on export. */
export function safeCSV(value: string): string {
  const safe = /^[\s]*[=+@-]/.test(value) || /^[\t\r\n]/.test(value) ? "'" + value : value;
  return '"' + safe.replace(/"/g, '""') + '"';
}

export function parseCSV(text:string):string[][]{const out:string[][]=[];let row:string[]=[],cell='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}else if(c===','&&!quoted){row.push(cell);cell='';}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);out.push(row);row=[];cell='';}else cell+=c;}if(quoted)throw Error('Unclosed quoted field');if(cell||row.length){row.push(cell);out.push(row);}return out;}

/** Deterministic demo data so performance numbers are reproducible. */
export function makeRows(count: number) {
  const cats = ['Analytics', 'Design', 'Engineering', 'Infrastructure'], st = ['Active', 'In progress', 'Pending'], own = ['Alex', 'Maya', 'Jordan', 'Sam'];
  let seed = 42;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  return Array.from({ length: count }, (_, i) => ({ id: i + 1, name: `Account ${String(i + 1).padStart(5, '0')}`, category: cats[Math.floor(rnd() * 4)], status: st[Math.floor(rnd() * 3)], revenue: String(Math.floor(rnd() * 20000)), owner: own[Math.floor(rnd() * 4)] }));
}
