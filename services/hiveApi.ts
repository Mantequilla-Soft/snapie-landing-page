import type { HivePost } from '@/types/hive'
import { calculatePayout } from '@/services/utils/payoutCalculator'

class HiveApiService {
  private nodes: string[]
  private requestId: number

  constructor() {
    this.nodes = [
      'https://api.hive.blog',
      'https://api.openhive.network',
      'https://anyx.io',
      'https://hive-api.3speak.tv',
    ]
    this.requestId = 1
  }

  private nextRequestId() {
    this.requestId = this.requestId + 1
    if (this.requestId > 1_000_000) {
      this.requestId = 1
    }
    return this.requestId
  }

  async call<T = unknown>(
    method: string,
    params: unknown = [],
    options: { timeout?: number; maxRetries?: number } = {},
  ): Promise<T> {
    const { timeout = 8000, maxRetries = this.nodes.length } = options
    let lastError: Error | null = null

    for (let i = 0; i < Math.min(maxRetries, this.nodes.length); i += 1) {
      const node = this.nodes[i]

      try {
        const [api, apiMethod] = method.includes('.')
          ? method.split('.')
          : ['condenser_api', method]

        const payloads = method.includes('.')
          ? [
              {
                jsonrpc: '2.0',
                method,
                params,
                id: this.nextRequestId(),
              },
              {
                jsonrpc: '2.0',
                method: 'call',
                params: [api, apiMethod, params],
                id: this.nextRequestId(),
              },
            ]
          : [
              {
                jsonrpc: '2.0',
                method: 'call',
                params: [api, apiMethod, params],
                id: this.nextRequestId(),
              },
            ]

        for (const payload of payloads) {
          const controller = new AbortController()
          const timeoutId = setTimeout(() => controller.abort(), timeout)

          const response = await fetch(node, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal,
          })

          clearTimeout(timeoutId)

          if (!response.ok) {
            const text = await response.text()
            if (response.status === 400 && text.includes('APICall')) {
              continue
            }
            throw new Error(`HTTP error! status: ${response.status}`)
          }

          const data = await response.json()

          if (data.error) {
            throw new Error(`RPC error: ${data.error.message}`)
          }

          return data.result
        }

        throw new Error('HTTP error! status: 400')
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error))
        if (i === maxRetries - 1) break
      }
    }

    throw new Error(`All Hive nodes failed. Last error: ${lastError?.message}`)
  }

  async getTrendingSnaps(minSnaps = 20, maxSnapsToReturn = 50): Promise<HivePost[]> {
    const allSnaps: HivePost[] = []
    const seen = new Set<string>()
    let containerIndex = 0
    const maxContainersToFetch = 10
    let startAuthor: string | undefined
    let startPermlink: string | undefined

    while (allSnaps.length < minSnaps && containerIndex < maxContainersToFetch) {
      const limit = startAuthor && startPermlink ? 2 : 1
      const blogParams: {
        tag: string
        limit: number
        start_author?: string
        start_permlink?: string
      } = {
        tag: 'peak.snaps',
        limit,
      }

      if (startAuthor && startPermlink) {
        blogParams.start_author = startAuthor
        blogParams.start_permlink = startPermlink
      }

      const containers = await this.call<HivePost[]>('condenser_api.get_discussions_by_blog', blogParams)

      if (!containers || containers.length === 0) break

      const container =
        startAuthor && startPermlink
          ? containers[1] || null
          : containers[0]

      if (!container) break

      const replies = await this.call<HivePost[]>('condenser_api.get_content_replies', [
        container.author,
        container.permlink,
      ])

      for (const snap of replies) {
        const key = `${snap.author}/${snap.permlink}`
        if (!seen.has(key)) {
          seen.add(key)
          allSnaps.push(snap)
        }
      }

      startAuthor = container.author
      startPermlink = container.permlink
      containerIndex += 1
    }

    const sortedSnaps = allSnaps.sort(
      (a, b) => calculatePayout(b) - calculatePayout(a),
    )

    return sortedSnaps.slice(0, maxSnapsToReturn)
  }
}

export const hiveApi = new HiveApiService()
export default hiveApi
