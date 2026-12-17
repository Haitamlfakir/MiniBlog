import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function UsersList() {
  const { data: users, loading, error } = useFetch(API_URL + "/users");

  if (loading) {
    return <p>Chargement…</p>;
  }
  if (error) {
    return <p className="erreur">{error}</p>;
  }

  return (
    <div>
      <h1>Auteurs</h1>
      {users.map((user) => (
        <div key={user.id} className="carte">
          <h3><Link to={"/auteurs/" + user.id}>{user.name}</Link></h3>
          <p>{user.email}</p>
          <p>{user.address.city}</p>
        </div>
      ))}
    </div>
  );
}