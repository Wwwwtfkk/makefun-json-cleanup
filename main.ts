// JSON Cleanup Sprint: keep first record per id, sort by numeric id.
// Node 22 standard library only; reads stdin, writes stdout.

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk: string) => { input += chunk; });
process.stdin.on('end', () => {
  const records: Array<Record<string, unknown>> = JSON.parse(input || '[]');
  const seen = new Set<number>();
  const kept: Array<Record<string, unknown>> = [];
  for (const record of records) {
    const id = record.id as number;
    if (!seen.has(id)) {
      seen.add(id);
      kept.push(record);
    }
  }
  kept.sort((a, b) => (a.id as number) - (b.id as number));
  process.stdout.write(JSON.stringify(kept) + '\n');
});
