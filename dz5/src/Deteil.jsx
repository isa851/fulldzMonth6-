import { useLocation, useNavigate } from "react-router-dom";

function Detail() {
  const { state: data } = useLocation();
  const navigate = useNavigate();

  if (!data) {
    return <h2>Пользователь не найден</h2>;
  }

  return (
    <div>
      <button onClick={() => navigate("/")}>
        Go back
      </button>
      <h1>{data.name.firstname}</h1>
      <h1>{data.username}</h1>
      <h1>{data.email}</h1>
      <h1>{data.phone}</h1>
    </div>
  );
}

export default Detail;
