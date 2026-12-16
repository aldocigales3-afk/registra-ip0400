import { BrowserRouter, Routes, Route } from "react-router-dom";
import Registro from "./pages/Registro";
import Dashboard from "./pages/Dashboard";
import RegistrarObra from "./pages/RegistrarObra";
import DetalleObra from "./pages/DetalleObra";
import RutaProtegida from "./RutaProtegida";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Registro />} />

        <Route
          path="/dashboard"
          element={
            <RutaProtegida>
              <Dashboard />
            </RutaProtegida>
          }
        />

        <Route
          path="/registrar-obra"
          element={
            <RutaProtegida>
              <RegistrarObra />
            </RutaProtegida>
          }
        />
       <Route path="/obra/:folio" element={
  <RutaProtegida><DetalleObra /></RutaProtegida>
} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;