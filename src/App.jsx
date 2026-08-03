import { useEffect, useState } from "react";
import UserCard from "./todos/card/UserCard.jsx";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      {users.map((user) => (
        <UserCard
          key={user.id}
          id={user.id}
          fullName={user.name}
          address={user.address.city}
          phone={user.phone}
          email={user.email}
          company={user.company.name}
        />
      ))}
    </div>
  );
}

export default App;