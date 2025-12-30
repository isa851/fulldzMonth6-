import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useStore } from "./store";

function Home() {
  const { users, fetchUsers } = useStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      {users.map((data) => (
        <Link
          key={data.id}
          to={`/deteil/${data.id}`}
          state={data}
          style={{ display: "block", marginBottom: 12 }}
        >
          <h1>{data.username}</h1>
        </Link>
      ))}
    </div>
  );
}

export default Home;
