import { useState } from "react";
import Auth from "./components/Auth";
import Sidebar from "./components/Sidebar";
import Inicio from "./pages/Inicio";
import NuevaCotizacion from "./pages/NuevaCotizacion";
import CatalogoMateriales from "./pages/CatalogoMateriales";
import Historial from "./pages/Historial";
import "./styles/app.css";

function leerSesion() {
  try {
    const valor = localStorage.getItem(
      "arquitech_sesion"
    );
    return valor ? JSON.parse(valor) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [sesion, setSesion] = useState(leerSesion);
  const [seccion, setSeccion] = useState("inicio");

  const cerrarSesion = () => {
    localStorage.removeItem("arquitech_sesion");
    setSesion(null);
    setSeccion("inicio");
  };

  if (!sesion) {
    return <Auth onAutenticar={setSesion} />;
  }

  let contenido;

  if (seccion === "inicio") {
    contenido = (
      <Inicio
        onNueva={() => setSeccion("nueva")}
        onHistorial={() =>
          setSeccion("historial")
        }
      />
    );
  } else if (seccion === "nueva") {
    contenido = (
      <NuevaCotizacion
        usuario={sesion}
        onCancelar={() => setSeccion("inicio")}
        onGuardar={() => setSeccion("historial")}
      />
    );
  } else if (seccion === "catalogo") {
    contenido = (
      <CatalogoMateriales usuario={sesion} />
    );
  } else {
    contenido = <Historial usuario={sesion} />;
  }

  return (
    <div className="app">
      <Sidebar
        seccion={
          seccion === "nueva"
            ? "inicio"
            : seccion
        }
        onCambiar={setSeccion}
        onCerrarSesion={cerrarSesion}
        usuario={sesion.usuario}
      />

      <main className="app__contenido">
        {contenido}
      </main>
    </div>
  );
}
