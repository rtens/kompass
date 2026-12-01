import Handler from '../handler.js'

export default class extends Handler {

  async handle(content) {
    this.store.update_node(content.id, node =>
      node.tags = node.tags.filter(t => t != content.tag))
  }
}
