import FootPrint from './FootPrint.svg'
import Home from './Home.svg'
import MapPin from './MapPin.svg'
import Person from './Person.svg'

export const ICONS = {
  home: Home,
  footPrint: FootPrint,
  mapPin: MapPin,
  person: Person,
} as const

export type IconName = keyof typeof ICONS
