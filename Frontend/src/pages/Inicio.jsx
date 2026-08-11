import { PlusSquare, History } from "lucide-react";
import logo from "../assets/logo-arquitech.svg";
import "../styles/pages.css";

export default function Inicio({ onNueva, onHistorial }) {
  return (
    <div className="page inicio-page">
      <section className="inicio-card">
        <img src={logo} alt="ArquiTech" className="inicio-logo" />
        <h1>Cotización Arquitectónica</h1>
        <p>
          Gestiona la estructura de tus proyectos y obtén
          presupuestos precisos al instante.
        </p>

        <button className="btn-primary inicio-btn" onClick={onNueva}>
          <PlusSquare size={20} />
          Nueva Cotización
        </button>

        <button
          className="btn-secondary inicio-btn"
          onClick={onHistorial}
        >
          <History size={20} />
          Historial de Cotizaciones
        </button>

        <div className="arquitectura-ilustracion">
          <div className="casa-linea">
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>
    </div>
  );
}
