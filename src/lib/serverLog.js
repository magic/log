import http2 from 'node:http2'

import { getClientIp } from './getClientIp.js'
import { getCurrentDate } from './getCurrentDate.js'
import { getRequestDuration } from './getRequestDuration.js'

const { HTTP2_HEADER_PATH } = http2.constants

/**
 * @typedef {import('http').IncomingMessage} IncomingMessage
 * @typedef {import('http').ServerResponse} ServerResponse
 */

/**
 * @typedef {Object} RequestLogOptions
 * @property {[number, number]} time - High-resolution time
 * @property {string} [type='request'] - Type of request
 * @property {boolean} [getFullIp=false] - Whether to get full IP address
 */

/**
 * @typedef {Object} RequestLogData
 * @property {number | string | undefined} statusCode
 * @property {string | undefined} url
 * @property {string} ip
 * @property {[number, number]} time
 * @property {string} type
 */

/**
 * @typedef {Object} ServerLogMethods
 * @property {(reqOrStream: any, resOrHeaders: any, options: RequestLogOptions & { code?: number }) => void} request
 * @property {(stream: any, headers: any, options: RequestLogOptions & { code?: number }) => void} requestHttp2
 * @property {(...msgs: string[]) => void} info
 * @property {(...msgs: string[]) => void} error
 * @property {(...msgs: string[]) => void} warn
 */

/**
 * Assembles and emits the request log line
 * @param {RequestLogData} data
 * @returns {void}
 */
const logRequestData = ({ statusCode, url, ip, time, type }) => {
  const duration = getRequestDuration(time)

  const timeData = getCurrentDate()

  const response = [
    '{',
    ' "code": "',
    statusCode,
    '", ',
    '"date": "',
    timeData.date,
    '", ',
    '"time": "',
    timeData.time,
    '", ',
    '"duration": "',
    duration,
    '", ',
    '"type": "',
    type,
    '", ',
    '"path": "',
    url,
    '", ',
    '"ip": "',
    ip,
    '"}',
  ].join('')

  console.log(response)
}

/**
 * Logs HTTP request information for both protocol shapes:
 * - http1: request(req, res, options)
 * - http2: request(stream, headers, { ...options, code })
 *
 * @param {IncomingMessage | import('node:http2').ServerHttp2Stream} reqOrStream
 * @param {ServerResponse | import('node:http2').IncomingHttpHeaders} resOrHeaders
 * @param {RequestLogOptions & { code?: number }} options - Logging options
 * @returns {void}
 */
const request = (
  reqOrStream,
  resOrHeaders,
  { time, type = 'request', getFullIp = false, code },
) => {
  const resLike = /** @type {{ statusCode?: number, writeHead?: unknown }} */ (resOrHeaders)

  const isResponse =
    !!resLike && (resLike.statusCode !== undefined || typeof resLike.writeHead === 'function')

  if (isResponse) {
    return logRequestData({
      statusCode: resLike.statusCode,
      url: /** @type {IncomingMessage} */ (reqOrStream)?.url,
      ip: getClientIp(/** @type {import('./getClientIp.js').IpSource} */ (reqOrStream), getFullIp),
      time,
      type,
    })
  }

  return requestHttp2(
    /** @type {import('node:http2').ServerHttp2Stream} */ (reqOrStream),
    /** @type {import('node:http2').IncomingHttpHeaders} */ (resOrHeaders),
    { time, type, code },
  )
}

/**
 * Logs HTTP request information for a native http2 stream
 * @param {import('node:http2').ServerHttp2Stream} stream - HTTP/2 stream object
 * @param {import('node:http2').IncomingHttpHeaders} headers - Request headers
 * @param {RequestLogOptions & { code?: number }} options - Logging options
 * @returns {void}
 */
const requestHttp2 = (stream, headers, { time, type = 'request', code = 200 }) => {
  logRequestData({
    statusCode: code,
    url: typeof headers?.[HTTP2_HEADER_PATH] === 'string' ? headers[HTTP2_HEADER_PATH] : undefined,
    ip: getClientIp(stream, headers),
    time,
    type,
  })
}

/**
 * Logs info messages as a json log line
 * @param {...string} msgs - Info messages to log
 * @returns {void}
 */
const info = (...msgs) => {
  const { time, date } = getCurrentDate()

  const response = [
    '{',
    '"type": "info", ',
    '"date": "',
    date,
    '", ',
    '"time": "',
    time,
    '", ',
    '"msg": "',
    msgs.join(' '),
    '" ',
    '}',
  ].join('')

  console.log(response)
}

/**
 * Logs error messages as a json log line
 * @param {...string} msgs - Error messages to log
 * @returns {void}
 */
const error = (...msgs) => {
  const { time, date } = getCurrentDate()

  const response = [
    '{',
    '"type": "error", ',
    '"date": "',
    date,
    '", ',
    '"time": "',
    time,
    '", ',
    '"msg": "',
    msgs.join(' '),
    '" ',
    '}',
  ].join('')

  console.log(response)
}

/**
 * Logs warning messages as a json log line
 * @param {...string} msgs - Warning messages to log
 * @returns {void}
 */
const warn = (...msgs) => {
  const { time, date } = getCurrentDate()

  const response = [
    '{',
    '"type": "warn", ',
    '"date": "',
    date,
    '", ',
    '"time": "',
    time,
    '", ',
    '"msg": "',
    msgs.join(' '),
    '" ',
    '}',
  ].join('')

  console.log(response)
}

/**
 * Server logging utilities.
 *
 * Emits single-line json log lines, e.g.:
 * `{ "code": "200", "date": "...", "time": "...", "duration": "...", "type": "request", "path": "/", "ip": "..."}`
 *
 * @type {ServerLogMethods}
 */
export const server = {
  request,
  requestHttp2,
  info,
  error,
  warn,
}
