export interface AgentStat {
  label: string
  value: string
}

export interface AgentAward {
  title: string
  issuer: string
  year: string
}

export interface Agent {
  name: string
  title: string
  designation: string
  bio: string[]
  shortBio: string
  phone: string
  email: string
  office: {
    name: string
    address: string
    city: string
  }
  areasServed: string[]
  stats: AgentStat[]
  awards: AgentAward[]
  memberships: string[]
  portrait: string
  portraitAlt: string
  social: {
    instagram?: string
    facebook?: string
    linkedin?: string
    youtube?: string
  }
}
