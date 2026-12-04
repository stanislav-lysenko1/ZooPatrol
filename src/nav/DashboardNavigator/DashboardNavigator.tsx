import { HomeScreen, ProfileScreen, SignalScreen } from '@/screens'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import { AnimalsNavigator } from '../AnimalsNavigator'
import { DASHBOARD_TABS, NAVIGATOR_IDS } from '../routes'
import { DashboardParamList } from './DashboardNavigator.types'
import { bottomTabOptions } from './bottomTabOptions'

const TabsStack = createBottomTabNavigator<
  DashboardParamList,
  typeof NAVIGATOR_IDS.DASHBOARD
>()

export const DashboardNavigator = () => {
  return (
    <TabsStack.Navigator
      id={NAVIGATOR_IDS.DASHBOARD}
      screenOptions={bottomTabOptions}>
      <TabsStack.Screen
        name={DASHBOARD_TABS.HOME}
        component={HomeScreen}
        options={{
          tabBarLabel: 'Головна',
        }}
      />
      <TabsStack.Screen
        name={DASHBOARD_TABS.ANIMALS}
        component={AnimalsNavigator}
        options={{
          headerShown: false,
          tabBarLabel: 'Тварини',
        }}
      />
      <TabsStack.Screen
        name={DASHBOARD_TABS.SIGNAL}
        component={SignalScreen}
        options={{
          tabBarLabel: 'Знайдено',
        }}
      />
      <TabsStack.Screen
        name={DASHBOARD_TABS.PROFILE}
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Увійти',
        }}
      />
    </TabsStack.Navigator>
  )
}
