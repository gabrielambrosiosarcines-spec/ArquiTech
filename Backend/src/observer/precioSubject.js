import Subject from "./Subject.js";
import CotizacionEstadoObserver from "./CotizacionEstadoObserver.js";

const precioSubject = new Subject();

precioSubject.suscribir(
  new CotizacionEstadoObserver()
);

export default precioSubject;
