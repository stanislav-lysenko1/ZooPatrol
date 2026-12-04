import { SvgIcon } from '@/components/SvgIcon'
import { lightTheme } from '@/themes'
import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'

import { DASHBOARD_BOTTOM_TAB_ICONS } from './DashboardNavigator.constants'
import { BottomTabOptionsProps } from './DashboardNavigator.types'

export const bottomTabOptions = ({
  route,
}: BottomTabOptionsProps): BottomTabNavigationOptions => ({
  tabBarActiveTintColor: lightTheme.colors.accent.primary,
  tabBarInactiveTintColor: lightTheme.colors.text.tertiary,
  tabBarStyle: {
    backgroundColor: lightTheme.colors.background.surface,
    borderTopColor: lightTheme.colors.border.default,
    height: 64,
  },
  tabBarIcon: ({ color, size }) => (
    <SvgIcon
      name={DASHBOARD_BOTTOM_TAB_ICONS[route.name]}
      size={size}
      color={color}
    />
  ),
})
