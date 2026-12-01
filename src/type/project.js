import Task from './task.js'

export default class Project extends Task {

  constructor(props) {
    super(props)
    this.$type = 'project'
  }
}