import { is } from '@magic/test'

import log from '../src/index.js'

/**
 * Capture console.log output while running fn.
 * @param {() => void} fn
 * @returns {string[]}
 */
const captureLog = fn => {
  const oldLog = console.log
  const lines = []
  console.log = (...args) => lines.push(args.join(' '))
  try {
    fn()
  } finally {
    console.log = oldLog
  }
  return lines
}

const http1Request = (getFullIp = false) =>
  captureLog(() =>
    log.server.request(
      {
        url: '/test',
        headers: {},
        socket: { remoteAddress: '127.0.0.1' },
      },
      { statusCode: 200 },
      { time: process.hrtime(), getFullIp },
    ),
  )

export default {
  tests: [
    {
      fn: () => log.server,
      expect: is.obj,
      info: 'log.server exists',
    },
    {
      fn: () => log.server.request,
      expect: is.function,
      info: 'log.server.request is a function',
    },
    {
      fn: () => log.server.requestHttp2,
      expect: is.function,
      info: 'log.server.requestHttp2 is a function',
    },
    {
      fn: () => log.server.info,
      expect: is.function,
      info: 'log.server.info is a function',
    },
    {
      fn: () => log.server.error,
      expect: is.function,
      info: 'log.server.error is a function',
    },
    {
      fn: () => log.server.warn,
      expect: is.function,
      info: 'log.server.warn is a function',
    },

    {
      fn: () => http1Request()[0],
      expect: t => {
        try {
          const parsed = JSON.parse(t)
          return (
            parsed.code === '200' &&
            parsed.path === '/test' &&
            parsed.type === 'request' &&
            parsed.ip === '127.0.0.xxx'
          )
        } catch (_e) {
          return false
        }
      },
      info: 'log.server.request logs a json line for http1 requests',
    },
    {
      fn: () => http1Request(true)[0],
      expect: t => JSON.parse(t).ip === '127.0.0.1',
      info: 'log.server.request logs the full ip with getFullIp: true',
    },
    {
      fn: () =>
        captureLog(() =>
          log.server.request(
            { url: '/custom', headers: {}, socket: { remoteAddress: '1.2.3.4' } },
            { statusCode: 200 },
            { time: process.hrtime(), type: 'api' },
          ),
        )[0],
      expect: t => JSON.parse(t).type === 'api',
      info: 'log.server.request accepts a custom type',
    },
    {
      fn: () =>
        captureLog(() =>
          log.server.request(
            {
              socket: { remoteAddress: '1.2.3.4' },
            },
            { ':path': '/h2', 'x-forwarded-for': '5.6.7.8' },
            { time: process.hrtime(), code: 404 },
          ),
        )[0],
      expect: t => {
        const parsed = JSON.parse(t)
        return parsed.code === '404' && parsed.path === '/h2' && parsed.ip === '5.6.7.xxx'
      },
      info: 'log.server.request detects http2 streams via headers argument',
    },
    {
      fn: () =>
        captureLog(() =>
          log.server.requestHttp2(
            { socket: { remoteAddress: '1.2.3.4' } },
            { ':path': '/direct', 'x-forwarded-for': '5.6.7.8' },
            { time: process.hrtime() },
          ),
        )[0],
      expect: t => {
        const parsed = JSON.parse(t)
        return parsed.code === '200' && parsed.path === '/direct'
      },
      info: 'log.server.requestHttp2 defaults code to 200',
    },
    {
      fn: () =>
        captureLog(() =>
          log.server.requestHttp2(
            { socket: { remoteAddress: '1.2.3.4' } },
            {},
            {
              time: process.hrtime(),
            },
          ),
        )[0],
      expect: t => {
        const parsed = JSON.parse(t)
        return parsed.code === '200' && parsed.path === '' && parsed.ip === '1.2.3.xxx'
      },
      info: 'log.server.requestHttp2 handles missing :path header',
    },
    {
      fn: () => captureLog(() => log.server.info('hello', 'world'))[0],
      expect: t => {
        const parsed = JSON.parse(t)
        return parsed.type === 'info' && parsed.msg === 'hello world'
      },
      info: 'log.server.info logs an info json line',
    },
    {
      fn: () => captureLog(() => log.server.warn('careful'))[0],
      expect: t => {
        const parsed = JSON.parse(t)
        return parsed.type === 'warn' && parsed.msg === 'careful'
      },
      info: 'log.server.warn logs a warn json line',
    },
    {
      fn: () => captureLog(() => log.server.error('boom'))[0],
      expect: t => {
        const parsed = JSON.parse(t)
        return parsed.type === 'error' && parsed.msg === 'boom'
      },
      info: 'log.server.error logs an error json line',
    },
  ],
}
