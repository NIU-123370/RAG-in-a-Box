import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import UploadPage from './pages/UploadPage'
import DocumentsPage from './pages/DocumentsPage'
import QueryPage from './pages/QueryPage'
import GraphPage from './pages/GraphPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<UploadPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="query" element={<QueryPage />} />
        <Route path="graph" element={<GraphPage />} />
      </Route>
    </Routes>
  )
}

export default App
