import { useEffect, useState } from "react";
import { FileText, RefreshCw } from "lucide-react";
import {
  listarCotizaciones,
  actualizarCotizaciones,
} from "../services/cotizacionService";
import "../styles/pages.css";

export default function Historial({ usuario }) {
  const [cotizaciones, setCotizaciones] = useState([]);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    cargar();
  }, []);

  const cargar = async () => {
    try {
      setMensaje("");
      setCotizaciones(
        await listarCotizaciones(usuario.id_usuario)
      );
    } catch (error) {
      setMensaje(error.message);
    }
  };

  const actualizar = async () => {
    try {
      setMensaje("");
      await actualizarCotizaciones(
        usuario.id_usuario
      );
      await cargar();
    } catch (error) {
      setMensaje(error.message);
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Historial de Cotizaciones</h1>
          <p>
            Consulta y gestiona las cotizaciones generadas.
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={actualizar}
        >
          <RefreshCw size={18} />
          Actualizar
        </button>
      </header>

      {mensaje && (
        <div className="api-message">
          {mensaje}
        </div>
      )}

      <section className="panel table-wrap">
        <table>
          <thead>
            <tr>
              <th>Proyecto</th>
              <th>Tipo</th>
              <th>Total</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>
            {cotizaciones.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="empty-table"
                >
                  Aún no hay cotizaciones registradas.
                </td>
              </tr>
            ) : (
              cotizaciones.map((cotizacion) => (
                <tr key={cotizacion.id_cotizacion}>
                  <td>
                    <div className="name-cell">
                      <span className="icon-box">
                        <FileText size={19} />
                      </span>
                      <b>
                        {cotizacion.nombre_proyecto}
                      </b>
                    </div>
                  </td>

                  <td>{cotizacion.tipo_vivienda}</td>

                  <td>
                    S/{" "}
                    {Number(
                      cotizacion.costo_total
                    ).toLocaleString("es-PE", {
                      minimumFractionDigits: 2,
                    })}
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        cotizacion.estado ===
                        "Actualizado"
                          ? "badge--actualizado"
                          : "badge--desactualizado"
                      }`}
                    >
                      {cotizacion.estado}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
