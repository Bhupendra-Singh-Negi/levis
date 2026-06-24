import api from "../services/auth";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      await api.post("/logout");

      localStorage.removeItem("isLoggedIn");

      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={logoutHandler}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;