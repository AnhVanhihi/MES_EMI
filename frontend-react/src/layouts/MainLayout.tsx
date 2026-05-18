
export default function MainLayout({ children }: any) {

  return (
    <div>

      <div style={{
        height: 60,
        background: '#111827',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 20
      }}>
        MES Platform
      </div>

      <div style={{display:'flex'}}>

        <div style={{
          width: 220,
          borderRight: '1px solid #ddd',
          minHeight: '100vh',
          padding: 20
        }}>
          <div>Setup</div>
          <div>Designer</div>
          <div>Runtime</div>
          <div>Report</div>
        </div>

        <div style={{flex:1}}>
          {children}
        </div>

      </div>

    </div>
  )
}
