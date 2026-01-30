'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { User, ExternalLink } from 'lucide-react'

interface TeamMember {
  username: string
  role: string
  name?: string
}

const teamMembers: TeamMember[] = [
  { username: 'meno', role: 'Project Lead' },
  { username: 'eddiespino', role: 'Project Manager' },
  { username: 'joseamenac', role: 'Lead Developer' },
  { username: 'ankapolo', role: 'Community Manager' },
]

interface HiveAccount {
  name: string
  posting_json_metadata?: string
}

interface HiveProfile {
  profile?: {
    name?: string
  }
}

async function fetchHiveAccounts(usernames: string[]): Promise<Map<string, string>> {
  const nameMap = new Map<string, string>()
  
  try {
    const response = await fetch('https://api.hive.blog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'condenser_api.get_accounts',
        params: [usernames],
        id: 1,
      }),
    })
    
    const data = await response.json()
    
    if (data.result) {
      for (const account of data.result as HiveAccount[]) {
        if (account.posting_json_metadata) {
          try {
            const metadata: HiveProfile = JSON.parse(account.posting_json_metadata)
            if (metadata.profile?.name) {
              nameMap.set(account.name, metadata.profile.name)
            }
          } catch {
            // If JSON parsing fails, skip this account
          }
        }
      }
    }
  } catch {
    // If API call fails, return empty map (will use username as fallback)
  }
  
  return nameMap
}

export function TeamSection() {
  const [names, setNames] = useState<Map<string, string>>(new Map())

  useEffect(() => {
    const usernames = teamMembers.map((m) => m.username)
    fetchHiveAccounts(usernames).then(setNames)
  }, [])

  return (
    <section className="bg-secondary/20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Meet the <span className="text-primary">Team</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Developed by Meno and JoseAMenac. Snapie is built with love by a small team passionate
            about decentralization and creator empowerment.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => {
            const displayName = names.get(member.username) || `@${member.username}`
            const avatarUrl = `https://images.hive.blog/u/${member.username}/avatar/large`
            
            return (
              <Link
                key={member.username}
                href={`https://peakd.com/@${member.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group flex flex-col items-center rounded-2xl p-8 text-center transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="mb-4 relative h-20 w-20 overflow-hidden rounded-full border-2 border-primary/30 transition-colors group-hover:border-primary/60">
                  <Image
                    src={avatarUrl || "/placeholder.svg"}
                    alt={`${displayName} avatar`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <h3 className="mb-1 text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {displayName}
                </h3>
                <p className="mb-1 text-sm text-muted-foreground/70">@{member.username}</p>
                <p className="mb-4 text-muted-foreground">{member.role}</p>
                <div className="flex items-center gap-1 text-sm text-primary">
                  <span>View on Hive</span>
                  <ExternalLink className="h-3 w-3" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
