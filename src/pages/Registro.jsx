import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function Registro() {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [tipo, setTipo] = useState("");
  const [errores, setErrores] = useState([]);

  const validarRegistro = (e) => {
    e.preventDefault();

    const nuevosErrores = [];

    if (!nombre.trim()) {
      nuevosErrores.push("El nombre es obligatorio.");
    }

    if (!correo.trim()) {
      nuevosErrores.push("El correo es obligatorio.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      nuevosErrores.push("Ingresa un correo válido.");
    }

    if (!tipo) {
      nuevosErrores.push("Selecciona un tipo de creador.");
    }

    setErrores(nuevosErrores);

    if (nuevosErrores.length === 0) {
    const nombreNormalizado = nombre
  .trim()
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "");

const correoNormalizado = correo.trim().toLowerCase();

const esModerador =
  nombreNormalizado === "aldo gabriel cigales vazquez" &&
  correoNormalizado === "aldocigales3@gmail.com";

const esAdministrador =
  nombreNormalizado === "carlos eduardo martinez lopez" &&
  correoNormalizado === "carlos.admin@registraip.com";

const usuario = {
  nombre,
  correo,
  tipo,
  rol: esAdministrador
  ? "Administrador"
  : esModerador
    ? "Moderador"
    : "Creador"
};

      localStorage.setItem(
        "registraIpUsuario",
        JSON.stringify(usuario)
      );

      navigate("/dashboard");
    }
  };

  return (
    <Layout>
      <div className="registro">
        <h2>Registro de creadores</h2>
        <p>Completa tus datos para registrarte.</p>

        <div aria-live="polite" role="alert">
          {errores.map((error, index) => (
            <p key={index} style={{ color: "red" }}>
              {error}
            </p>
          ))}
        </div>

        <form onSubmit={validarRegistro}>
          <label>Nombre completo:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Escribe tu nombre"
          />

          <label>Correo electrónico:</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="ejemplo@correo.com"
          />

          <label>Tipo de creador:</label>
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option value="">Selecciona una opción</option>
            <option value="Diseñador">Diseñador</option>
            <option value="Fotógrafo">Fotógrafo</option>
            <option value="Escritor">Escritor</option>
            <option value="Cineasta">Cineasta</option>
          </select>

          <button type="submit">Registrarme</button>
        </form>
      </div>
    </Layout>
  );
}

export default Registro;