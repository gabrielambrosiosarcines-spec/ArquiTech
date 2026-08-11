import { useEffect, useState } from "react";
import {
  Check,
  Pencil,
  X,
  Package,
} from "lucide-react";
import {
  listarMateriales,
  actualizarPrecioMaterial,
} from "../services/materialService";
import "../styles/pages.css";

export default function CatalogoMateriales({ usuario }) {
  const [materiales, setMateriales] = useState([]);
  const [editando, setEditando] = useState(null);
  const [precio, setPrecio] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    cargar();
  }, []);

  const cargar = async () => {
    try {
      setMensaje("");
      setMateriales(
        await listarMateriales(usuario.id_usuario)
      );
    } catch (error) {
      setMensaje(error.message);
    }
  };

  const guardarPrecio = async (material) => {
    try {
      await actualizarPrecioMaterial(
        material.id_material,
        usuario.id_usuario,
        precio
      );

      setEditando(null);
      setPrecio("");
      await cargar();
    } catch (error) {
      setMensaje(error.message);
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Catálogo de Materiales</h1>
          <p>
            Consulta los materiales y personaliza el precio
            que utilizarás en tus cotizaciones.
          </p>
        </div>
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
              <th>Material</th>
              <th>Categoría</th>
              <th>Unidad</th>
              <th>Precio (S/)</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {materiales.map((material) => (
              <tr key={material.id_material}>
                <td>
                  <div className="name-cell">
                    <span className="icon-box">
                      <Package size={20} />
                    </span>
                    <b>{material.nombre}</b>
                  </div>
                </td>

                <td>{material.categoria}</td>
                <td>{material.unidad}</td>

                <td>
                  {editando === material.id_material ? (
                    <input
                      className="price-input"
                      type="number"
                      step=".01"
                      min="0"
                      value={precio}
                      onChange={(e) =>
                        setPrecio(e.target.value)
                      }
                    />
                  ) : (
                    <>
                      {Number(
                        material.precio_aplicado
                      ).toFixed(2)}
                      {material.es_personalizado ? (
                        <small className="price-note">
                          Personalizado
                        </small>
                      ) : null}
                    </>
                  )}
                </td>

                <td>
                  {editando === material.id_material ? (
                    <div className="inline-actions">
                      <button
                        className="accept"
                        onClick={() =>
                          guardarPrecio(material)
                        }
                      >
                        <Check size={18} />
                      </button>

                      <button
                        className="cancel-edit"
                        onClick={() => {
                          setEditando(null);
                          setPrecio("");
                        }}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ) : (
                    <button
                      className="edit"
                      onClick={() => {
                        setEditando(material.id_material);
                        setPrecio(
                          material.precio_aplicado
                        );
                      }}
                    >
                      <Pencil size={18} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
