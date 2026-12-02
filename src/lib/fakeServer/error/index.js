export class FakeError extends Error {
  /**
   * @param {number} status 
   * @param {string} statusText 
   * @param {string} data 
   */
  constructor(status, statusText, data) {
    super(data)
    this.data = data
    this.status = status
    this.statusText = statusText
    this.name = 'FakeError'
  }
}