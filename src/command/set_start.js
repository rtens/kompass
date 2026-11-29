import Handler from '../handler.js'

export default class extends Handler {

  async handle(content) {
    const node = this.service.store.get('nodes', content.id)
    node.start = new Date(content.start).toISOString().slice(0, 10)
    this.service.store.put('nodes', content.id, node)
  }
}
