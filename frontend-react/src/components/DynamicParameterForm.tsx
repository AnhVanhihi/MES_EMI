import type { FormEvent } from 'react'
import { useMemo } from 'react'

type DynamicParameterFormProps = {
  params: string[]
  onSearch: (values: Record<string, string>) => void
  loading?: boolean
}

export default function DynamicParameterForm({
  params,
  onSearch,
  loading = false
}: DynamicParameterFormProps) {
  const uniqueParams = useMemo(() => Array.from(new Set(params)), [params])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const values: Record<string, string> = {}

    for (const [key, value] of formData.entries()) {
      values[key] = String(value)
    }

    onSearch(values)
  }

  if (!uniqueParams.length) {
    return (
      <div className="empty-state">
        Validate SQL to auto-generate runtime parameters.
      </div>
    )
  }

  return (
    <form className="parameter-form" onSubmit={submit}>
      {uniqueParams.map((param) => (
        <label className="field" key={param}>
          <span>{param}</span>
          <input name={param} placeholder={`Enter ${param}`} />
        </label>
      ))}

      <button disabled={loading} type="submit">
        {loading ? 'Running...' : 'Run Query'}
      </button>
    </form>
  )
}
