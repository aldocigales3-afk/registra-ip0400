import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()

  const usuario = JSON.parse(
    localStorage.getItem('registraIpUsuario')
  )

  const cerrarSesion = () => {
    localStorage.removeItem('registraIpUsuario')
    navigate('/', { replace: true })
  }

  return (
    <main className="registro-container">
      <div className="registro-card">

        <h1>¡Bienvenido, {usuario.nombre}!</h1>

        <p>
          Tu registro se realizó correctamente.
        </p>

        <p>
          <strong>Correo:</strong> {usuario.correo}
        </p>

        <p>
          <strong>Tipo de creador:</strong> {usuario.tipo}
        </p>

        <button onClick={cerrarSesion}>
          Cerrar sesión
        </button>

      </div>
    </main>
  )
}

export default Dashboard