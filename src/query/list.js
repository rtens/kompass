import Handler from '../handler.js'

export default class extends Handler {

  async handle(filter) {
    const nodes = await this.service.store.all('nodes')
    return Object.values(nodes)
      .filter(n => matches(n, filter))
  }
}

function matches(value, filter) {
  if (!filter)
    return true
  if ('$has' in filter)
    return value.includes(filter.$has)
  if ('$all' in filter)
    return filter.$all.every(f => value.includes(f))
  return Object.keys(filter)
    .every(k => matches(value[k], filter[k]))
}
