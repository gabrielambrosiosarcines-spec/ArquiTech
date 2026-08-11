import { useState } from "react";
import { Eye, EyeOff, LogIn, UserPlus } from "lucide-react";
import logo from "../assets/logo-arquitech.svg";
import { iniciarSesion, registrar } from "../services/authService";
import "../styles/auth.css";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Auth({ onAutenticar }) {
  const [modo, setModo] = useState("login");
  const [mostrar, setMostrar] = useState(false);
  const [form, setForm] = useState({
    usuario: "",
    correo: "",
    contrasena: "",
    confirmar: "",
  });
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);

  const cambiar = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrores({ ...errores, [e.target.name]: "", general: "" });
  };

  const validar = () => {
    const e = {};
    if (modo === "registro" && !form.usuario.trim()) {
      e.usuario = "El usuario es obligatorio.";
    }
    if (!form.correo.trim()) e.correo = "El correo es obligatorio.";
    else if (!emailRegex.test(form.correo)) e.correo = "Ingresa un correo válido.";

    if (!form.contrasena) e.contrasena = "La contraseña es obligatoria.";
    else if (modo === "registro" && form.contrasena.length < 6) {
      e.contrasena = "Mínimo 6 caracteres.";
    }

    if (modo === "registro" && !form.confirmar) {
      e.confirmar = "Confirma tu contraseña.";
    } else if (
      modo === "registro" &&
      form.confirmar !== form.contrasena
    ) {
      e.confirmar = "Las contraseñas no coinciden.";
    }

    return e;
  };

  const enviar = async (event) => {
    event.preventDefault();
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) return;

    try {
      setCargando(true);

      const respuesta =
        modo === "registro"
          ? await registrar({
              usuario: form.usuario.trim(),
              correo: form.correo.trim(),
              contrasena: form.contrasena,
            })
          : await iniciarSesion({
              correo: form.correo.trim(),
              contrasena: form.contrasena,
            });

      localStorage.setItem(
        "arquitech_sesion",
        JSON.stringify(respuesta.usuario)
      );

      onAutenticar(respuesta.usuario);
    } catch (error) {
      setErrores({ general: error.message });
    } finally {
      setCargando(false);
    }
  };

  const cambiarModo = () => {
    setModo(modo === "login" ? "registro" : "login");
    setErrores({});
    setForm({
      usuario: "",
      correo: "",
      contrasena: "",
      confirmar: "",
    });
  };

  return (
    <div className="auth">
      <section className="auth__card">
        <img src={logo} alt="ArquiTech" className="auth__logo" />
        <span className="auth__sobre">
          {modo === "login" ? "INICIAR SESIÓN" : "REGISTRO"}
        </span>

        <h1>
          {modo === "login"
            ? "Bienvenido de nuevo"
            : "Crea tu cuenta"}
        </h1>

        <p>
          {modo === "login"
            ? "Accede al sistema de cotizaciones arquitectónicas."
            : "Regístrate y entra directamente al sistema."}
        </p>

        {errores.general && (
          <div className="error-general">
            {errores.general}
          </div>
        )}

        <form onSubmit={enviar} noValidate>
          {modo === "registro" && (
            <Campo label="Usuario" error={errores.usuario}>
              <input
                name="usuario"
                value={form.usuario}
                onChange={cambiar}
                placeholder="Ej. Joaquin"
              />
            </Campo>
          )}

          <Campo
            label="Correo electrónico"
            error={errores.correo}
          >
            <input
              type="email"
              name="correo"
              value={form.correo}
              onChange={cambiar}
              placeholder="usuario@correo.com"
            />
          </Campo>

          <Campo
            label="Contraseña"
            error={errores.contrasena}
          >
            <div className="password-wrap">
              <input
                type={mostrar ? "text" : "password"}
                name="contrasena"
                value={form.contrasena}
                onChange={cambiar}
                placeholder="••••••••"
              />

              <button
                type="button"
                onClick={() => setMostrar(!mostrar)}
              >
                {mostrar ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </Campo>

          {modo === "registro" && (
            <Campo
              label="Confirmar contraseña"
              error={errores.confirmar}
            >
              <input
                type="password"
                name="confirmar"
                value={form.confirmar}
                onChange={cambiar}
                placeholder="Repite tu contraseña"
              />
            </Campo>
          )}

          <button
            className="btn-primary auth__submit"
            type="submit"
            disabled={cargando}
          >
            {modo === "login" ? (
              <LogIn size={18} />
            ) : (
              <UserPlus size={18} />
            )}

            {cargando
              ? "Procesando..."
              : modo === "login"
              ? "Iniciar sesión"
              : "Registrarse"}
          </button>
        </form>

        <p className="auth__switch">
          {modo === "login"
            ? "¿No tienes cuenta?"
            : "¿Ya tienes cuenta?"}

          <button type="button" onClick={cambiarModo}>
            {modo === "login"
              ? "Regístrate"
              : "Inicia sesión"}
          </button>
        </p>
      </section>
    </div>
  );
}

function Campo({ label, error, children }) {
  return (
    <label
      className={`field ${
        error ? "field--error" : ""
      }`}
    >
      <span>{label}</span>
      {children}
      {error && <small>{error}</small>}
    </label>
  );
}
