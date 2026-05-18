import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import RuntimePage from './pages/RuntimePage'
import SqlEditorPage from './pages/SqlEditorPage'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Navigate replace to="/sql-editor" />} />
        <Route path="/sql-editor" element={<SqlEditorPage />} />
        <Route path="/runtime" element={<RuntimePage />} />
      </Route>
    </Routes>
  )
}
