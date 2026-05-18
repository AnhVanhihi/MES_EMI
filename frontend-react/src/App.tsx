
import MainLayout from './layouts/MainLayout'
import SqlEditorPage from './pages/SqlEditorPage'
import RuntimePage from './pages/RuntimePage'

export default function App() {

  return (
    <MainLayout>

      <div style={{padding:20}}>
        <h2>MES Runtime Platform</h2>

        <SqlEditorPage />

        <hr />

        <RuntimePage />
      </div>

    </MainLayout>
  )
}
