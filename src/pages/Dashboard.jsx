import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";

function Dashboard() {
  const navigate = useNavigate();
  const [obras, setObras] = useState([]);
  const [error, setError] = useState("");

  const usuario = JSON.parse(
    localStorage.getItem("registraIpUsuario") || "null"
  );
  useEffect(() => {
  if (!usuario) return;

  const usuariosRegistrados = JSON.parse(
    localStorage.getItem("registraIpUsuarios") || "[]"
  );

  const existeUsuario = usuariosRegistrados.some(
    (u) => u.correo === usuario.correo
  );

  if (!existeUsuario) {
    usuariosRegistrados.push(usuario);

    localStorage.setItem(
      "registraIpUsuarios",
      JSON.stringify(usuariosRegistrados)
    );
  }
}, [usuario]);

  useEffect(() => {
    fetch("http://localhost:4000/obras")
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("No se pudieron consultar las obras.");
        }
        return respuesta.json();
      })
      .then((datos) => setObras(datos))
      .catch((error) => setError(error.message));
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("registraIpUsuario");
    const usuariosRegistrados = JSON.parse(
  localStorage.getItem("registraIpUsuarios") || "[]"
);

const existeUsuario = usuariosRegistrados.some(
  (u) => u.correo === usuario.correo
);

if (!existeUsuario) {
  usuariosRegistrados.push(usuario);

  localStorage.setItem(
    "registraIpUsuarios",
    JSON.stringify(usuariosRegistrados)
  );
}
    navigate("/", { replace: true });
  };

  return (
    <Layout>
      <div className="dashboard">
        <h2>¡Bienvenido, {usuario?.nombre}!</h2>

        <p>Tu registro se realizó correctamente.</p>
        <p>Correo: {usuario?.correo}</p>
        <p>Tipo de creador: {usuario?.tipo}</p>
        <p>Rol: {usuario?.rol || "Creador"}</p>

        <hr />

        <h2>Mis obras registradas</h2>

        {error && <p role="alert">{error}</p>}

        {obras.length === 0 && !error && (
          <p>No hay obras registradas.</p>
        )}

        {obras.map((obra) => (
          <div key={obra.folio} className="obra-card">
            <h3>{obra.titulo}</h3>
            <p>Folio: {obra.folio}</p>
            <p>Categoría: {obra.categoria}</p>

            <button
              onClick={() => navigate("/obra/" + obra.folio)}
            >
              Ver detalles
            </button>
          </div>
        ))}

        <hr />

        <h2>Opciones</h2>

        <button onClick={() => navigate("/registrar-obra")}>
          Registrar nueva obra
        </button>

        <button onClick={() => navigate("/galeria")}>
          Ver galería de obras
        </button>

        <button onClick={() => navigate("/casos")}>
  Ver expedientes de plagio
</button>

{usuario?.rol === "Administrador" && (
  <button onClick={() => navigate("/administrar-usuarios")}>
    Gestionar usuarios
  </button>
)}

<button onClick={() => navigate("/notificaciones")}>
  Centro de notificaciones
</button>

        <button onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </div>
    </Layout>
  );
}

export default Dashboard;