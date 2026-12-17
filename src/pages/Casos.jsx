import { useEffect, useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable
} from "@hello-pangea/dnd";
import Layout from "../components/Layout";

function Casos() {
  const [casos, setCasos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const usuario = JSON.parse(
  localStorage.getItem("registraIpUsuario") || "null"
);

const puedeMoverCasos =
  usuario?.rol === "Moderador" ||
  usuario?.rol === "Administrador";

  const estados = [
    "Reportado",
    "En revisión",
    "Resuelto"
  ];

 useEffect(() => {
  async function cargarCasos() {
    try {
      const respuesta = await fetch(
        "http://localhost:4000/casos"
      );

      if (!respuesta.ok) {
        throw new Error("No se pudieron cargar los casos.");
      }

      const datos = await respuesta.json();
      setCasos(datos);

    } catch (error) {
      setError(error.message);

    } finally {
      setCargando(false);
    }
  }

  cargarCasos();
}, []);

async function manejarArrastre(resultado) {
  const { source, destination, draggableId } = resultado;

  if (!destination) return;

  if (source.droppableId === destination.droppableId) {
    return;
  }

  const transicionesPermitidas = {
    "Reportado": "En revisión",
    "En revisión": "Resuelto"
  };

  if (
    transicionesPermitidas[source.droppableId] !==
    destination.droppableId
  ) {
    setError("No se permite ese cambio de estado.");
    return;
  }

  try {
    const respuesta = await fetch(
      `http://localhost:4000/casos/${draggableId}/estado`,
      {
        method: "PATCH",
       headers: {
  "Content-Type": "application/json",
  "x-rol": usuario?.rol || "Creador"
},
        body: JSON.stringify({
          estado: destination.droppableId
        })
      }
    );

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.mensaje);
    }

    setCasos((anteriores) =>
      anteriores.map((caso) =>
        caso.folio === draggableId ? datos : caso
      )
    );

    setError("");

  } catch (error) {
    setError(error.message);
  }
}

  return (
    <Layout>
      <div className="tablero-casos">
        <h2>EXPEDIENTES DE CASOS DE PLAGIO</h2>

        <p>
          Seguimiento de reportes y posibles coincidencias
          entre obras.
        </p>

        {!puedeMoverCasos && (
  <p>
    Modo de solo lectura. Solo Moderadores y Administradores
    pueden mover los expedientes.
  </p>
)}

        {cargando && <p>Cargando expedientes...</p>}

        {error && <p role="alert">{error}</p>}

        {!cargando && !error && (
          <DragDropContext onDragEnd={manejarArrastre}>
            <div className="columnas-casos">
              {estados.map((estado) => (
                <div className="columna-casos" key={estado}>
                  <h3>{estado}</h3>

                  <Droppable
  droppableId={estado}
  isDropDisabled={!puedeMoverCasos}
>
                    {(provided) => (
                      <div
                        className="lista-casos"
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                      >
                        {casos
                          .filter((caso) => caso.estado === estado)
                          .map((caso, index) => (
                            <Draggable
  key={caso.folio}
  draggableId={caso.folio}
  index={index}
  isDragDisabled={!puedeMoverCasos}
>
                              {(provided) => (
                                <div
                                  className="tarjeta-caso"
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                >
                                  <h4>{caso.folio}</h4>

                                  <p>
  Fecha de reporte: {
    new Date(caso.fechaReporte).toLocaleDateString("es-MX")
  }
</p>

                                  <p>
                                    Obra original: {caso.folioObraOriginal}
                                  </p>

                                  <p>
                                    Obra sospechosa: {caso.folioObraSospechosa}
                                  </p>

                                  <p>
                                    Similitud: {caso.porcentajeSimilitud}%
                                  </p>

                                  <p>
                                    Estado: {caso.estado}
                                  </p>
                                  <p>
  Tiempo en este estado: {
    (() => {
      const fecha = new Date(
        caso.fechaCambioEstado || caso.fechaReporte
      );

      const minutos = Math.floor(
        (Date.now() - fecha.getTime()) / 60000
      );

      const horas = Math.floor(minutos / 60);
      const dias = Math.floor(horas / 24);

      if (dias > 0) return `${dias} días`;
      if (horas > 0) return `${horas} horas`;

      return `${minutos} minutos`;
    })()
  }
</p>
                                </div>
                              )}
                            </Draggable>
                          ))}

                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              ))}
            </div>
          </DragDropContext>
        )}
      </div>
    </Layout>
  );
}

export default Casos;