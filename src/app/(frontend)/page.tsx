import type { Metadata } from 'next'
import Cafe from './Cafe'

export const metadata: Metadata = {
  title: 'VSR Cafe',
  description: 'Explore coffee, fresh bakes, and café favorites at VSR Cafe.',
}

export default function HomePage() {
  return <Cafe />
}
