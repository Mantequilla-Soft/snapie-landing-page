export interface HivePost {
  permlink: string
  title: string
  body: string
  author: string
  created: string
  json_metadata: string
  pending_payout_value?: string
  total_payout_value?: string
  curator_payout_value?: string
  net_votes?: number
  children?: number
  [key: string]: unknown
}

export interface MediaInfo {
  type: 'image' | 'video' | 'youtube' | '3speak' | 'audio'
  url: string
  youtubeId?: string
  threeSpeakId?: string
  audioId?: string
  audioCid?: string
}
