import Handler from '../handler.js'
import Project from '#src/type/project.js'

export default class extends Handler {

  async handle(content) {
    const project = await this.store.add_node(new Project(content))
    return { id: project.id }
  }
}
