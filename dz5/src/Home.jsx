import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Store } from "./Store";

function Home() {
  const { users, fetchUsers } = Store();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <h1>
            <Link to={`/user/${user.id}`}>
              {user.name?.firstname} - {user.username}
            </Link>
          </h1>
        </div>
      ))}
    </div>
  );
}

export default Home;
