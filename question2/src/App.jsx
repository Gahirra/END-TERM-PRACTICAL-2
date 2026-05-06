import React, { useState, useEffect } from "react";

function App() {
  const API = "https://jsonplaceholder.typicode.com/users";

  const [users, setUsers] = useState([]); 

  useEffect(() => {                       
    fetch(API)
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h2>Users</h2>

      {users.map(user => (
        <div key={user.id}>
          <p>{user.username}</p>
          <p>{user.email}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default App;