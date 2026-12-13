import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { EveningRoomScreen } from '../screens/EveningRoomScreen';
import { LampListScreen } from '../screens/LampListScreen';
import { LampRecordScreen } from '../screens/LampRecordScreen';
import { RoomPlanScreen } from '../screens/RoomPlanScreen';
import { lampColors } from '../theme/lampColors';

export type LampStackParamList = {
  RoomPlan: undefined;
  LampList: undefined;
  EveningRoom: undefined;
  LampRecord: undefined;
};

const Stack = createNativeStackNavigator<LampStackParamList>();

const lampTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: lampColors.field,
    card: lampColors.field,
    primary: lampColors.warm,
    text: lampColors.mark,
    border: lampColors.accent,
    notification: lampColors.accent,
  },
};

export function LampNavigator() {
  return (
    <NavigationContainer theme={lampTheme}>
      <Stack.Navigator
        initialRouteName="RoomPlan"
        screenOptions={{
          headerStyle: { backgroundColor: lampColors.field },
          headerTintColor: lampColors.mark,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: lampColors.field },
        }}
      >
        <Stack.Screen
          name="RoomPlan"
          component={RoomPlanScreen}
          options={{ title: 'Mabuktogel lamp row' }}
        />
        <Stack.Screen name="LampList" component={LampListScreen} options={{ title: 'Lamps' }} />
        <Stack.Screen name="EveningRoom" component={EveningRoomScreen} options={{ title: 'Evening room' }} />
        <Stack.Screen name="LampRecord" component={LampRecordScreen} options={{ title: 'Lamp record' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
