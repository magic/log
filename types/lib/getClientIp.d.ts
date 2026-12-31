export type Socket = import('net').Socket
export type Http2Headers = import('node:http2').IncomingHttpHeaders
export type IpSession = {
  socket?: Partial<Socket>
}
export type IpRequestInfo = {
  remoteAddress?: string
}
export type IpIdentity = {
  sourceIp?: string
}
export type IpRequestContext = {
  identity?: IpIdentity
}
export type IpSource = {
  headers?: Record<string, string | string[] | undefined>
  socket?: Partial<Socket>
  session?: IpSession
  info?: IpRequestInfo
  requestContext?: IpRequestContext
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
export declare const getClientIp: (
  source?: IpSource,
  fullOrHeaders?: boolean | Http2Headers,
) => string
