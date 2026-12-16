import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function Dashboard() {
  const navigate = useNavigate();

  const usuario = JSON.parse(
    localStorage.getItem("registraIpUsuario") || "null"
  );

  const cerrarSesion = () => {
    localStorage.removeItem("registraIpUsuario");
    navigate("/", { replace: true });
  };

  return (
    <Layout>
      <div className="dashboard">
        <h2>¡Bienvenido, {usuario?.nombre}!</h2>

        <p>Tu registro se realizó correctamente.</p>
        <p>Correo: {usuario?.correo}</p>
        <p>Tipo de creador: {usuario?.tipo}</p>

        <button onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </div>
    </Layout>
  );
}

export default Dashboard;