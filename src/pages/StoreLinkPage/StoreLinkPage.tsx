import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { AnnouncerProvider } from '../../components/Announcer/Announcer'
import { Footer } from '../../components/Footer/Footer'
import { Header } from '../../components/Header/Header'
import { StoreButtons } from '../../components/StoreButtons/StoreButtons'
import { getCanonicalUrl } from '../../config/seo'
import { siteConfig } from '../../config/siteConfig'
import { isEnabledLocale, locales } from '../../i18n/locales'
import { upsertLink, upsertMeta } from '../../lib/documentHead'
import logo from '../../assets/games/magical-garden-logo.webp'
import './StoreLinkPage.css'

/** Path of the short store-link page, `https://inkwildgames.com/magical-garden/`. */
export const STORE_LINK_PATH = '/magical-garden/'

/**
 * The page behind inkwildgames.com/magical-garden: a short address for videos and bios.
 * Android visitors are redirected before this renders (see the inline script in `magical-garden/index.html`);
 * everyone else lands here and gets the game's store badges. No analytics, cookies or third-party scripts.
 */
export function StoreLinkPage() {
  const { t, i18n } = useTranslation(['storeLink', 'common', 'game'])
  const locale = isEnabledLocale(i18n.resolvedLanguage) ? i18n.resolvedLanguage : siteConfig.defaultLocale

  useEffect(() => {
    const definition = locales[locale]
    const root = document.documentElement
    root.lang = definition.htmlLang
    root.dir = definition.dir
    root.dataset.locale = locale
    document.title = t('storeLink:meta.title')
    upsertMeta('name', 'description', t('storeLink:meta.description'))
    upsertLink('canonical', getCanonicalUrl(siteConfig.defaultLocale, STORE_LINK_PATH))
  }, [locale, t])

  return (
    <AnnouncerProvider>
      <a className="skip-link" href="#main">
        {t('common:skipToContent')}
      </a>
      <Header sectionBase="/" />
      <main id="main" tabIndex={-1} className="store-link">
        <div className="container store-link__wrap">
          <img className="store-link__logo" src={logo} alt={t('game:logoAlt')} width={320} height={197} decoding="async" />
          <h1>{t('storeLink:title')}</h1>
          <p>{t('storeLink:line')}</p>
          <StoreButtons game="magicalGarden" hidePending />
        </div>
      </main>
      <Footer sectionBase="/" />
    </AnnouncerProvider>
  )
}
