export type AqrosProject = {
  slug: string
  name: string
  type: string
  image: string
  color: string
  label: string
  summary: string
  challenge: string
  approach: string
  outcome: string
  services: string[]
  highlights: string[]
  deepDive?: {
    eyebrow: string
    heading: string
    introduction: string
    sections: { title: string; description: string }[]
  }
  steps: { title: string; description: string }[]
  gallery: { image: string; alt: string }[]
}
