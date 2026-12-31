import { is } from '@magic/types'

import { cleanIpAddress } from './cleanIpAddress.js'

/**
 * @typedef {import('net').Socket} Socket
 * @typedef {import('node:http2').IncomingHttpHeaders} Http2Headers
 *
 * @typedef {Object} IpSession
 * @property {Partial<Socket>} [socket]
 *
 * @typedef {Object} IpRequestInfo
 * @property {string} [remoteAddress]
 *
 * @typedef {Object} IpIdentity
 * @property {string} [sourceIp]
 *
 * @typedef {Object} IpRequestContext
 * @property {IpIdentity} [identity]
 *
 * @typedef {Object} IpSource
 * @property {Record<string, string | string[] | undefined>} [headers]
 * @property {Partial<Socket>} [socket]
 * @property {IpSession} [session]
 * @property {IpRequestInfo} [info]
 * @property {IpRequestContext} [requestContext]
 */

const headerKeys = [
  'x-forwarded-for',
  'x-forwarded',
  'forwarded-for',
  'forwarded',
  // Heroku, AWS EC2, nginx (if configured), and others
  'x-client-ip',
  // used by some proxies, like nginx
  'x-real-ip',
  // Cloudflare
  'cf-connecting-ip',
  // Fastly and Firebase
  'fastly-client-ip',
  // Akamai, Cloudflare
  'true-client-ip',
  // Rackspace
  'x-cluster-client-ip',
]

/**
 * Scans headers, socket and (serverless-style) request info for the client ip.
 * @param {IpSource} source
 * @param {Record<string, string | string[] | undefined>} headers
 * @param {boolean} full
 * @returns {string}
 */
const ipFromSources = (source, headers, full) => {
  const headerKey = headerKeys.find(
    key => typeof headers[key] === 'string' && is.ip(/** @type {string} */ (headers[key])),
  )

  if (headerKey) {
    const value = headers[headerKey]
    if (typeof value === 'string') {
      return cleanIpAddress(value, full)
    }
  }

  const socket = source?.socket ?? source?.session?.socket

  if (socket?.remoteAddress && is.ip(socket.remoteAddress)) {
    return cleanIpAddress(socket.remoteAddress, full)
  }

  const { info = {} } = source
  if (info.remoteAddress && is.ip(info.remoteAddress)) {
    return cleanIpAddress(info.remoteAddress, full)
  }

  const { requestContext = {} } = source
  const { identity = {} } = requestContext
  if (identity.sourceIp && is.ip(identity.sourceIp)) {
    return cleanIpAddress(identity.sourceIp, full)
  }

  return 'unknown'
}

/**
 * Returns the IP address of the client.
 *
 * Supports two call shapes:
 * - legacy: getClientIp(req, full)
 * - new:    getClientIp(stream, headers) — http2 stream (or wrapper) + request headers
 *
 * @param {IpSource} [source] - HTTP request object, stream or wrapped stream
 * @param {boolean | Http2Headers} [fullOrHeaders=false]
 * @returns {string} Client IP address or 'unknown'
 */
export const getClientIp = (source, fullOrHeaders = false) => {
  if (!source) {
    return 'unknown'
  }

  /* new contract: getClientIp(stream, headers) */
  if (fullOrHeaders && typeof fullOrHeaders === 'object') {
    return ipFromSources(source, /** @type {Http2Headers} */ (fullOrHeaders), false)
  }

  /* legacy contract: getClientIp(req, full) */
  return ipFromSources(
    source,
    /** @type {{ headers?: Record<string, string | string[] | undefined> }} */ (source)?.headers ??
      {},
    fullOrHeaders === true,
  )
}
