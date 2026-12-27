// The deck's photos the pictures of 6.5 are made of, and a name of its own for each picture's gradients.
import { useId } from 'react'
import moonPic from '../../../../../classroom/content/y7-science/U06_5/images/full-moon.jpg'
import totalPic from '../../../../../classroom/content/y7-science/U06_5/images/total-solar.jpg'

export { moonPic, totalPic }
export const useKey = () => `u65${useId().replace(/[^a-z0-9]/gi, '')}`
