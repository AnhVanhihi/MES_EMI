
export default function DynamicTable({
  data
}: any) {

  if (!data?.length) {
    return null
  }

  const columns =
    Object.keys(data[0])

  return (
    <table border={1}
      cellPadding={8}
      style={{
        width:'100%',
        borderCollapse:'collapse'
      }}
    >

      <thead>
        <tr>
          {
            columns.map(c => (
              <th key={c}>{c}</th>
            ))
          }
        </tr>
      </thead>

      <tbody>

        {
          data.map((row:any, i:number)=>(
            <tr key={i}>

              {
                columns.map(c => (
                  <td key={c}>
                    {String(row[c])}
                  </td>
                ))
              }

            </tr>
          ))
        }

      </tbody>

    </table>
  )
}
