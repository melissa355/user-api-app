import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css";

function UserList() {
  // État pour stocker la liste des utilisateurs
  const [listOfUser, setListOfUser] = useState([]);

  // Récupère les utilisateurs au montage du composant
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error(
          "Erreur lors de la récupération des utilisateurs :",
          error,
        );
      });
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        Liste des utilisateurs 📋
      </h2>
      <div className="user-list">
        {listOfUser.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-name">{user.name}</div>
            <div className="user-email">✉️ {user.email}</div>
            <div className="user-phone">📞 {user.phone}</div>
            <div className="user-website">🌐 {user.website}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
