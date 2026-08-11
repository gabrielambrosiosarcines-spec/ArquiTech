import { apiFetch } from "./api";

export const registrar = (datos) =>
  apiFetch("/auth/registro", {
    method: "POST",
    body: JSON.stringify(datos),
  });

export const iniciarSesion = (datos) =>
  apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify(datos),
  });
