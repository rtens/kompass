import { DatabaseSync } from 'node:sqlite'

export default class Store {

  static in_memory() {
    return new Store(':memory:')
  }

  constructor(path) {
    this.db = new DatabaseSync(path)
  }

  init(bucket) {
    this.db.exec(
      `CREATE TABLE IF NOT EXISTS ${bucket} (
        key TEXT PRIMARY KEY,
        value TEXT
      ) STRICT`)
  }

  add(bucket, key, value) {
    this.db.prepare(
      `INSERT INTO ${bucket}
       (key, value)
       VALUES (?, ?)`
    ).run(key, JSON.stringify(value))
  }

  add_node(node) {
    this.add('nodes', node.id, node)
    return node
  }

  put(bucket, key, value) {
    this.db.prepare(
      `UPDATE ${bucket}
       SET value = ?
       WHERE key = ?`
    ).run(JSON.stringify(value), key)
  }

  put_node(node) {
    this.put('nodes', node.id, node)
  }

  get(bucket, key) {
    const { value } = this.db.prepare(
      `SELECT * FROM ${bucket} WHERE key = ?`
    ).get(key)
    return JSON.parse(value)
  }

  get_node(id) {
    return this.get('nodes', id)
  }

  all(bucket) {
    const map = {}
    const all = this.db.prepare(
      `SELECT * FROM ${bucket}`
    ).all()
    for (const { key, value } of all) {
      map[key] = JSON.parse(value)
    }
    return map
  }

  values(bucket) {
    return Object.values(this.all(bucket))
  }

  update_node(id, update) {
    const node = this.get_node(id)
    update(node)
    this.put_node(node)
  }
}
