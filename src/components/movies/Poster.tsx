import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image'
import { cssInterop } from 'nativewind'
import { useState } from 'react'
import { View } from 'react-native'

// Let NativeWind's className work on expo-image.
cssInterop(Image, { className: 'style' })

interface PosterProps {
  uri: string
  className?: string
}

/** Movie poster with a placeholder when the image is missing or fails to load. */
export function Poster({ uri, className = '' }: PosterProps) {
  const [failed, setFailed] = useState(false)

  if (!uri || failed) {
    return (
      <View className={`aspect-[2/3] w-full items-center justify-center bg-muted ${className}`}>
        <Ionicons name="film-outline" size={36} color="#6f6a7d" />
      </View>
    )
  }

  return (
    <Image
      source={{ uri }}
      contentFit="cover"
      transition={200}
      onError={() => setFailed(true)}
      className={`aspect-[2/3] w-full ${className}`}
      accessibilityIgnoresInvertColors
    />
  )
}
