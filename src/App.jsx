import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import LibraryLogin from './components/LibraryLogin'
import Office from './components/Office'
import LibraryMain from './components/LibraryMain'

function App() {
  return (

    <Routes>
      <Route path="/" element={<LibraryLogin />} />
      <Route path="/office" element={<Office />} />
      <Route path="/main" element={<LibraryMain />} />
    </Routes>

  )
}

export default App
