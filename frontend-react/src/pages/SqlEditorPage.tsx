
import Editor from '@monaco-editor/react'
import { useState } from 'react'
import axios from 'axios'

export default function SqlEditorPage() {

  const [sql, setSql] = useState(`
SELECT KEY_1 VENDOR_ID
     , KEY_2 VENDOR_SITE_ID
FROM MGCMLAGDAT
WHERE FACTORY = :P_FACTORY
`)

  const [params, setParams] = useState<string[]>([])

  async function validate() {

    const res = await axios.post(
      'http://localhost:8080/api/sql/validate',
      { sql }
    )

    setParams(res.data.parameters)
  }

  return (
    <div>

      <h3>DataSource Designer</h3>

      <div style={{
        display:'flex',
        border:'1px solid #ddd',
        height:500
      }}>

        <div style={{flex:1}}>
          <Editor
            height='100%'
            defaultLanguage='sql'
            value={sql}
            onChange={(v)=>setSql(v || '')}
          />
        </div>

        <div style={{
          width:300,
          borderLeft:'1px solid #ddd',
          padding:16
        }}>

          <button onClick={validate}>
            Validate SQL
          </button>

          <h4>Parameters</h4>

          {
            params.map(p => (
              <div key={p}>
                :{p}
              </div>
            ))
          }

        </div>

      </div>

    </div>
  )
}
