
export default function DynamicParameterForm({
  params,
  onSearch
}: any) {

  async function submit(e: any) {

    e.preventDefault()

    const formData = new FormData(e.target)

    const values: any = {}

    for (const [k, v] of formData.entries()) {
      values[k] = v
    }

    onSearch(values)
  }

  return (
    <form onSubmit={submit}>

      <div style={{
        display:'flex',
        gap:16,
        marginBottom:20
      }}>

        {
          params.map((p: string) => (
            <div key={p}>

              <div>{p}</div>

              <input
                name={p}
              />

            </div>
          ))
        }

        <button type='submit'>
          Search
        </button>

      </div>

    </form>
  )
}
