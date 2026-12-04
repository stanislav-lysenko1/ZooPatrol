import { BottomTabScreenProps } from '@react-navigation/bottom-tabs'
import { CompositeScreenProps } from '@react-navigation/native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

import { DashboardParamList } from '../DashboardNavigator'
import { RootStackParamList } from '../MainNavigator'
import {
  ANIMALS_ROUTES,
  type DASHBOARD_TABS,
  type MAIN_ROUTES,
  type NAVIGATOR_IDS,
} from '../routes'

export type AnimalsParamsList = {
  [ANIMALS_ROUTES.ANIMALS]: undefined
  [ANIMALS_ROUTES.ANIMAL_DETAILS]: {
    id: string
  }
}

export type AnimalsStackScreenProps<T extends keyof AnimalsParamsList> =
  CompositeScreenProps<
    NativeStackScreenProps<AnimalsParamsList, T, typeof NAVIGATOR_IDS.ANIMALS>,
    CompositeScreenProps<
      BottomTabScreenProps<
        DashboardParamList,
        typeof DASHBOARD_TABS.ANIMALS,
        typeof NAVIGATOR_IDS.DASHBOARD
      >,
      NativeStackScreenProps<
        RootStackParamList,
        typeof MAIN_ROUTES.DASHBOARD_TABS,
        typeof NAVIGATOR_IDS.ROOT
      >
    >
  >
