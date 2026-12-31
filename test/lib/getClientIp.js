import { is } from '@magic/test'

import { getClientIp } from '../../src/lib/getClientIp.js'

/**
 * fake request with a socket remoteAddress
 * @param {string} remoteAddress
 * @param {Record<string, string>} [headers]
 * @returns {any}
 */
const socketReq = (remoteAddress, headers = {}) => ({ headers, socket: { remoteAddress } })

export default [
  {
    fn: () => getClientIp(),
    expect: 'unknown',
    info: 'getClientIp returns unknown without source',
  },
  {
    fn: () => getClientIp(undefined),
    expect: 'unknown',
    info: 'getClientIp returns unknown for undefined source',
  },
  {
    fn: () => getClientIp({ headers: { 'x-forwarded-for': '1.2.3.4' } }),
    expect: '1.2.3.xxx',
    info: 'getClientIp reads x-forwarded-for and obscures it',
  },
  {
    fn: () => getClientIp({ headers: { 'x-forwarded-for': '1.2.3.4' } }, true),
    expect: '1.2.3.4',
    info: 'getClientIp returns full ip when full=true',
  },
  {
    fn: () => getClientIp({ headers: { 'cf-connecting-ip': '5.6.7.8' } }),
    expect: '5.6.7.xxx',
    info: 'getClientIp reads cf-connecting-ip header',
  },
  {
    fn: () => getClientIp(socketReq('9.9.9.9')),
    expect: '9.9.9.xxx',
    info: 'getClientIp falls back to socket.remoteAddress',
  },
  {
    fn: () => getClientIp(socketReq('2001:db8::1')),
    expect: '2001:db8::xxxx',
    info: 'getClientIp obscures ipv6 socket addresses',
  },
  {
    fn: () => getClientIp(socketReq('9.9.9.9'), {}),
    expect: '9.9.9.xxx',
    info: 'getClientIp accepts headers object as second argument',
  },
  {
    fn: () => getClientIp({ session: { socket: { remoteAddress: '6.6.6.6' } } }),
    expect: '6.6.6.xxx',
    info: 'getClientIp falls back to session.socket.remoteAddress',
  },
  {
    fn: () => getClientIp({ info: { remoteAddress: '8.8.8.8' } }),
    expect: '8.8.8.xxx',
    info: 'getClientIp reads serverless-style info.remoteAddress',
  },
  {
    fn: () => getClientIp({ requestContext: { identity: { sourceIp: '7.7.7.7' } } }),
    expect: '7.7.7.xxx',
    info: 'getClientIp reads requestContext.identity.sourceIp',
  },
  {
    fn: () => getClientIp({ headers: { 'x-forwarded-for': 'not-an-ip' } }),
    expect: 'unknown',
    info: 'getClientIp ignores invalid ips in headers',
  },
  {
    fn: () => getClientIp({}),
    expect: 'unknown',
    info: 'getClientIp returns unknown without any ip source',
  },
  {
    fn: () => getClientIp({ headers: { 'x-forwarded-for': '1.2.3.4' } }),
    expect: is.str,
    info: 'getClientIp returns a string',
  },
]
