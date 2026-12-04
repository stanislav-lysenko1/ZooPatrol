import { IconName } from '@/assets/icons'

import { DASHBOARD_TABS } from '../routes'
import { DashboardParamList } from './DashboardNavigator.types'

export const DASHBOARD_BOTTOM_TAB_ICONS: Readonly<
  Record<keyof DashboardParamList, IconName>
> = {
  [DASHBOARD_TABS.HOME]: 'home',
  [DASHBOARD_TABS.ANIMALS]: 'footPrint',
  [DASHBOARD_TABS.SIGNAL]: 'mapPin',
  [DASHBOARD_TABS.PROFILE]: 'person',
}
