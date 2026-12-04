import { NavigatorScreenParams } from '@react-navigation/native'

import { DashboardParamList } from '../DashboardNavigator'
import { MAIN_ROUTES } from '../routes'

export type RootStackParamList = {
  [MAIN_ROUTES.WELCOME]: undefined
  [MAIN_ROUTES.DASHBOARD_TABS]: NavigatorScreenParams<DashboardParamList>
}
