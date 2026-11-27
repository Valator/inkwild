import { render, screen, within } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { siteConfig } from '../../config/siteConfig'
import { createI18n } from '../../i18n'
import type { LocaleCode } from '../../i18n/locales'
import html from '../../../magical-garden/index.html?raw'
import { StoreLinkPage } from './StoreLinkPage'

const playUrl = siteConfig.games.magicalGarden.storeUrls.android

function renderPage(locale: LocaleCode) {
  return render(
    <I18nextProvider i18n={createI18n(locale)}>
      <StoreLinkPage />
    </I18nextProvider>,
  )
}

describe.each([
  ['en', 'Magical Garden: Match 3 Puzzle', 'A cozy match-3 with no lives and no move limits.', 'Get it on Google Play'],
  ['es', 'Magical Garden: Puzzle Match 3', 'Un match-3 acogedor, sin vidas ni límite de movimientos.', 'Descargar en Google Play'],
  ['zh', 'Magical Garden：魔法花园三消', '一款温馨的三消游戏，没有体力限制，也没有步数限制。', '去商店下载 Google Play'],
] as const)('the store link page in %s', (locale, title, line, badgeAlt) => {
  it('shows the title, the line and the Google Play badge as the only store link', () => {
    renderPage(locale)
    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: title })).toBeInTheDocument()
    expect(within(main).getByText(line)).toBeInTheDocument()
    const links = within(main).getAllByRole('link')
    expect(links).toHaveLength(1)
    const [play] = links as [HTMLElement]
    expect(play).toHaveAttribute('href', playUrl)
    expect(within(play).getByRole('img', { name: badgeAlt })).toBeInTheDocument()
    expect(within(main).queryByRole('button')).toBeNull()
    expect(document.title).toBe(`${title} · InkWild Games`)
  })
})

describe('magical-garden/index.html', () => {
  it('redirects Android with location.replace to the same Play URL the site uses', () => {
    expect(html).toContain(`const PLAY_STORE_URL = '${playUrl}'`)
    expect(html).toMatch(/\/Android\/i\.test\(ua\)/)
    expect(html).toContain('window.location.replace(target)')
    expect(html).toContain(`<a href="${playUrl}">`)
  })

  it('keeps the App Store constant in step with the site config (null until the iOS version is live)', () => {
    expect(html).toContain('const APP_STORE_URL = null')
    expect(siteConfig.games.magicalGarden.storeUrls.ios).toBe('')
  })

  it('has no meta refresh, analytics, cookies or third-party scripts', () => {
    const code = html.replace(/<!--[\s\S]*?-->/g, '').replace(/^\s*\/\/.*$/gm, '')
    expect(code).not.toMatch(/http-equiv\s*=\s*["']?refresh/i)
    expect(code).not.toMatch(/document\.cookie|localStorage|gtag|analytics|fbq|pixel/i)
    const scripts = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1])
    expect(scripts).toEqual(['/src/storeLink.tsx'])
    expect(html).not.toMatch(/\?[^"'\s]*utm_/i)
  })
})
