import { WelcomeScreen } from '@/screens'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { DashboardNavigator } from '../DashboardNavigator'
import { MAIN_ROUTES, NAVIGATOR_IDS } from '../routes'
import { RootStackParamList } from './MainNavigator.types'

const RootStack = createNativeStackNavigator<
  RootStackParamList,
  typeof NAVIGATOR_IDS.ROOT
>()

export const RootNavigator = () => {
  return (
    <RootStack.Navigator
      id={NAVIGATOR_IDS.ROOT}
      initialRouteName={MAIN_ROUTES.DASHBOARD_TABS}
      screenOptions={({ route }) => ({
        title: route.name,
      })}>
      <RootStack.Screen name={MAIN_ROUTES.WELCOME} component={WelcomeScreen} />
      <RootStack.Screen
        name={MAIN_ROUTES.DASHBOARD_TABS}
        component={DashboardNavigator}
        options={{
          headerShown: false,
        }}
      />
    </RootStack.Navigator>
  )
}
