export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export async function apiFetch(ruta, opciones = {}) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    headers: {
      "Content-Type": "application/json",
      ...(opciones.headers || {}),
    },
    ...opciones,
  });

  const data = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    throw new Error(data.mensaje || "Ocurrió un error en la solicitud.");
  }

  return data;
}
