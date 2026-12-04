import { AnimalsScreen } from '@/screens/AnimalsScreen'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { ANIMALS_ROUTES, NAVIGATOR_IDS } from '../routes'
import { AnimalsParamsList } from './AnimalsNavigator.types'

const AnimalsStack = createNativeStackNavigator<
  AnimalsParamsList,
  typeof NAVIGATOR_IDS.ANIMALS
>()

export const AnimalsNavigator = () => {
  return (
    <AnimalsStack.Navigator
      id={NAVIGATOR_IDS.ANIMALS}
      initialRouteName={ANIMALS_ROUTES.ANIMALS}>
      <AnimalsStack.Screen
        name={ANIMALS_ROUTES.ANIMALS}
        component={AnimalsScreen}
      />
    </AnimalsStack.Navigator>
  )
}
