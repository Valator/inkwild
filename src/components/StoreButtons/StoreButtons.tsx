import { useTranslation } from 'react-i18next'
import { toSafeExternalUrl } from '../../config/links'
import { siteConfig, type GameId } from '../../config/siteConfig'
import { isEnabledLocale } from '../../i18n/locales'
import { useAnnouncer } from '../Announcer/context'
import { AppleIcon, GooglePlayIcon } from '../icons/BrandIcons'
import googlePlayEn from '../../assets/badges/google-play-badge-en.png'
import googlePlayEs from '../../assets/badges/google-play-badge-es.png'
import googlePlayZh from '../../assets/badges/google-play-badge-zh.png'
import './StoreButtons.css'

/** Google's official, unmodified "Get it on Google Play" badges (en, es-419, zh-cn), 646 × 250. */
const GOOGLE_PLAY_BADGES = { en: googlePlayEn, es: googlePlayEs, zh: googlePlayZh } as const

interface StoreButtonsProps {
  /** Which game's listings to show. */
  game?: GameId
  /** Defaults to the game's `storeUrls` in `siteConfig`; overridable for tests and previews. */
  urls?: { ios: string; android: string }
  /** Show only the stores that have a listing (for pages that are only about getting the game). */
  hidePending?: boolean
}

const STORES = [
  { id: 'ios', name: 'App Store', Icon: AppleIcon },
  { id: 'android', name: 'Google Play', Icon: GooglePlayIcon },
] as const

/**
 * App Store / Google Play badges. Store names are brand names, so they are not translated.
 * Without a valid https URL a badge is an honest, non-navigating "coming soon" button
 * that announces why — never a broken or invented link.
 */
export function StoreButtons({ game: gameId = 'magicalGarden', urls = siteConfig.games[gameId].storeUrls, hidePending = false }: StoreButtonsProps) {
  const { t, i18n } = useTranslation('game')
  const badgeLocale = isEnabledLocale(i18n.resolvedLanguage) ? i18n.resolvedLanguage : siteConfig.defaultLocale
  const { notify } = useAnnouncer()
  const game = siteConfig.games[gameId].name

  return (
    <ul className="store-buttons" aria-label={t('stores.label', { game })}>
      {STORES.map(({ id, name, Icon }) => {
        const href = toSafeExternalUrl(urls[id])
        if (hidePending && !href) return null
        const inner = (
          <>
            <Icon className="store-badge__icon" />
            <span className="store-badge__text">
              <span className="store-badge__prefix">{t(href ? 'stores.livePrefix' : 'stores.pendingPrefix')}</span>
              <span className="store-badge__name">{name}</span>
            </span>
          </>
        )
        if (id === 'android' && href) {
          return (
            <li key={id} className="store-buttons__play">
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={t('stores.liveAria', { game, store: name })}>
                <img
                  className={`store-play-badge store-play-badge--${badgeLocale}`}
                  src={GOOGLE_PLAY_BADGES[badgeLocale]}
                  alt={t('stores.googlePlayAlt')}
                  width={646}
                  height={250}
                />
              </a>
            </li>
          )
        }
        return (
          <li key={id}>
            {href ? (
              <a
                className="store-badge"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('stores.liveAria', { game, store: name })}
              >
                {inner}
              </a>
            ) : (
              <button
                type="button"
                className="store-badge store-badge--pending"
                aria-disabled="true"
                aria-label={t('stores.pendingAria', { store: name, game })}
                onClick={() => notify(t('stores.notice', { store: name, game }))}
              >
                {inner}
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}
