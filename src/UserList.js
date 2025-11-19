import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css"; 

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setListOfUser(response.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="container">
      <h1 className="title">List of Users</h1>

      <div className="cards">
        {listOfUser.map((user) => (
          <div className="card" key={user.id}>
            <h3>{user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>City:</strong> {user.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
