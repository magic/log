import paint from './paint.js'
export type CodeKey = keyof typeof paint.codes
/**
 * @typedef {keyof typeof paint.codes} CodeKey
 */
/**
 * @param {...any} args
 * @returns {string}
 */
export declare const colorize: (...args: any[]) => string
export default colorize
