import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function ComparadorSimilitud() {
  const { folio } = useParams();
  const navigate = useNavigate();

  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:4000/obras/${folio}/similares`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("No se pudo realizar la comparación.");
        }
        return respuesta.json();
      })
      .then((datos) => {
        setResultado(datos);
        setCargando(false);
      })
      .catch((error) => {
        setError(error.message);
        setCargando(false);
      });
  }, [folio]);

  const obtenerColor = (porcentaje) => {
    if (porcentaje < 40) return "#198754";
    if (porcentaje <= 70) return "#e0a800";
    return "#dc3545";
  };

  return (
    <Layout>
      <div className="comparador">
        <h2>Comparador de similitud entre obras</h2>

        {cargando && <p>Cargando comparación...</p>}

        {error && <p role="alert">{error}</p>}

        {resultado && (
          <>
            <h3>Obra original</h3>

            <div className="tarjeta-comparacion">
              <h3>{resultado.obraOriginal.titulo}</h3>
              <p>Folio: {resultado.obraOriginal.folio}</p>
              <p>Autor: {resultado.obraOriginal.autor}</p>
              <p>Categoría: {resultado.obraOriginal.categoria}</p>
              <p>{resultado.obraOriginal.descripcion}</p>
            </div>

            <h3>Posibles coincidencias</h3>

            <div className="contenedor-comparaciones">
              {resultado.similares.map((obra) => (
                <div className="tarjeta-comparacion" key={obra.folio}>
                  <h3>{obra.titulo}</h3>
                  <p>Folio: {obra.folio}</p>
                  <p>Autor: {obra.autor}</p>
                  <p>Categoría: {obra.categoria}</p>
                  <p>{obra.descripcion}</p>

                  <h3>Similitud: {obra.porcentaje}%</h3>

                  <div className="barra-similitud">
                    <div
                      style={{
                        width: `${obra.porcentaje}%`,
                        backgroundColor: obtenerColor(obra.porcentaje),
                        height: "14px",
                        borderRadius: "10px"
                      }}
                    />
                  </div>

                 {obra.porcentaje > 70 && (
  <button
    onClick={async () => {
      try {
        const respuesta = await fetch(
          "http://localhost:4000/casos",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              folioObraOriginal: resultado.obraOriginal.folio,
              folioObraSospechosa: obra.folio,
              porcentajeSimilitud: obra.porcentaje
            })
          }
        );

        const datos = await respuesta.json();

        if (!respuesta.ok) {
          throw new Error(datos.mensaje || "No se pudo registrar el caso.");
        }

        alert("Caso registrado correctamente: " + datos.folio);

        navigate("/casos");

      } catch (error) {
        alert(error.message);
      }
    }}
  >
    Reportar como plagio
  </button>
)}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

export default ComparadorSimilitud;