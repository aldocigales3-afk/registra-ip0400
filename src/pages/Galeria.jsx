import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function Galeria() {
  const navigate = useNavigate();

  const [obras, setObras] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [orden, setOrden] = useState("recientes");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/obras")
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("Error al cargar las obras");
        }
        return respuesta.json();
      })
      .then((datos) => {
        if (!Array.isArray(datos)) {
          throw new Error("Formato de datos incorrecto");
        }

        setObras(datos);
        setCargando(false);
      })
      .catch((error) => {
        console.error(error);
        setError("No se pudieron cargar las obras. Comprueba el servidor.");
        setCargando(false);
      });
  }, []);

  const obrasFiltradas = obras
    .filter((obra) => {
      const texto = busqueda.toLowerCase();

      const titulo = String(obra.titulo || "").toLowerCase();
      const autor = String(obra.autor || "").toLowerCase();

      const coincideTexto =
        titulo.includes(texto) || autor.includes(texto);

      const coincideCategoria =
        categoria === "Todas" || obra.categoria === categoria;

      return coincideTexto && coincideCategoria;
    })
    .sort((a, b) => {
      const fechaA = new Date(a.fecha).getTime() || 0;
      const fechaB = new Date(b.fecha).getTime() || 0;

      return orden === "recientes"
        ? fechaB - fechaA
        : fechaA - fechaB;
    });

  return (
    <Layout>
      <main className="galeria">
        <h2>Galería de obras</h2>

        <p>Explora las obras registradas en REGISTRA-IP.</p>

        <div className="controles-galeria">
          <input
            type="search"
            placeholder="Buscar por título o autor..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            aria-label="Buscar obras por título o autor"
          />

          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            aria-label="Filtrar por categoría"
          >
            <option value="Todas">Todas las categorías</option>
            <option value="Diseño">Diseño</option>
            <option value="Fotografía">Fotografía</option>
            <option value="Literatura">Literatura</option>
            <option value="Cine">Cine</option>
          </select>

          <select
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
            aria-label="Ordenar por fecha"
          >
            <option value="recientes">Más recientes primero</option>
            <option value="antiguas">Más antiguas primero</option>
          </select>
        </div>

        {/* ISO 9241: se informa al usuario cuando las obras están cargando. */}
        {cargando && (
          <p className="mensaje-carga" role="status">
            Cargando obras...
          </p>
        )}

        {error && <p role="alert">{error}</p>}

        {!cargando && !error && (
          <>
            <p className="contador-obras">
              Obras encontradas: {obrasFiltradas.length}
            </p>

            {obrasFiltradas.length === 0 ? (
              <p>No se encontraron obras.</p>
            ) : (
              <div className="grid-galeria">
                {obrasFiltradas.map((obra) => (
                  <article
                    key={obra.folio}
                    className="tarjeta-galeria"
                  >
                   <div className="imagen-obra">
  <img
    src={"http://localhost:4000/uploads/" + encodeURIComponent(obra.archivo)}
    alt={obra.titulo}
    style={{
      display: "block",
      width: "100%",
      height: "200px",
      objectFit: "contain"
    }}
  />
</div>

                    <h3>{obra.titulo}</h3>

                    <p>
                      Autor: {obra.autor || "No especificado"}
                    </p>

                    <p>Categoría: {obra.categoria}</p>

                    <p>Folio: {obra.folio}</p>

                    <p>
                      Fecha:{" "}
                      {obra.fecha
                        ? new Date(obra.fecha).toLocaleDateString()
                        : "No disponible"}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        navigate("/obra/" + obra.folio)
                      }
                    >
                     
                    Ver detalles
                    {/* ISO 9241: botón con área táctil mínima de 44 px para facilitar su uso. */}
                    </button>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </Layout>
  );
}

export default Galeria;
