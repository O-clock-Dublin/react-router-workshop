import { Link, useParams } from "react-router"
import type { Game } from "../types/Game"
import { videoGames } from "../data/videoGames"

export default function VideoGame() {
  const { id } = useParams()
  const videoGame: Game | undefined = videoGames.find(
    (game) => game.id === Number(id)
  )
  return (
    <div>
      {videoGame ? (
        <article>
          <h1>{videoGame.title}</h1>
          <h3>{videoGame.genre}</h3>
          <img src={videoGame.imgUrl} alt={videoGame.title} />
        </article>
      ) : (
        <p>
          Jeu non trouvé ou supprimé <Link to="/">Retourner à l'accueil</Link>
        </p>
      )}
    </div>
  )
}
