import Handler from '../handler.js'

export default class extends Handler {

  async handle(content) {
    this.store.update_node(content.id, node => {
      if (!node.tags.includes(content.tag))
        node.tags.push(content.tag)
    })
  }
}
