/**
 * Calculates request duration from high-resolution start time
 * Returns formatted duration with appropriate unit (ns, ms, or s)
 * @param {[number, number]} time - High-resolution time from process.hrtime()
 * @returns {string} Formatted duration string (e.g., "123.4ms", "1.5s")
 */
export declare const getRequestDuration: (time: [number, number]) => string
