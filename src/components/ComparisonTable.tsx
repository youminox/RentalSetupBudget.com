interface ComparisonTableProps {
  headers: string[];
  rows: string[][];
}

export default function ComparisonTable({ headers, rows }: ComparisonTableProps) {
  if (!headers.length || !rows.length) return null;

  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[var(--line)] bg-white shadow-sm">
      <table className="w-full min-w-[600px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[var(--line)] bg-rsbmist">
            {headers.map((h) => (
              <th
                key={h}
                className="px-4 py-3 font-display text-xs font-bold uppercase tracking-wider text-rsbdeep"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--line)]">
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-rsbmist/50 transition-colors">
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-rsbink" : "text-[var(--muted)]"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
