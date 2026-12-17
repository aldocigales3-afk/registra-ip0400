import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { generarCertificado } from "../utils/generarCertificado";

function DetalleObra() {
  const { folio } = useParams();
  const navigate = useNavigate();

  const [obra, setObra] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/obras")
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("No se pudieron consultar las obras.");
        }
        return respuesta.json();
      })
      .then((obras) => {
        const encontrada = obras.find(
          (elemento) => elemento.folio === folio
        );

        if (!encontrada) {
          setError("No se encontró la obra solicitada.");
          return;
        }

        setObra(encontrada);
      })
      .catch((error) => setError(error.message));
  }, [folio]);

  if (error) {
    return (
      <Layout>
        <p role="alert">{error}</p>
        <button onClick={() => navigate("/dashboard")}>
          Volver
        </button>
      </Layout>
    );
  }

  if (!obra) {
    return (
      <Layout>
        <p>Cargando información de la obra...</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="dashboard">
        <h2>Detalles de la obra</h2>

        <h3>{obra.titulo}</h3>

        <p><strong>Folio:</strong> {obra.folio}</p>
        <p><strong>Categoría:</strong> {obra.categoria}</p>
        <p><strong>Descripción:</strong> {obra.descripcion}</p>
        <p><strong>Autor:</strong> {obra.autor}</p>
        <p>
          <strong>Fecha:</strong>{" "}
          {new Date(obra.fecha).toLocaleDateString("es-MX")}
        </p>

        <button onClick={() => generarCertificado(obra)}>
          Descargar certificado
        </button>

        <button
          onClick={() =>
            navigate("/comparador/" + obra.folio)
          }
        >
          Comparar similitud con otras obras
        </button>

        <button onClick={() => navigate("/dashboard")}>
          Volver al Dashboard
        </button>
      </div>
    </Layout>
  );
}

export default DetalleObra;