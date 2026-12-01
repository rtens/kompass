import Handler from '../handler.js'
import Action from '#src/type/action.js'

export default class extends Handler {

  async handle(content) {
    const action = this.store.add_node(new Action(content))
    return { id: action.id }
  }
}
