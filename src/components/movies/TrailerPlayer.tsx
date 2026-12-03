import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image'
import { useState } from 'react'
import { ActivityIndicator, Linking, Pressable, Text, View, type LayoutChangeEvent } from 'react-native'
import YoutubePlayer from 'react-native-youtube-iframe'

interface TrailerPlayerProps {
  youtubeId: string
  title: string
}

/**
 * Streams the trailer in YouTube's player. Shows a tap-to-play cover first,
 * so nothing loads from YouTube until the viewer wants to watch.
 */
export function TrailerPlayer({ youtubeId, title }: TrailerPlayerProps) {
  const [width, setWidth] = useState(0)
  const [started, setStarted] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const height = Math.round((width * 9) / 16)

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)
  const openOnYouTube = () => Linking.openURL(`https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId)}`)

  if (failed) {
    return (
      <View onLayout={onLayout} className="aspect-video items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6">
        <Ionicons name="warning" size={28} color="#fbbf24" />
        <Text className="font-medium text-foreground">This trailer can&apos;t be played here.</Text>
        <Pressable onPress={openOnYouTube} accessibilityRole="link">
          <Text className="font-semibold text-primary">Watch it on YouTube</Text>
        </Pressable>
      </View>
    )
  }

  if (!started) {
    return (
      <Pressable
        onLayout={onLayout}
        onPress={() => setStarted(true)}
        accessibilityRole="button"
        accessibilityLabel={`Play ${title} trailer`}
        className="aspect-video overflow-hidden rounded-2xl bg-black active:opacity-90"
      >
        <Image
          source={{ uri: `https://i.ytimg.com/vi/${encodeURIComponent(youtubeId)}/hqdefault.jpg` }}
          contentFit="cover"
          style={{ position: 'absolute', inset: 0, opacity: 0.65 }}
        />
        <View className="flex-1 items-center justify-center">
          <View className="flex-row items-center gap-2 rounded-full bg-primary px-6 py-3">
            <Ionicons name="play" size={18} color="#ffffff" />
            <Text className="text-base font-semibold text-white">Watch trailer</Text>
          </View>
        </View>
      </Pressable>
    )
  }

  return (
    <View onLayout={onLayout} className="aspect-video overflow-hidden rounded-2xl bg-black">
      {width > 0 && (
        <YoutubePlayer
          height={height}
          width={width}
          videoId={youtubeId}
          play
          onReady={() => setReady(true)}
          onError={() => setFailed(true)}
          initialPlayerParams={{ rel: false, iv_load_policy: 3, modestbranding: true }}
          webViewProps={{ allowsInlineMediaPlayback: true, mediaPlaybackRequiresUserAction: false }}
        />
      )}
      {!ready && (
        <View className="absolute inset-0 items-center justify-center bg-black">
          <ActivityIndicator color="#8b5cf6" size="large" />
        </View>
      )}
    </View>
  )
}
