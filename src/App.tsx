import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ScriptsProvider } from './context/ScriptsContext'
import { HomePage } from './pages/HomePage'
import { ScriptingPage } from './pages/ScriptingPage'

export default function App() {
  return (
    <ScriptsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/script/:id" element={<ScriptingPage />} />
        </Routes>
      </BrowserRouter>
    </ScriptsProvider>
  )
}
