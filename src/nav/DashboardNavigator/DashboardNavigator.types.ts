import { NavigatorScreenParams, RouteProp } from '@react-navigation/native'

import { AnimalsParamsList } from '../AnimalsNavigator/AnimalsNavigator.types'
import { DASHBOARD_TABS } from '../routes'

export type DashboardParamList = {
  [DASHBOARD_TABS.HOME]: undefined
  [DASHBOARD_TABS.ANIMALS]: NavigatorScreenParams<AnimalsParamsList>
  [DASHBOARD_TABS.SIGNAL]: undefined
  [DASHBOARD_TABS.PROFILE]: undefined
}

export type BottomTabOptionsProps = {
  route: RouteProp<DashboardParamList>
}
