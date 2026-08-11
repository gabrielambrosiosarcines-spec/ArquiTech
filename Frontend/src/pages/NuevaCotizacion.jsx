import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Home,
  Folder,
  FileText,
  Plus,
  X,
} from "lucide-react";
import { listarTiposVivienda } from "../services/tipoViviendaService";
import { obtenerPlantilla } from "../services/plantillaService";
import { crearCotizacion } from "../services/cotizacionService";
import {
  listarHabitaciones,
  obtenerHabitacionEstructura,
  listarSectoresHabitacion,
  obtenerSectorEstructura,
} from "../services/habitacionService";
import "../styles/pages.css";

export default function NuevaCotizacion({
  usuario,
  onGuardar,
  onCancelar,
}) {
  const [paso, setPaso] = useState(1);
  const [datos, setDatos] = useState({
    proyecto: "",
    idTipoVivienda: "",
  });
  const [tiposVivienda, setTiposVivienda] = useState([]);
  const [estructura, setEstructura] = useState(null);
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const [habitacionesDisponibles, setHabitacionesDisponibles] = useState([]);
  const [mostrarAgregarHabitacion, setMostrarAgregarHabitacion] = useState(false);
  const [habitacionSeleccionada, setHabitacionSeleccionada] = useState("");

  const [mostrarAgregarSector, setMostrarAgregarSector] = useState(false);
  const [habitacionDestino, setHabitacionDestino] = useState("");
  const [sectoresDisponibles, setSectoresDisponibles] = useState([]);
  const [sectorSeleccionado, setSectorSeleccionado] = useState("");

  useEffect(() => {
    cargarTipos();
  }, []);

  const cargarTipos = async () => {
    try {
      setMensaje("");
      setTiposVivienda(await listarTiposVivienda());
    } catch (error) {
      setMensaje(error.message);
    }
  };

  const total = useMemo(() => {
    if (!estructura) return 0;

    return estructura.habitaciones.reduce(
      (suma, habitacion) => suma + costoHabitacion(habitacion),
      0
    );
  }, [estructura]);

  const continuarDatos = async () => {
    const e = {};

    if (!datos.proyecto.trim()) {
      e.proyecto = "El nombre del proyecto es obligatorio.";
    }

    if (!datos.idTipoVivienda) {
      e.idTipoVivienda = "Selecciona un tipo de vivienda.";
    }

    setErrores(e);
    if (Object.keys(e).length) return;

    try {
      setCargando(true);
      setMensaje("");

      const [plantilla, habitaciones] = await Promise.all([
        obtenerPlantilla(
          datos.idTipoVivienda,
          usuario.id_usuario
        ),
        listarHabitaciones(),
      ]);

      setEstructura(plantilla);
      setHabitacionesDisponibles(habitaciones);
      setPaso(2);
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  };

  const eliminarHabitacion = (habitacionId) => {
    setEstructura((actual) => ({
      ...actual,
      habitaciones: actual.habitaciones.filter(
        (h) => h.id_cotizacion_habitacion !== habitacionId
      ),
    }));
  };

  const eliminarSector = (habitacionId, sectorId) => {
    setEstructura((actual) => ({
      ...actual,
      habitaciones: actual.habitaciones.map((h) =>
        h.id_cotizacion_habitacion === habitacionId
          ? {
              ...h,
              sectores: h.sectores.filter(
                (s) => s.id_habitacion_sector !== sectorId
              ),
            }
          : h
      ),
    }));
  };

  const abrirAgregarHabitacion = async () => {
    try {
      setMensaje("");
      if (!habitacionesDisponibles.length) {
        setHabitacionesDisponibles(await listarHabitaciones());
      }
      setMostrarAgregarHabitacion(true);
      setMostrarAgregarSector(false);
    } catch (error) {
      setMensaje(error.message);
    }
  };

  const agregarHabitacion = async () => {
    if (!habitacionSeleccionada) {
      setMensaje("Selecciona una habitación.");
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const habitacionBase = await obtenerHabitacionEstructura(
        habitacionSeleccionada,
        usuario.id_usuario
      );

      const existentes = estructura.habitaciones.filter(
        (h) => h.id_habitacion === habitacionBase.id_habitacion
      );

      const numeroInstancia =
        Math.max(
          0,
          ...existentes.map((h) => Number(h.numero_instancia || 0))
        ) + 1;

      const nuevaHabitacion = {
        ...habitacionBase,
        numero_instancia: numeroInstancia,
        nombre_instancia:
          numeroInstancia > 1
            ? `${habitacionBase.nombre} #${numeroInstancia}`
            : habitacionBase.nombre,
        id_cotizacion_habitacion:
          `nueva-${habitacionBase.id_habitacion}-${Date.now()}`,
      };

      setEstructura((actual) => ({
        ...actual,
        habitaciones: [...actual.habitaciones, nuevaHabitacion],
      }));

      setHabitacionSeleccionada("");
      setMostrarAgregarHabitacion(false);
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  };

  const abrirAgregarSector = () => {
    setMostrarAgregarSector(true);
    setMostrarAgregarHabitacion(false);
    setHabitacionDestino("");
    setSectorSeleccionado("");
    setSectoresDisponibles([]);
  };

  const cambiarHabitacionDestino = async (clientId) => {
    setHabitacionDestino(clientId);
    setSectorSeleccionado("");

    const habitacion = estructura.habitaciones.find(
      (h) => h.id_cotizacion_habitacion === clientId
    );

    if (!habitacion) return;

    try {
      const sectores = await listarSectoresHabitacion(
        habitacion.id_habitacion
      );

      const usados = new Set(
        habitacion.sectores.map((s) => s.id_habitacion_sector)
      );

      setSectoresDisponibles(
        sectores.filter(
          (s) => !usados.has(s.id_habitacion_sector)
        )
      );
    } catch (error) {
      setMensaje(error.message);
    }
  };

  const agregarSector = async () => {
    if (!habitacionDestino || !sectorSeleccionado) {
      setMensaje("Selecciona la habitación y el sector que deseas añadir.");
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const nuevoSector = await obtenerSectorEstructura(
        sectorSeleccionado,
        usuario.id_usuario
      );

      setEstructura((actual) => ({
        ...actual,
        habitaciones: actual.habitaciones.map((h) =>
          h.id_cotizacion_habitacion === habitacionDestino
            ? {
                ...h,
                sectores: [...h.sectores, nuevoSector],
              }
            : h
        ),
      }));

      setMostrarAgregarSector(false);
      setHabitacionDestino("");
      setSectorSeleccionado("");
      setSectoresDisponibles([]);
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  };

  const guardar = async () => {
    try {
      setCargando(true);
      setMensaje("");

      const resultado = await crearCotizacion({
        id_usuario: usuario.id_usuario,
        id_tipo_vivienda: Number(datos.idTipoVivienda),
        nombre_proyecto: datos.proyecto.trim(),
        estructura,
      });

      onGuardar(resultado);
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Nueva cotización</h1>
          <p>Completa los tres pasos para generar el presupuesto.</p>
        </div>
      </header>

      <div className="steps steps--3">
        {["Datos del proyecto", "Estructura", "Resumen"].map(
          (nombre, index) => (
            <div
              key={nombre}
              className={paso >= index + 1 ? "on" : ""}
            >
              <span>
                {paso > index + 1 ? <Check size={15} /> : index + 1}
              </span>
              <b>{nombre}</b>
            </div>
          )
        )}
      </div>

      {mensaje && <div className="api-message">{mensaje}</div>}

      <section className="panel wizard">
        {paso === 1 && (
          <div className="proyecto-form">
            <div>
              <h2>Nuevo Proyecto</h2>
              <p>Ingresa los datos generales del proyecto.</p>
            </div>

            <Campo label="Nombre del proyecto" error={errores.proyecto}>
              <input
                value={datos.proyecto}
                onChange={(e) =>
                  setDatos({ ...datos, proyecto: e.target.value })
                }
                placeholder="Ej. Casa Familiar"
              />
            </Campo>

            <Campo
              label="Tipo de vivienda"
              error={errores.idTipoVivienda}
            >
              <select
                value={datos.idTipoVivienda}
                onChange={(e) =>
                  setDatos({ ...datos, idTipoVivienda: e.target.value })
                }
              >
                <option value="">Seleccionar tipo</option>
                {tiposVivienda.map((tipo) => (
                  <option
                    key={tipo.id_tipo_vivienda}
                    value={tipo.id_tipo_vivienda}
                  >
                    {tipo.nombre}
                  </option>
                ))}
              </select>
            </Campo>
          </div>
        )}

        {paso === 2 && estructura && (
          <div>
            <div className="estructura-top estructura-top--actions">
              <strong>Proyecto: {datos.proyecto}</strong>

              <div className="estructura-buttons">
                <button
                  className="btn-secondary"
                  onClick={abrirAgregarHabitacion}
                >
                  <Plus size={17} />
                  Añadir habitación
                </button>

                <button
                  className="btn-secondary"
                  onClick={abrirAgregarSector}
                >
                  <Plus size={17} />
                  Añadir sector
                </button>
              </div>
            </div>

            {mostrarAgregarHabitacion && (
              <div className="structure-picker">
                <div>
                  <b>Añadir habitación</b>
                </div>

                <select
                  value={habitacionSeleccionada}
                  onChange={(e) =>
                    setHabitacionSeleccionada(e.target.value)
                  }
                >
                  <option value="">Seleccionar habitación</option>
                  {habitacionesDisponibles.map((habitacion) => (
                    <option
                      key={habitacion.id_habitacion}
                      value={habitacion.id_habitacion}
                    >
                      {habitacion.nombre}
                    </option>
                  ))}
                </select>

                <div className="picker-actions">
                  <button
                    className="btn-secondary"
                    onClick={() => setMostrarAgregarHabitacion(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    className="btn-primary"
                    onClick={agregarHabitacion}
                    disabled={cargando}
                  >
                    Agregar
                  </button>
                </div>
              </div>
            )}

            {mostrarAgregarSector && (
              <div className="structure-picker structure-picker--sector">
                <div>
                  <b>Añadir sector</b>
                </div>

                <select
                  value={habitacionDestino}
                  onChange={(e) => cambiarHabitacionDestino(e.target.value)}
                >
                  <option value="">Seleccionar habitación</option>
                  {estructura.habitaciones.map((habitacion) => (
                    <option
                      key={habitacion.id_cotizacion_habitacion}
                      value={habitacion.id_cotizacion_habitacion}
                    >
                      {habitacion.nombre_instancia}
                    </option>
                  ))}
                </select>

                <select
                  value={sectorSeleccionado}
                  onChange={(e) => setSectorSeleccionado(e.target.value)}
                  disabled={!habitacionDestino}
                >
                  <option value="">Seleccionar sector</option>
                  {sectoresDisponibles.map((sector) => (
                    <option
                      key={sector.id_habitacion_sector}
                      value={sector.id_habitacion_sector}
                    >
                      {sector.nombre}
                    </option>
                  ))}
                </select>

                {habitacionDestino && sectoresDisponibles.length === 0 && (
                  <small className="picker-empty">
                    Esta habitación ya tiene todos sus sectores disponibles.
                  </small>
                )}

                <div className="picker-actions">
                  <button
                    className="btn-secondary"
                    onClick={() => setMostrarAgregarSector(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    className="btn-primary"
                    onClick={agregarSector}
                    disabled={cargando || !sectorSeleccionado}
                  >
                    Agregar
                  </button>
                </div>
              </div>
            )}

            <div className="tree-table">
              <div className="tree-head">
                <span>Elemento</span>
                <span>Costo (S/)</span>
                <span />
              </div>

              <div className="tree-row tree-row--project">
                <span>
                  <Home size={18} />
                  <b>{datos.proyecto}</b>
                </span>
                <strong>{monto(total)}</strong>
                <span />
              </div>

              {estructura.habitaciones.map((habitacion) => (
                <div
                  className="tree-habitacion"
                  key={habitacion.id_cotizacion_habitacion}
                >
                  <div className="tree-row tree-row--habitacion">
                    <span>
                      <Home size={17} />
                      <b>{habitacion.nombre_instancia}</b>
                    </span>

                    <strong>{monto(costoHabitacion(habitacion))}</strong>

                    <button
                      className="tree-delete"
                      onClick={() =>
                        eliminarHabitacion(
                          habitacion.id_cotizacion_habitacion
                        )
                      }
                    >
                      <X size={17} />
                    </button>
                  </div>

                  {habitacion.sectores.map((sector) => (
                    <div
                      className="tree-sector"
                      key={sector.id_habitacion_sector}
                    >
                      <div className="tree-row tree-row--sector">
                        <span>
                          <Folder size={16} />
                          <b>{sector.nombre}</b>
                        </span>

                        <span>{monto(costoSector(sector))}</span>

                        <button
                          className="tree-delete"
                          onClick={() =>
                            eliminarSector(
                              habitacion.id_cotizacion_habitacion,
                              sector.id_habitacion_sector
                            )
                          }
                        >
                          <X size={16} />
                        </button>
                      </div>

                      {sector.materiales.map((material) => (
                        <div
                          className="tree-row tree-row--material"
                          key={material.id_material}
                        >
                          <span>
                            <FileText size={15} />
                            {material.nombre}
                          </span>

                          <span>
                            {material.cantidad} × S/ {monto(material.precio_aplicado)}
                          </span>

                          <span />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="estructura-total">
              <b>TOTAL PROYECTO</b>
              <strong>S/. {monto(total)}</strong>
            </div>
          </div>
        )}

        {paso === 3 && estructura && (
          <div className="summary">
            <h2>Resumen de Cotización</h2>

            <div className="summary-table">
              <div className="summary-row summary-row--head">
                <span>Descripción</span>
                <span>Costo (S/)</span>
              </div>

              {estructura.habitaciones.map((habitacion) => (
                <div
                  className="summary-row"
                  key={habitacion.id_cotizacion_habitacion}
                >
                  <b>{habitacion.nombre_instancia}</b>
                  <strong>{monto(costoHabitacion(habitacion))}</strong>
                </div>
              ))}

              <div className="summary-row summary-row--total">
                <b>TOTAL</b>
                <strong>S/. {monto(total)}</strong>
              </div>
            </div>
          </div>
        )}

        <footer className="wizard-actions">
          <button
            className="btn-secondary"
            onClick={() =>
              paso === 1 ? onCancelar() : setPaso(paso - 1)
            }
          >
            <ArrowLeft size={17} />
            {paso === 1 ? "Cancelar" : "Atrás"}
          </button>

          {paso === 1 && (
            <button
              className="btn-primary"
              onClick={continuarDatos}
              disabled={cargando}
            >
              Continuar
              <ArrowRight size={17} />
            </button>
          )}

          {paso === 2 && (
            <button
              className="btn-primary"
              onClick={() => setPaso(3)}
            >
              Continuar
              <ArrowRight size={17} />
            </button>
          )}

          {paso === 3 && (
            <button
              className="btn-primary"
              onClick={guardar}
              disabled={cargando}
            >
              Guardar Proyecto
            </button>
          )}
        </footer>
      </section>
    </div>
  );
}

function Campo({ label, error, children }) {
  return (
    <label className={`field ${error ? "field--error" : ""}`}>
      <span>{label}</span>
      {children}
      {error && <small>{error}</small>}
    </label>
  );
}

function costoSector(sector) {
  return sector.materiales.reduce(
    (total, material) =>
      total +
      Number(material.cantidad) *
        Number(material.precio_aplicado),
    0
  );
}

function costoHabitacion(habitacion) {
  return habitacion.sectores.reduce(
    (total, sector) => total + costoSector(sector),
    0
  );
}

function monto(valor) {
  return Number(valor || 0).toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
