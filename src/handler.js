export default class Handler {

  constructor(service) {
    this.service = service
    this.store = this.service.store
  }

  async handle(_content) {
    throw new Error('Not implemented')
  }
}