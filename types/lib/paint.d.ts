/**
 * ANSI codes for styling.
 * @readonly
 */
export declare const codes: {
  readonly reset: readonly [0, 0]
  readonly bold: readonly [1, 22]
  readonly italic: readonly [3, 23]
  readonly underline: readonly [4, 24]
  readonly strikethrough: readonly [9, 29]
  readonly black: readonly [30, 39]
  readonly red: readonly [31, 39]
  readonly green: readonly [32, 39]
  readonly yellow: readonly [33, 39]
  readonly blue: readonly [34, 39]
  readonly purple: readonly [35, 39]
  readonly cyan: readonly [36, 39]
  readonly white: readonly [37, 39]
  readonly grey: readonly [94, 39]
}
export type CodeKey = keyof typeof codes
export type StyleFn = (str?: string | number) => string
export type PaintFn = ((
  key: string | number,
  ...str: (string | number | (string | number)[])[]
) => string) & {
  codes: typeof codes
} & Record<CodeKey, (str?: string | number) => string>
/**
 * @type {PaintFn}
 */
export declare const paint: PaintFn
export default paint
