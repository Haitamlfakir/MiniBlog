import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div>
            <h1>404 - Page introuvable</h1>
            <Link to="/" >Retour a l'acceuil</Link>
        </div>
    )
}