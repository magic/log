import { is } from '@magic/test'

import { getRequestDuration } from '../../src/lib/getRequestDuration.js'

export default [
  {
    fn: () => getRequestDuration(process.hrtime()),
    expect: is.str,
    info: 'getRequestDuration returns a string',
  },
  {
    fn: () => {
      const now = process.hrtime()
      return getRequestDuration([now[0] - 2, now[1]])
    },
    expect: t => /^\d+(\.\d+)?s$/.test(t),
    info: 'getRequestDuration formats ~2s elapsed time in seconds',
  },
  {
    fn: () => {
      const now = process.hrtime()
      return getRequestDuration([now[0], now[1] - 5_000_000])
    },
    expect: t => /^\d+(\.\d+)?ms$/.test(t),
    info: 'getRequestDuration formats ~5ms elapsed time in milliseconds',
  },
  {
    fn: () => {
      const now = process.hrtime()
      return getRequestDuration([now[0], now[1]])
    },
    expect: t => /^\d+(\.\d+)?(ns|ms)$/.test(t),
    info: 'getRequestDuration formats near-zero elapsed time',
  },
]
