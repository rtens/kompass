export default class Handler {

  constructor(service) {
    this.service = service
  }

  async handle(content) {
    throw new Error('Not implemented')
  }
}