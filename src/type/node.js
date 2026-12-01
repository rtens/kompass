import crypto from 'crypto'

export default class Node {

  constructor(props) {
    this.$type = 'node'
    this.id = crypto.randomBytes(8).toString('hex')
    this.name = props.name
    this.tags = props.tags || []
  }
}