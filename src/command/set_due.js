import Handler from '../handler.js'

export default class extends Handler {

  async handle(content) {
    this.store.update_node(content.id, node =>
      node.due = new Date(content.due).toISOString().slice(0, 10))
  }
}
