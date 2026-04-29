export function DataTable({
  caption,
  headers,
  rows,
}: {
  caption?: string
  headers?: string[]
  rows?: { cells?: string[] }[]
}) {
  return (
    <figure className="my-8 overflow-x-auto border border-border-default">
      {caption && (
        <figcaption className="border-b border-border-default px-4 py-2 font-mono text-xs uppercase tracking-wider text-fg-muted">
          // {caption}
        </figcaption>
      )}
      <table className="w-full border-collapse font-mono text-sm">
        {headers && headers.length > 0 && (
          <thead>
            <tr className="border-b border-border-default bg-bg-elevated">
              {headers.map((h, i) => (
                <th
                  key={i}
                  className="px-4 py-2 text-left text-fg-primary font-medium"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows?.map((row, i) => (
            <tr
              key={i}
              className="border-b border-border-default last:border-0 odd:bg-bg-surface"
            >
              {row.cells?.map((cell, j) => (
                <td
                  key={j}
                  className="px-4 py-2 text-fg-secondary tabular-nums"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
