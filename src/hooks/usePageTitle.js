import { useEffect } from 'react'

const DEFAULT_DESCRIPTION =
  'AfterClass Kigali helps parents and teenagers find after-school clubs in Kigali by activity, age, day, area, and monthly price.'

// Gives each page its own browser tab title and its own search-engine description
export default function usePageTitle(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.name = 'description'
      document.head.appendChild(tag)
    }
    tag.content = description
  }, [title, description])
}
