import Ionicons from '@expo/vector-icons/Ionicons'
import { Tabs } from 'expo-router/js-tabs'
import type { ComponentProps } from 'react'
import type { ColorValue } from 'react-native'

type IconName = ComponentProps<typeof Ionicons>['name']

function TabIcon({ active, idle, color, size, focused }: { active: IconName; idle: IconName; color: ColorValue; size: number; focused: boolean }) {
  return <Ionicons name={focused ? active : idle} size={size} color={color as string} />
}

const icon = (active: IconName, idle: IconName) => {
  const render = (props: { color: ColorValue; size: number; focused: boolean }) => <TabIcon active={active} idle={idle} {...props} />
  render.displayName = `TabIcon(${active})`
  return render
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#a78bfa',
        tabBarInactiveTintColor: '#6f6a7d',
        tabBarStyle: { backgroundColor: '#0d0b14', borderTopColor: '#2a2634' },
        tabBarLabelStyle: { fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Browse', tabBarIcon: icon('film', 'film-outline') }} />
      <Tabs.Screen name="recommended" options={{ title: 'For you', tabBarIcon: icon('sparkles', 'sparkles-outline') }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon('person-circle', 'person-circle-outline') }} />
    </Tabs>
  )
}
