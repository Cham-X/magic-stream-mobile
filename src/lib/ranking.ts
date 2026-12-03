import type { Ranking } from '@/types'

interface RankingStyle {
  label: string
  /** NativeWind classes for the badge container and its text. */
  container: string
  text: string
  /** Hex colour for icons, which don't take Tailwind text colours. */
  color: string
}

const STYLES: Record<string, RankingStyle> = {
  excellent: { label: 'Excellent', container: 'bg-emerald-950/90 border-emerald-500/40', text: 'text-emerald-300', color: '#6ee7b7' },
  good: { label: 'Good', container: 'bg-sky-950/90 border-sky-500/40', text: 'text-sky-300', color: '#7dd3fc' },
  okay: { label: 'Okay', container: 'bg-amber-950/90 border-amber-500/40', text: 'text-amber-300', color: '#fcd34d' },
  bad: { label: 'Bad', container: 'bg-orange-950/90 border-orange-500/40', text: 'text-orange-300', color: '#fdba74' },
  terrible: { label: 'Terrible', container: 'bg-rose-950/90 border-rose-500/40', text: 'text-rose-300', color: '#fda4af' },
}

const NOT_RANKED: RankingStyle = {
  label: 'Not ranked',
  container: 'bg-zinc-900/90 border-zinc-500/40',
  text: 'text-zinc-300',
  color: '#d4d4d8',
}

/** Colour and label for a ranking. Names are trimmed because some stored names have stray whitespace. */
export function getRankingStyle(ranking?: Ranking): RankingStyle {
  return STYLES[ranking?.ranking_name?.trim().toLowerCase() ?? ''] ?? NOT_RANKED
}

/** Lower ranking_value is better; Not_Ranked (999) sorts last. */
export function compareByRanking(a: { ranking: Ranking }, b: { ranking: Ranking }) {
  return (a.ranking?.ranking_value ?? 999) - (b.ranking?.ranking_value ?? 999)
}
