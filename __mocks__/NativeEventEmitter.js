export default class NativeEventEmitter {
  constructor() {
    this.listeners = new Map();
  }

  addListener(eventType, listener) {
    const listeners = this.listeners.get(eventType) || [];
    listeners.push(listener);
    this.listeners.set(eventType, listeners);
    return {
      remove: () => this.removeListener(eventType, listener)
    };
  }

  removeListener(eventType, listener) {
    const listeners = this.listeners.get(eventType) || [];
    const index = listeners.indexOf(listener);
    if (index !== -1) {
      listeners.splice(index, 1);
    }
  }

  emit(eventType, ...args) {
    const listeners = this.listeners.get(eventType) || [];
    listeners.forEach(listener => listener(...args));
  }
}