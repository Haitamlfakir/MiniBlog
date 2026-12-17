import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div>
            <h1>Acceuil</h1>
            <p>Bienvenu sur MiniBlog Explorer.</p>
            <Link to="/articles">Voir les articles</Link>
            <br />
            <Link to="/auteurs">Voir les auteurs</Link>
        </div>
    )
}