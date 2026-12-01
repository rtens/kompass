import Task from './task.js'

export default class Action extends Task {

  constructor(props) {
    super(props)
    this.$type = 'action'
  }
}