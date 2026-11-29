import Handler from '../handler.js'

export default class extends Handler {

  async handle(content) {
    const node = this.service.store.get('nodes', content.id)
    node.name = content.name
    this.service.store.put('nodes', content.id, node)
  }
}
