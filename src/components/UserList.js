import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://api.github.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  if (!users.length) return <p>Loading...</p>;

  return (
    <div style={{ textAlign: "center", padding: "20px", background: "#007bff", minHeight: "100vh" }}>
      <h1 style={{ color: "white", textDecoration: "underline" }}>GitHub Users</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px", marginTop: "20px" }}>
        {users.map((user) => (
          <div key={user.id} style={{ background: "#f9f9f9", borderRadius: "10px", padding: "15px", width: "200px", margin: "auto" }}>
            <img src={user.avatar_url} alt={user.login} style={{ width: "80px", height: "80px", borderRadius: "50%", marginBottom: "10px" }} />
            <h3>{user.login}</h3>
            <Link to={`/user/${user.login}`} style={{ color: "#007bff", fontWeight: "bold", textDecoration: "none" }}>
              View profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
