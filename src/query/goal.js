import Handler from '../handler.js'

export default class extends Handler {

  async handle({id}) {
    return this.store.get('goals', id)
  }
}
