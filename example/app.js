export const state = {
  title: '@magic/log',
  description: 'nodejs console.log with environment aware loglevels.',
  logotext: '@magic/log',
  menu: [
    { to: '/#getting-started', text: 'getting started' },
    { to: '/#install', text: 'install' },
    { to: '/#import', text: 'import' },
    { to: '/#usage', text: 'usage' },
    {
      to: '/#log-levels',
      text: 'log levels',
      items: [
        { to: '-all', text: 'all' },
        { to: '-warnings', text: 'warnings' },
        { to: '-errors', text: 'errors' },
        { to: '-resetlevel', text: 'resetLevel' },
        { to: '-getlevel', text: 'getLevel' },
      ],
    },
    {
      to: '/#log-functions',
      text: 'log functions',
      items: [
        { to: '-info', text: 'log.info' },
        { to: '-success', text: 'log.success' },
        { to: '-error', text: 'log.error' },
        { to: '-warn', text: 'log.warn' },
        { to: '-annotate', text: 'log.annotate' },
        { to: '-hrtime', text: 'log.hrtime' },
        { to: '-timeTaken', text: 'log.timeTaken' },
      ],
    },
    {
      to: '/#server-logging',
      text: 'server logging',
      items: [
        { to: '-request', text: 'log.server.request' },
        { to: '-requesthttp2', text: 'log.server.requestHttp2' },
        { to: '-messages', text: 'json log lines' },
      ],
    },
    {
      to: '/#color-utilities',
      text: 'color utilities',
      items: [
        { to: '-paint', text: 'paint' },
        { to: '-colorize', text: 'colorize' },
      ],
    },
    { to: '/#source', text: 'source' },
  ],
}
