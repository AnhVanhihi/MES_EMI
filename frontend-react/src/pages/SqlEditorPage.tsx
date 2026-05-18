import Editor from '@monaco-editor/react'
import { useState } from 'react'
import { api } from '../api'
import type { SqlValidationResponse } from '../types'

const starterSql = `SELECT KEY_1 AS VENDOR_ID,
       KEY_2 AS VENDOR_SITE_ID
FROM MGCMLAGDAT
WHERE FACTORY = :P_FACTORY
  AND KEY_1 = :P_VENDOR_ID`

export default function SqlEditorPage() {
  const [sql, setSql] = useState(starterSql)
  const [validation, setValidation] = useState<SqlValidationResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function validate() {
    setLoading(true)
    setError('')

    try {
      const response = await api.post<SqlValidationResponse>('/api/sql/validate', { sql })
      setValidation(response.data)
    } catch (exception) {
      setError(exception instanceof Error ? exception.message : 'Unable to validate SQL')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-grid">
      <section className="card editor-card">
        <div className="card-header">
          <div>
            <h1>SQL Editor</h1>
            <p>Write Oracle SQL and detect named parameters like :P_FACTORY.</p>
          </div>
          <button disabled={loading} onClick={validate}>
            {loading ? 'Validating...' : 'Validate SQL'}
          </button>
        </div>

        <Editor
          defaultLanguage="sql"
          height="520px"
          onChange={(value) => setSql(value ?? '')}
          options={{ minimap: { enabled: false }, fontSize: 14 }}
          theme="vs-dark"
          value={sql}
        />
      </section>

      <aside className="card parameter-panel">
        <h2>Parameter Panel</h2>
        {error && <div className="alert error">{error}</div>}
        {validation?.errors.map((item) => (
          <div className="alert error" key={item}>{item}</div>
        ))}

        <div className="parameter-list">
          {(validation?.parameters ?? []).map((param) => (
            <span className="pill" key={param}>:{param}</span>
          ))}
          {validation && !validation.parameters.length && (
            <div className="empty-state">No parameters detected.</div>
          )}
          {!validation && (
            <div className="empty-state">Click Validate SQL to detect parameters.</div>
          )}
        </div>
      </aside>
    </div>
  )
}
