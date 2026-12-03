import Ionicons from '@expo/vector-icons/Ionicons'
import { Pressable, ScrollView, Text, View } from 'react-native'
import type { Genre } from '@/types'

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      className={`flex-row items-center gap-1.5 rounded-full border px-4 py-2 ${
        active ? 'border-primary bg-primary' : 'border-border bg-card active:bg-muted'
      }`}
    >
      <Text className={`text-sm font-medium ${active ? 'text-primary-foreground' : 'text-muted-foreground'}`}>{label}</Text>
    </Pressable>
  )
}

/** Single-select, horizontally scrolling genre filter with an "All" option. */
export function GenreFilter({
  genres,
  selected,
  onChange,
}: {
  genres: Genre[]
  selected: number | null
  onChange: (id: number | null) => void
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 px-4">
      <Chip label="All" active={selected === null} onPress={() => onChange(null)} />
      {genres.map((g) => (
        <Chip key={g.genre_id} label={g.genre_name} active={selected === g.genre_id} onPress={() => onChange(g.genre_id)} />
      ))}
    </ScrollView>
  )
}

/** Multi-select genre chips that wrap, for the register and add-movie forms. */
export function GenrePicker({
  genres,
  value,
  onChange,
}: {
  genres: Genre[]
  value: Genre[]
  onChange: (value: Genre[]) => void
}) {
  const selected = new Set(value.map((g) => g.genre_id))
  const toggle = (g: Genre) =>
    onChange(selected.has(g.genre_id) ? value.filter((v) => v.genre_id !== g.genre_id) : [...value, g])

  return (
    <View className="flex-row flex-wrap gap-2">
      {genres.map((g) => {
        const active = selected.has(g.genre_id)
        return (
          <Pressable
            key={g.genre_id}
            onPress={() => toggle(g)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: active }}
            className={`flex-row items-center gap-1.5 rounded-full border px-3.5 py-2 ${
              active ? 'border-primary bg-primary/15' : 'border-border bg-card'
            }`}
          >
            {active && <Ionicons name="checkmark" size={14} color="#a78bfa" />}
            <Text className={`text-sm ${active ? 'text-foreground' : 'text-muted-foreground'}`}>{g.genre_name}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}
