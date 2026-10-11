import crypto from 'crypto'
import Handler from '../handler.js'

export default class extends Handler {

  async handle({ name }) {
    const id = crypto.randomBytes(6).toString('hex')
    await this.store.add('goals', id, { id, name })
    return { id }
  }
}
