import type { RuntimeQueryResponse, RuntimeRow } from '../types'

type DynamicTableProps = {
  result: RuntimeQueryResponse | null
}

export default function DynamicTable({ result }: DynamicTableProps) {
  if (!result) {
    return (
      <div className="empty-state">
        Run a runtime query to render JSON results as a dynamic table.
      </div>
    )
  }

  const rows: RuntimeRow[] = result.rows ?? []
  const columns = result.columns.length
    ? result.columns
    : Array.from(new Set(rows.flatMap((row) => Object.keys(row))))

  if (!rows.length) {
    return (
      <div className="empty-state">
        Query completed successfully with 0 rows.
      </div>
    )
  }

  return (
    <div className="table-wrap">
      <div className="table-meta">{result.rowCount} row(s)</div>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td key={column}>{formatCell(row[column])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function formatCell(value: unknown) {
  if (value === null || value === undefined) {
    return ''
  }

  if (typeof value === 'object') {
    return JSON.stringify(value)
  }

  return String(value)
}
