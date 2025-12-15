import { Link, Route, Routes } from "react-router"
import "./App.css"
import Home from "./page/Home"
import VideoGames from "./page/VideoGames"
import VideoGame from "./page/VideoGame"

function App() {
  return (
    <>
      <header>
        <Link to="/">
          <p>Video Games Library</p>
        </Link>
        <nav>
          <Link to="/videogames">Video Games</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/videogames" element={<VideoGames />} />
          <Route path="/videogames/:id" element={<VideoGame />} />
        </Routes>
      </main>
    </>
  )
}

export default App
