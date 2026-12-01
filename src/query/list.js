import Handler from '../handler.js'

export default class extends Handler {

  async handle(filter) {
    const nodes = await this.service.store.all('nodes')
    return Object.values(nodes)
      .filter(n => matches(n, filter || {}))
  }
}

function matches(value, filter) {
  if (JSON.stringify(filter) == '{}')
    return true
  if (filter == null)
    return value == null
  if (typeof filter == 'string')
    return value == filter
  if ('$less' in filter)
    return value < filter.$less
  if ('$greater' in filter)
    return value > filter.$greater
  if ('$has' in filter)
    return value.includes(filter.$has)
  if ('$and' in filter)
    return filter.$and.every(f => matches(value, f))
  if ('$or' in filter)
    return filter.$or.some(f => matches(value, f))
  if ('$not' in filter)
    return !matches(value, filter.$not)
  return Object.keys(filter)
    .every(k => matches(value[k], filter[k]))
}
