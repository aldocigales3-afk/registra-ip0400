import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "./Layout";

function CentroNotificaciones() {
  const [notificaciones, setNotificaciones] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const usuario = JSON.parse(
    localStorage.getItem("registraIpUsuario") || "null"
  );

  const consultarNotificaciones = useCallback(async () => {
    try {
      const respuesta = await fetch(
        `http://localhost:4000/notificaciones?correo=${encodeURIComponent(
          usuario?.correo || ""
        )}`
      );

      if (!respuesta.ok) {
        throw new Error("No se pudieron consultar las notificaciones.");
      }

      const datos = await respuesta.json();
      setNotificaciones(datos);
      setError("");
    } catch (error) {
      setError(error.message);
    }
  }, [usuario?.correo]);

  useEffect(() => {
    const tiempoInicial = setTimeout(() => {
      consultarNotificaciones();
    }, 0);

    const intervalo = setInterval(() => {
      consultarNotificaciones();
    }, 10000);

    return () => {
      clearTimeout(tiempoInicial);
      clearInterval(intervalo);
    };
  }, [consultarNotificaciones]);

  const marcarComoLeida = async (id) => {
    try {
      const respuesta = await fetch(
        `http://localhost:4000/notificaciones/${id}/leida`,
        {
          method: "PATCH"
        }
      );

      if (!respuesta.ok) {
        throw new Error("No se pudo actualizar la notificación.");
      }

      await consultarNotificaciones();
    } catch (error) {
      setError(error.message);
    }
  };

  const noLeidas = notificaciones.filter(
    (notificacion) => !notificacion.leida
  ).length;

  return (
    <Layout>
      <div className="dashboard">
        <h2>Centro de notificaciones</h2>

        <p>
          Notificaciones sin leer: {noLeidas}
        </p>

        <button onClick={() => navigate("/dashboard")}>
          Volver al Dashboard
        </button>

        {error && <p role="alert">{error}</p>}

        {notificaciones.length === 0 && !error && (
          <p>No tienes notificaciones.</p>
        )}

        {notificaciones.map((notificacion) => (
          <div key={notificacion.id} className="obra-card">
            <p>{notificacion.mensaje}</p>

            <small>
              {new Date(notificacion.fecha).toLocaleString("es-MX")}
            </small>

            <p>
              Estado: {notificacion.leida ? "Leída" : "No leída"}
            </p>

            {!notificacion.leida && (
              <button
                onClick={() => marcarComoLeida(notificacion.id)}
              >
                Marcar como leída
              </button>
            )}
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default CentroNotificaciones;