export default class WalletConnect {
  constructor() {
    this.connected = false;
    this.accounts = [];
  }

  createSession() {
    return Promise.resolve();
  }

  on() {}

  killSession() {
    return Promise.resolve();
  }
}