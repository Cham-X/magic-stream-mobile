import { cssInterop } from 'nativewind'
import type { ReactNode } from 'react'
import { SafeAreaView, type Edge } from 'react-native-safe-area-context'

// Let NativeWind's className work on SafeAreaView.
cssInterop(SafeAreaView, { className: 'style' })

interface ScreenProps {
  children: ReactNode
  /** Which screen edges to pad for notches and home indicators. */
  edges?: Edge[]
  className?: string
}

export function Screen({ children, edges = ['top'], className = '' }: ScreenProps) {
  return (
    <SafeAreaView edges={edges} className={`flex-1 bg-background ${className}`}>
      {children}
    </SafeAreaView>
  )
}
