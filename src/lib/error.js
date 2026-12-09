export class AppError extends Error {
  /**
   * 
   * @param {number} status 
   * @param {string} statusText 
   * @param {string} data 
   */
  constructor(status, statusText, data) {
    super(statusText),
      this.status = status,
      this.statusText = statusText,
      this.data = data
  }
}