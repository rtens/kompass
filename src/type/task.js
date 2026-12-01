import Node from './node.js'

export default class Task extends Node {

  constructor(props) {
    super(props)
    this.start = checked_date(props.start)
    this.due = checked_date(props.due)
  }
}

function checked_date(date) {
  if (!date) return undefined
  return new Date(date).toISOString().slice(0, 10)
}