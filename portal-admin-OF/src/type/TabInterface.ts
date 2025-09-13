export interface Tab {
  id: string
  label: string
  content: React.ReactNode
  active?: boolean
}

export interface TabProps {
  tabs: Tab[]
  onTabChange?: (tabId: string) => void
  defaultActiveTab?: string
}