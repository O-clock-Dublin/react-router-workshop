import { Link } from "react-router"
import { videoGames } from "../data/videoGames"
import type { Game } from "../types/Game"

export default function VideoGames() {
  return (
    <div>
      <h1>All our video games</h1>
      <ul>
        {videoGames.map((game: Game) => (
          <li key={game.id}>
            <Link to={`/videogames/${game.id}`}>
              <h2>{game.title}</h2>
              <h3>{game.genre}</h3>
              <img src={game.imgUrl} alt={game.title} />
            </Link>
          </li>
        ))}
        <li>La liste des jv</li>
      </ul>
    </div>
  )
}
