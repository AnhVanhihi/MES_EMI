
import { useState } from 'react'
import axios from 'axios'

import DynamicParameterForm
from '../components/DynamicParameterForm'

import DynamicTable
from '../components/DynamicTable'

export default function RuntimePage() {

  const [data, setData] = useState([])

  const params = [
    'P_FACTORY'
  ]

  async function search(values:any) {

    const res = await axios.post(
      'http://localhost:8080/api/runtime/query',
      {
        sql: `
          SELECT *
          FROM MGCMLAGDAT
          WHERE FACTORY = :P_FACTORY
        `,
        params: values
      }
    )

    setData(res.data)
  }

  return (
    <div>

      <h3>Runtime Screen</h3>

      <DynamicParameterForm
        params={params}
        onSearch={search}
      />

      <DynamicTable data={data} />

    </div>
  )
}
