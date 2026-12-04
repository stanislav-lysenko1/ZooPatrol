import { SafeAreaProvider } from 'react-native-safe-area-context'

import { RootNavigator } from '@/nav/MainNavigator'
import { NavigationContainer } from '@react-navigation/native'

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  )
}
