import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function UserDetail() {
  const { login } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://api.github.com/users/${login}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [login]);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <img src={user.avatar_url} alt={user.login} width={120} />
      <h2>{user.login}</h2>
      <p><b>Name:</b> {user.name || "N/A"}</p>
      <p><b>Location:</b> {user.location || "N/A"}</p>
      <p><b>Public Repos:</b> {user.public_repos}</p>
      <a href={user.html_url} target="_blank" rel="noreferrer">
        View on GitHub
      </a>
      <br />
      <Link to="/"> Back to list</Link>
    </div>
  );
}
