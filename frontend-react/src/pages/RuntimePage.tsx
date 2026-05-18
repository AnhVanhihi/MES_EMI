import Editor from '@monaco-editor/react'
import { AxiosError } from 'axios'
import { useMemo, useState } from 'react'
import { api } from '../api'
import DynamicParameterForm from '../components/DynamicParameterForm'
import DynamicTable from '../components/DynamicTable'
import type { RuntimeQueryResponse, SqlValidationResponse } from '../types'

const defaultSql = `SELECT *
FROM MGCMLAGDAT
WHERE FACTORY = :P_FACTORY`

export default function RuntimePage() {
  const [sql, setSql] = useState(defaultSql)
  const [parameters, setParameters] = useState<string[]>(['P_FACTORY'])
  const [result, setResult] = useState<RuntimeQueryResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const parameterPreview = useMemo(
    () => parameters.map((parameter) => `:${parameter}`).join(', '),
    [parameters]
  )

  async function detectParameters() {
    setLoading(true)
    setMessage('')

    try {
      const response = await api.post<SqlValidationResponse>('/api/sql/validate', { sql })
      setParameters(response.data.parameters)
      setMessage(response.data.success ? 'SQL is valid for runtime execution.' : response.data.errors.join(' '))
    } catch (exception) {
      setMessage(exception instanceof Error ? exception.message : 'Unable to detect parameters')
    } finally {
      setLoading(false)
    }
  }

  async function search(values: Record<string, string>) {
    setLoading(true)
    setMessage('')

    try {
      const response = await api.post<RuntimeQueryResponse>('/api/runtime/query', {
        sql,
        params: values
      })
      setResult(response.data)
    } catch (exception) {
      const axiosError = exception as AxiosError<{ message?: string }>
      setMessage(axiosError.response?.data?.message ?? axiosError.message ?? 'Runtime query failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="runtime-grid">
      <section className="card">
        <div className="card-header">
          <div>
            <h1>Runtime Query</h1>
            <p>SQL → detect params → dynamic input → Oracle bind → table render.</p>
          </div>
          <button disabled={loading} onClick={detectParameters}>
            Detect Params
          </button>
        </div>

        <Editor
          defaultLanguage="sql"
          height="300px"
          onChange={(value) => setSql(value ?? '')}
          options={{ minimap: { enabled: false }, fontSize: 14 }}
          theme="vs-dark"
          value={sql}
        />

        <div className="runtime-flow">
          <span>Detected: {parameterPreview || 'none'}</span>
        </div>

        {message && <div className="alert">{message}</div>}
      </section>

      <section className="card">
        <h2>Dynamic Parameter Form</h2>
        <DynamicParameterForm loading={loading} onSearch={search} params={parameters} />
      </section>

      <section className="card result-card">
        <h2>Dynamic Table</h2>
        <DynamicTable result={result} />
      </section>
    </div>
  )
}
