import { is } from '@magic/test'

import { cleanIpAddress } from '../../src/lib/cleanIpAddress.js'

export default [
  {
    fn: () => cleanIpAddress('127.0.0.1'),
    expect: '127.0.0.xxx',
    info: 'cleanIpAddress obscures last ipv4 octet by default',
  },
  {
    fn: () => cleanIpAddress('127.0.0.1', true),
    expect: '127.0.0.1',
    info: 'cleanIpAddress keeps full ipv4 when full=true',
  },
  {
    fn: () => cleanIpAddress('2001:db8::1'),
    expect: '2001:db8::xxxx',
    info: 'cleanIpAddress obscures last ipv6 segment by default',
  },
  {
    fn: () => cleanIpAddress('2001:db8::1', true),
    expect: '2001:db8::1',
    info: 'cleanIpAddress keeps full ipv6 when full=true',
  },
  {
    fn: () => cleanIpAddress('1.2.3.4:5678'),
    expect: '1.2.3.xxx',
    info: 'cleanIpAddress strips port from ipv4',
  },
  {
    fn: () => cleanIpAddress(''),
    expect: '',
    info: 'cleanIpAddress returns empty string as-is',
  },
  {
    fn: () => cleanIpAddress(undefined),
    expect: is.undefined,
    info: 'cleanIpAddress returns undefined as-is',
  },
  {
    fn: () => cleanIpAddress('not-an-ip'),
    expect: 'not-an-ip',
    info: 'cleanIpAddress returns non-ips unchanged',
  },
]
