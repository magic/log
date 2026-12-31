export type IncomingMessage = import('http').IncomingMessage
export type ServerResponse = import('http').ServerResponse
export type RequestLogOptions = {
  /**
   * - High-resolution time
   */
  time: [number, number]
  /**
   * - Type of request
   */
  type?: string
  /**
   * - Whether to get full IP address
   */
  getFullIp?: boolean
}
export type RequestLogData = {
  statusCode: number | string | undefined
  url: string | undefined
  ip: string
  time: [number, number]
  type: string
}
export type ServerLogMethods = {
  request: (
    reqOrStream: any,
    resOrHeaders: any,
    options: RequestLogOptions & {
      code?: number
    },
  ) => void
  requestHttp2: (
    stream: any,
    headers: any,
    options: RequestLogOptions & {
      code?: number
    },
  ) => void
  info: (...msgs: string[]) => void
  error: (...msgs: string[]) => void
  warn: (...msgs: string[]) => void
}
/**
 * Server logging utilities.
 *
 * Emits single-line json log lines, e.g.:
 * `{ "code": "200", "date": "...", "time": "...", "duration": "...", "type": "request", "path": "/", "ip": "..."}`
 *
 * @type {ServerLogMethods}
 */
export declare const server: ServerLogMethods
