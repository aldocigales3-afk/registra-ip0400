import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function AdministrarUsuarios() {
  const navigate = useNavigate();

  const [usuarios] = useState(() =>
    JSON.parse(localStorage.getItem("registraIpUsuarios") || "[]")
  );

  return (
    <Layout>
      <div className="dashboard">
        <h2>Administración de usuarios</h2>

        <p>Total de usuarios: {usuarios.length}</p>

        {usuarios.length === 0 && (
          <p>No hay usuarios registrados todavía.</p>
        )}

        {usuarios.map((usuario, index) => (
          <div className="obra-card" key={usuario.correo || index}>
            <h3>{usuario.nombre}</h3>
            <p>Correo: {usuario.correo}</p>
            <p>Tipo: {usuario.tipo}</p>
            <p>Rol: {usuario.rol || "Creador"}</p>
          </div>
        ))}

        <button onClick={() => navigate("/dashboard")}>
          Volver al Dashboard
        </button>
      </div>
    </Layout>
  );
}

export default AdministrarUsuarios;