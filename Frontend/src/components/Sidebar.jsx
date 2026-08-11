import { Home, Boxes, History, LogOut } from "lucide-react";
import logo from "../assets/logo-arquitech.svg";
import "../styles/sidebar.css";

const items = [
  ["inicio", "Inicio", Home],
  ["catalogo", "Catálogo de Materiales", Boxes],
  ["historial", "Historial", History],
];

export default function Sidebar({
  seccion,
  onCambiar,
  onCerrarSesion,
  usuario,
}) {
  return (
    <aside className="sidebar">
      <div>
        <img src={logo} alt="ArquiTech" className="sidebar__logo" />
        <nav>
          {items.map(([id, texto, Icono]) => (
            <button
              key={id}
              className={seccion === id ? "active" : ""}
              onClick={() => onCambiar(id)}
            >
              <Icono size={19} />
              <span>{texto}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar__bottom">
        <span className="sidebar__user">{usuario}</span>
        <button className="logout" onClick={onCerrarSesion}>
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
