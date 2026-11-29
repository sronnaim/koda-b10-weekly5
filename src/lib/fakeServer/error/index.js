export class FakeError extends Error {
  /**
   * @param {number} status 
   * @param {string} message 
   */
  constructor(status, message) {
    super(message)
    this.status = status
    this.name = 'FakeError'
  }
}