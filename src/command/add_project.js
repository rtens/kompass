import crypto from 'crypto'
import Handler from '../handler.js'

export default class extends Handler {

  async handle(content) {
    const node = {
      id: crypto.randomBytes(8).toString('hex'),
      $type: 'project',
      name: content.name,
      tags: content.tags || [],
      start: checked_date(content.start),
      due: checked_date(content.due)
    }
    await this.service.store.add('nodes', node.id, node)
    return { id: node.id }
  }
}

function checked_date(date) {
  if (!date) return undefined
  return new Date(date).toISOString().slice(0, 10)
}
