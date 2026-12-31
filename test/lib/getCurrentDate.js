import { is } from '@magic/test'

import { getCurrentDate } from '../../src/lib/getCurrentDate.js'

export default [
  {
    fn: () => {
      const { date, time } = getCurrentDate(new Date(2020, 0, 2, 3, 4, 5, 6))
      return `${date} ${time}`
    },
    expect: '2020/01/02 03:04:05:006',
    info: 'getCurrentDate zero-pads all components',
  },
  {
    fn: () => {
      const { date, time } = getCurrentDate(new Date(2021, 11, 31, 23, 59, 58, 123))
      return `${date} ${time}`
    },
    expect: '2021/12/31 23:59:58:123',
    info: 'getCurrentDate keeps 3-digit milliseconds',
  },
  {
    fn: () => {
      const { date, time } = getCurrentDate(new Date(2022, 8, 9, 1, 2, 3, 42))
      return `${date} ${time}`
    },
    expect: '2022/09/09 01:02:03:042',
    info: 'getCurrentDate pads 2-digit milliseconds to 3 digits',
  },
  {
    fn: () => getCurrentDate(),
    expect: is.obj,
    info: 'getCurrentDate defaults to new Date()',
  },
  {
    fn: () => getCurrentDate().date,
    expect: t => /^\d{4}\/\d{2}\/\d{2}$/.test(t),
    info: 'getCurrentDate date matches YYYY/MM/DD',
  },
  {
    fn: () => getCurrentDate().time,
    expect: t => /^\d{2}:\d{2}:\d{2}:\d{3}$/.test(t),
    info: 'getCurrentDate time matches HH:MM:SS:mmm',
  },
]
