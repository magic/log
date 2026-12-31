/**
 * @typedef {Object} FormattedDate
 * @property {string} date - Formatted date string (YYYY/MM/DD)
 * @property {string} time - Formatted time string (HH:MM:SS:mmm)
 */
export type FormattedDate = {
  /**
   * - Formatted date string (YYYY/MM/DD)
   */
  date: string
  /**
   * - Formatted time string (HH:MM:SS:mmm)
   */
  time: string
}
/**
 * Gets current date and time formatted for logging
 * Date format: YYYY/MM/DD
 * Time format: HH:MM:SS:mmm (hours:minutes:seconds:milliseconds)
 * All values are zero-padded
 * @param {Date} [date=new Date()]
 * @returns {FormattedDate} Object containing formatted date and time strings
 */
export declare const getCurrentDate: (date?: Date) => FormattedDate
