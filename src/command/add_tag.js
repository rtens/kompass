import Handler from '../handler.js'

export default class extends Handler {

  async handle(content) {
    const node = this.service.store.get('nodes', content.id)
    if (node.tags.includes(content.tag)) return
    node.tags.push(content.tag)
    this.service.store.put('nodes', content.id, node)
  }
}
