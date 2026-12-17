import { Link } from "react-router-dom";

export default function PostCard({post}){
    return (
        <div className="carte">
            <h3>{post.title}</h3>
            <p>{post.body.substring(0,100)}...</p>
            <Link to={"/articles/" + post.id}>Lire la suite</Link>
        </div>
    )
}