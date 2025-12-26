import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Store } from "./Store";

function Deteil() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, fetchUserById } = Store();

  useEffect(() => {
    fetchUserById(id);
  }, [id, fetchUserById]);

  return (
    <div>
      <h1>{user?.name?.firstname}</h1>
      <h1>{user?.username}</h1>
      <h1>{user?.email}</h1>
      <h1>{user?.phone}</h1>

      <button onClick={() => navigate("/")}>
        Go back
      </button>
    </div>
  );
}

export default Deteil;
