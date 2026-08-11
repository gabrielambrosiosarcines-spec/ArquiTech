export default class Subject {
  constructor() {
    this.observers = [];
  }

  suscribir(observer) {
    this.observers.push(observer);
  }

  async notificar(evento) {
    for (const observer of this.observers) {
      await observer.actualizar(evento);
    }
  }
}
