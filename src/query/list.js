import Handler from '../handler.js'

export default class extends Handler {

  async handle() {
    return Object.values(await this.service.store.all('nodes'))
  }
}
