export interface NavLink {
  label: string
  /** Section id on the home page (without `#`). */
  section: string
}

export interface SocialLink {
  label: string
  icon: string
  href: string
}

export interface Stat {
  value: string
  label: string
}

export interface Profile {
  firstName: string
  lastName: string
  brand: string
  role: string
  badge: string
  intro: string
  quote: string
  about: string[]
  photo: string
  email: string
  /** International format, digits only (used for wa.me links). */
  whatsapp: string
  responseTime: string
  stats: Stat[]
  socials: SocialLink[]
}

export interface Project {
  title: string
  description: string
  tags: string[]
  image: string
  url?: string
}

export interface Service {
  slug: string
  title: string
  icon: string
  summary: string
  deliverables: string[]
  galleryIntro: string
  tech: string[]
  projects: Project[]
}

export interface PricingPlan {
  name: string
  price: number
  unit: string
  features: string[]
  featured?: boolean
}

export interface PricingCategory {
  serviceSlug: Service['slug']
  plans: PricingPlan[]
}

export interface Skill {
  name: string
  icon: string
}

export interface SkillGroup {
  title: string
  description: string
  skills: Skill[]
}
