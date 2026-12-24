// content/y7-science/U06_2/look.js
// What the full-page slides share, and photo() / photos(): a slide's `widget` that is
// only a picture (page.jsx draws it). Kept out of the component files so React's fast
// refresh still works there.
import { createElement } from 'react'
import { Photo, Photos } from './page.jsx'

export const SHADOW = { textShadow: '0 4px 24px rgba(0,0,0,.85), 0 1px 3px rgba(0,0,0,.9)' }
export const OUT = '#5cc3ff' // sound going out, on a dark page
export const BACK = '#ffab3d' // sound coming back, on a dark page

export const photo = (props) => (slide) => createElement(Photo, { ...props, ...slide })
export const photos = (list, options) => (slide) => createElement(Photos, { list, ...options, ...slide })
