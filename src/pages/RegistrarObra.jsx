import { useState } from "react";
import Layout from "../components/Layout";

function RegistrarObra() {
  const [datos, setDatos] = useState({
    paso: 1,
    archivo: null,
    titulo: "",
    categoria: "",
    descripcion: "",
    folio: "",
    error: ""
  });

  const actualizarDatos = (campo, valor) => {
    setDatos((anterior) => ({
      ...anterior,
      [campo]: valor,
      error: ""
    }));
  };

  const siguiente = () => {
    setDatos((anterior) => ({
      ...anterior,
      paso: anterior.paso + 1,
      error: ""
    }));
  };

  const atras = () => {
    setDatos((anterior) => ({
      ...anterior,
      paso: anterior.paso - 1,
      error: ""
    }));
  };

  const registrarObra = async () => {
  try {
    const formulario = new FormData();

    formulario.append("archivo", datos.archivo);
    formulario.append("titulo", datos.titulo);
    formulario.append("categoria", datos.categoria);
    formulario.append("descripcion", datos.descripcion);

    const usuarioGuardado = JSON.parse(
      localStorage.getItem("registraIpUsuario") || "{}"
    );

    formulario.append("autor", usuarioGuardado.nombre || "Autor no especificado");

    const respuesta = await fetch("http://localhost:4000/obras", {
      method: "POST",
      body: formulario
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(resultado.mensaje);
    }

    setDatos((anterior) => ({
      ...anterior,
      folio: resultado.obra.folio,
      error: ""
    }));

  } catch (error) {
    setDatos((anterior) => ({
      ...anterior,
      error: error.message
    }));
  }
};

  return (
    <Layout>
      <div className="wizard">
        <h2>Registro de obra</h2>
        <p>Paso {datos.paso} de 4</p>

        <div className="progreso">
          {[1, 2, 3, 4].map((numero) => (
            <div
              key={numero}
              className={
                numero <= datos.paso ? "paso activo" : "paso"
              }
            >
              {numero}
            </div>
          ))}
        </div>

        {datos.paso === 1 && (
          <section>
            <h3>1. Subir archivo</h3>
            <p>Selecciona el archivo de tu obra.</p>

            <input
              type="file"
              onChange={(e) =>
                actualizarDatos("archivo", e.target.files[0] || null)
              }
            />

            <button
              disabled={!datos.archivo}
              onClick={siguiente}
            >
              Siguiente
            </button>
          </section>
        )}

        {datos.paso === 2 && (
          <section>
            <h3>2. Metadatos de la obra</h3>

            <label>Título:</label>
            <input
              type="text"
              value={datos.titulo}
              onChange={(e) =>
                actualizarDatos("titulo", e.target.value)
              }
              placeholder="Nombre de la obra"
            />

            <label>Categoría:</label>
            <select
              value={datos.categoria}
              onChange={(e) =>
                actualizarDatos("categoria", e.target.value)
              }
            >
              <option value="">Selecciona una categoría</option>
              <option value="Fotografía">Fotografía</option>
              <option value="Diseño">Diseño</option>
              <option value="Literatura">Literatura</option>
              <option value="Audiovisual">Audiovisual</option>
              <option value="Otra">Otra</option>
            </select>

            <label>Descripción:</label>
            <textarea
              value={datos.descripcion}
              onChange={(e) =>
                actualizarDatos("descripcion", e.target.value)
              }
              placeholder="Describe tu obra"
            />

            <button onClick={atras}>Atrás</button>

            <button
              disabled={
                datos.titulo.trim().length < 5 ||
                !datos.categoria
              }
              onClick={siguiente}
            >
              Siguiente
            </button>
          </section>
        )}

        {datos.paso === 3 && (
          <section>
            <h3>3. Vista previa</h3>
            <p><strong>Archivo:</strong> {datos.archivo?.name}</p>
            <p><strong>Título:</strong> {datos.titulo}</p>
            <p><strong>Categoría:</strong> {datos.categoria}</p>
            <p><strong>Descripción:</strong> {datos.descripcion}</p>

            <button onClick={atras}>Atrás</button>
            <button onClick={siguiente}>Confirmar datos</button>
          </section>
        )}

        {datos.paso === 4 && (
  <section>
    <h3>4. Confirmación</h3>

    {!datos.folio && (
      <>
        <p>Los datos están listos para registrar tu obra.</p>

        <button onClick={atras}>Atrás</button>

        <button onClick={registrarObra}>
          Registrar obra
        </button>
      </>
    )}

    {datos.folio && (
      <>
        <h3>¡Obra registrada correctamente!</h3>
        <p>Tu folio es:</p>
        <h2>{datos.folio}</h2>
      </>
    )}

    {datos.error && <p role="alert">{datos.error}</p>}
  </section>
)}
      </div>
    </Layout>
  );
}

export default RegistrarObra;