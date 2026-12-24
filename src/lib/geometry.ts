/** Original PSD mark: two diagonally offset rounded squares.
 *  Measured from the source PNG (512²): module 70, offset 30, radius 16 in a 100² field.
 */
export const MARK_MODULE = {
  size: 70,
  offset: 30,
  radius: 16,
} as const

/** Union outline — for strokes and wireframe. */
export const MARK_PATH =
  'M16 0H54A16 16 0 0 1 70 16V30H84A16 16 0 0 1 100 46V84A16 16 0 0 1 84 100H46A16 16 0 0 1 30 84V70H16A16 16 0 0 1 0 54V16A16 16 0 0 1 16 0Z'

export const MARK_VIEWBOX = '0 0 100 100'
