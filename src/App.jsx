import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Hjem from "./Sider/Hjem"
import FilmSide from "./Sider/FilmSide"

function App() {
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path="/" element={<Hjem />} />
          <Route path="/:movie" element={<FilmSide />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
export default App;