// content/y7-math/U09_1/size.js
/**
 * A font size inside a <Stage>: `wide` and `tall` say how many em of it must fit across the
 * stage and down it, `most` how much of the stage they may fill.
 */
export const size = (wide, tall, most = 0.96) => ({ fontSize: `min(${((100 * most) / wide).toFixed(2)}cqw, ${((100 * most) / tall).toFixed(2)}cqh)` })

/** How wide a row of n tiles is, in em (Terms). */
export const rowWidth = (n, wide = 2.2, gap = 0.5) => n * wide + (n - 1) * gap
