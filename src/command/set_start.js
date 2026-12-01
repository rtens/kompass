import Handler from '../handler.js'

export default class extends Handler {

  async handle(content) {
    this.store.update_node(content.id, node =>
      node.start = new Date(content.start).toISOString().slice(0, 10))
  }
}
