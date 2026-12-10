// The unit's saved records ({ [taskId]: record }), for a task screen that shows another
// task's result: the Science Quarter 2 Review's answers walk-through reads the marks its
// review earned (10 December 2026). main.jsx provides it around a task; outside a unit it
// is empty.
import { createContext, useContext } from 'react'

export const UnitRecords = createContext({})
export const useUnitRecords = () => useContext(UnitRecords)
