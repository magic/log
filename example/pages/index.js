export const View = state => [
  h1(state.title),
  p(state.description),

  GitBadges('@magic/log'),

  h2({ id: 'getting-started' }, 'getting started'),
  p('be in a nodejs project.'),

  h3({ id: 'install' }, 'install'),
  Pre('npm i --save-dev @magic/log'),

  h3({ id: 'import' }, 'import'),
  Pre("import log from '@magic/log'"),

  h2({ id: 'usage' }, 'usage:'),

  h3({ id: 'log-levels' }, 'log levels'),

  div([
    h4({ id: 'log-levels-all' }, 'all'),
    p('set logLevel to all'),
    Pre(`
log.setLevel('all')
log.setLevel(0)`),

    h4({ id: 'log-levels-warnings' }, 'warnings'),
    p('only output warnings and errors'),
    Pre(`
log.setLevel('warn')
log.setLevel(1)`),

    h4({ id: 'log-levels-errors' }, 'errors'),
    p('only log on error'),
    Pre(`
log.setLevel('error')
log.setLevel(2)`),

    h4({ id: 'log-levels-resetlevel' }, 'log.resetLevel'),
    p('if production, set logLevel to "warn", if development, "all"'),
    Pre('log.resetLevel()'),

    h4({ id: 'log-levels-getlevel' }, 'log.getLevel()'),
    p('get current logLevel'),
    Pre('log.getLevel()'),
  ]),

  h3({ id: 'log-functions' }, 'log functions'),

  div([
    h4({ id: 'log-functions-info' }, 'log.info'),
    p("only outputs if logLevel === 'all'"),
    Pre(`log.info('Some interesting yet useless information')`),

    h4({ id: 'log-functions-success' }, 'log.success'),
    p("only outputs if logLevel === 'all'."),
    p('output of first argument is green.'),
    Pre(`log.success('yay', 'only the first', 'argument was green')`),

    h4({ id: 'log-functions-error' }, 'log.error'),
    p('always outputs. first argument will be red'),
    Pre(`log.error('ERROR:', 'error message')`),

    h4({ id: 'log-functions-warn' }, 'log.warn'),
    p("outputs if logLevel === 'warn' || 'all'"),
    Pre("log.warn('WARN:', 'warn message')"),

    h4({ id: 'log-functions-annotate' }, 'log.annotate'),
    Pre("log.annotate('this message is subtle and greyed out')"),

    h4({ id: 'log-functions-hrtime' }, 'log.hrtime'),
    p('returns process.hrtime to use in log.timeTaken'),
    Pre(`
const start = log.hrtime()

// get delta between one hrtime and another
const delta = log.hrtime(start)
`),

    h4({ id: 'log-functions-timeTaken' }, 'log.timeTaken'),
    p('print the s, ms, µs or ns since start'),
    Pre(`
const start = process.hrtime()

// full signature
log.timeTaken(start, 'before', 'after'),
// logs: 'before xxns after'


log.timeTaken(start)
// logs 'xxns', xxµs, xxms or xs.

let [s, ns] = log.hrtime()
// simulate passing time, ~1ms here
ns -= 1000
log.timeTaken([s, ns], 'optional message will be prepended')
// logs 'optional message will be prepended xxms'

`),
  ]),

  h3({ id: 'server-logging' }, 'server logging'),

  div([
    p('single-line json log lines for http/http2 servers.'),

    h4({ id: 'server-logging-request' }, 'log.server.request'),
    p('logs code, date, time, duration, type, path and an obscured client ip'),
    Pre(`
// http1 request handler
log.server.request(req, res, { time: process.hrtime() })

// with options
log.server.request(req, res, {
  time: process.hrtime(), // required: hrtime start
  type: 'api', // default: 'request'
  getFullIp: true, // default: false (ip gets obscured)
})`),

    h4({ id: 'server-logging-requesthttp2' }, 'log.server.requestHttp2'),
    p(
      'http2 streams pass headers instead of a response. log.server.request auto-detects the shape.',
    ),
    Pre(`
log.server.requestHttp2(stream, headers, { time: process.hrtime(), code: 200 })`),

    p('output:'),
    Pre(
      `{ "code": "200", "date": "2026/01/02", "time": "12:00:00:000", "duration": "1.2ms", "type": "request", "path": "/", "ip": "123.45.xxx" }`,
    ),

    h4({ id: 'server-logging-messages' }, 'json log lines'),
    p('info, warn and error messages as json log lines'),
    Pre(`
log.server.info('server started on port 3000')
log.server.warn('slow query took 2s')
log.server.error('db connection lost')`),
  ]),

  h3({ id: 'color-utilities' }, 'color utilities'),

  div([
    p('the library exports paint and colorize for ansi styling.'),

    h4({ id: 'color-utilities-paint' }, 'paint'),
    p('simple ansi wrapper. styles are available via paint.codes.'),
    Pre(`
import { paint, colorize } from '@magic/log/src/lib'

paint('red', 'error message')
paint.red('error message')
paint.bold('bold text')`),

    h4({ id: 'color-utilities-colorize' }, 'colorize'),
    p('combine colors with automatic detection.'),
    p('each color applies to the argument following it.'),
    Pre(`
colorize('green', 'success', 'red', 'error')
colorize(['green', 'success message'])`),
  ]),

  h2({ id: 'source' }, 'source'),
  p([
    'the source for this page is in the ',
    Link({ to: 'https://github.com/magic/log/tree/master/example' }, 'example directory'),
    ' and gets built and published to github using ',
    Link({ to: 'https://github.com/magic/core' }, '@magic/core'),
  ]),
]
