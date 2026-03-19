import { Button, Chip } from '@heroui/react'
import BasePage from '@renderer/components/base/base-page'
import PageHero from '@renderer/components/openclash/page-hero'
import SectionCard from '@renderer/components/openclash/section-card'
import { useAppConfig } from '@renderer/hooks/use-app-config'
import { useControledMihomoConfig } from '@renderer/hooks/use-controled-mihomo-config'
import { useGroups } from '@renderer/hooks/use-groups'
import { useLiveTraffic } from '@renderer/hooks/use-live-traffic'
import { useProfileConfig } from '@renderer/hooks/use-profile-config'
import { useRules } from '@renderer/hooks/use-rules'
import { calcTraffic } from '@renderer/utils/calc'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { HiArrowTrendingDown, HiArrowTrendingUp } from 'react-icons/hi2'

const Dashboard: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { appConfig } = useAppConfig()
  const { profileConfig } = useProfileConfig()
  const { groups = [] } = useGroups()
  const { rules } = useRules()
  const { controledMihomoConfig } = useControledMihomoConfig()
  const traffic = useLiveTraffic()
  const activeProfile = profileConfig?.items?.find((item) => item.id === profileConfig?.current)
  const activeGroups = groups.filter((group) => group.now).length
  const totalNodes = groups.reduce((count, group) => count + group.all.length, 0)
  const disabledRules =
    rules?.rules?.filter((rule) => {
      return rule.extra.disabled
    }).length ?? 0
  const tunEnabled = Boolean(controledMihomoConfig?.tun?.enable)
  const systemProxyEnabled = Boolean(appConfig?.sysProxy?.enable)
  const statusCards = [
    {
      title: t('openclash.dashboard.statusRouting'),
      value: controledMihomoConfig?.mode || 'rule',
      detail: activeProfile?.name || t('openclash.dashboard.noProfile'),
      tone: 'accent'
    },
    {
      title: t('openclash.metrics.traffic'),
      value: `${calcTraffic(traffic.down)}/s`,
      detail: `${t('openclash.metrics.upload')} ${calcTraffic(traffic.up)}/s`,
      tone: 'success'
    },
    {
      title: t('openclash.dashboard.statusSystem'),
      value: systemProxyEnabled
        ? t('openclash.dashboard.systemProxyOn')
        : t('openclash.dashboard.systemProxyOff'),
      detail: tunEnabled ? t('openclash.dashboard.tunOn') : t('openclash.dashboard.tunOff'),
      tone: systemProxyEnabled || tunEnabled ? 'accent' : 'muted'
    }
  ] as const
  const capabilityCards = useMemo(
    () => [
      {
        key: 'profiles',
        title: t('openclash.capabilities.profiles.title'),
        description: t('openclash.capabilities.profiles.description'),
        meta: `${profileConfig?.items?.length ?? 0} ${t('openclash.metrics.items')}`,
        detail: t('openclash.metrics.totalProfiles')
      },
      {
        key: 'proxies',
        title: t('openclash.capabilities.proxies.title'),
        description: t('openclash.capabilities.proxies.description'),
        meta: `${groups.length} ${t('openclash.metrics.groups')}`,
        detail: `${totalNodes} ${t('openclash.metrics.nodes')}`
      },
      {
        key: 'rules',
        title: t('openclash.capabilities.rules.title'),
        description: t('openclash.capabilities.rules.description'),
        meta: `${rules?.rules?.length ?? 0} ${t('openclash.metrics.rules')}`,
        detail: `${disabledRules} ${t('openclash.metrics.disabledRules')}`
      },
      {
        key: 'substore',
        title: t('openclash.capabilities.subscriptions.title'),
        description: t('openclash.capabilities.subscriptions.description'),
        meta: t('openclash.capabilities.subscriptions.meta'),
        detail: appConfig?.useCustomSubStore
          ? t('openclash.subscriptions.customBackend')
          : t('openclash.dashboard.embeddedWorkspace')
      },
      {
        key: 'settings',
        title: t('openclash.capabilities.settings.title'),
        description: t('openclash.capabilities.settings.description'),
        meta: t('openclash.capabilities.settings.meta'),
        detail: t('openclash.settings.navigation')
      }
    ],
    [
      appConfig?.useCustomSubStore,
      disabledRules,
      groups.length,
      profileConfig?.items?.length,
      rules?.rules?.length,
      t,
      totalNodes
    ]
  )

  return (
    <BasePage title={t('openclash.dashboard.title')}>
      <div className="oc-page">
        <PageHero
          title={t('openclash.dashboard.title')}
          description={t('openclash.dashboard.description')}
          actions={
            <>
              <Button color="primary" onPress={() => navigate('/profiles')}>
                {t('openclash.dashboard.openProfiles')}
              </Button>
              <Button variant="bordered" onPress={() => navigate('/connections')}>
                {t('common.connections')}
              </Button>
            </>
          }
          stats={[
            {
              label: t('openclash.metrics.activeProfile'),
              value: activeProfile?.name || t('openclash.dashboard.noProfile')
            },
            {
              label: t('openclash.metrics.mode'),
              value: controledMihomoConfig?.mode || 'rule'
            },
            {
              label: t('openclash.metrics.groups'),
              value: `${activeGroups}/${groups.length}`
            },
            {
              label: t('openclash.metrics.nodes'),
              value: totalNodes
            }
          ]}
        />

        <div className="oc-runtime-strip">
          {statusCards.map((card) => (
            <div key={card.title} className={`oc-runtime-card is-${card.tone}`}>
              <span className="oc-runtime-label">{card.title}</span>
              <strong className="oc-runtime-value">{card.value}</strong>
              <p className="oc-runtime-detail">{card.detail}</p>
            </div>
          ))}
        </div>

        <div className="oc-grid oc-grid-2">
          <SectionCard
            title={t('openclash.dashboard.foundationTitle')}
            description={t('openclash.dashboard.foundationDescription')}
          >
            <div className="oc-card-grid">
              {capabilityCards.map((card) => (
                <button
                  key={card.key}
                  className="oc-link-card"
                  onClick={() => {
                    navigate(`/${card.key}`)
                  }}
                >
                  <div className="oc-link-card-copy">
                    <span className="oc-link-card-label">{card.title}</span>
                    <strong>{card.meta}</strong>
                    <p>{card.description}</p>
                    <span className="oc-link-card-detail">{card.detail}</span>
                  </div>
                  <Chip variant="flat" radius="sm" color="primary">
                    {t('openclash.dashboard.open')}
                  </Chip>
                </button>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title={t('openclash.dashboard.postureTitle')}
            description={t('openclash.dashboard.postureDescription')}
            actions={
              <Button color="primary" size="sm" onPress={() => navigate('/proxies')}>
                {t('openclash.dashboard.reviewRouting')}
              </Button>
            }
          >
            <div className="oc-stack oc-dashboard-stack">
              <div className="oc-note-row">
                <div>
                  <span>{t('openclash.dashboard.postureProfile')}</span>
                  <p>{t('openclash.dashboard.postureProfileHint')}</p>
                </div>
                <strong>{activeProfile?.name || t('openclash.dashboard.noProfile')}</strong>
              </div>
              <div className="oc-note-row">
                <div>
                  <span>{t('openclash.dashboard.postureRules')}</span>
                  <p>{t('openclash.dashboard.postureRulesHint')}</p>
                </div>
                <strong>{`${rules?.rules?.length ?? 0} / ${disabledRules} ${t('openclash.dashboard.disabled')}`}</strong>
              </div>
              <div className="oc-note-row">
                <div>
                  <span>{t('openclash.dashboard.postureGroups')}</span>
                  <p>{t('openclash.dashboard.postureGroupsHint')}</p>
                </div>
                <strong>{`${groups.length} / ${totalNodes} ${t('openclash.metrics.nodes')}`}</strong>
              </div>
              <div className="oc-traffic-band">
                <div className="oc-traffic-band-item">
                  <HiArrowTrendingUp className="text-lg" />
                  <div>
                    <span>{t('openclash.metrics.upload')}</span>
                    <strong>{calcTraffic(traffic.up)}/s</strong>
                  </div>
                </div>
                <div className="oc-traffic-band-item">
                  <HiArrowTrendingDown className="text-lg" />
                  <div>
                    <span>{t('openclash.metrics.download')}</span>
                    <strong>{calcTraffic(traffic.down)}/s</strong>
                  </div>
                </div>
                <Chip
                  variant="flat"
                  color={appConfig?.showTraffic ? 'success' : 'default'}
                  radius="sm"
                >
                  {appConfig?.showTraffic
                    ? t('openclash.dashboard.trafficVisible')
                    : t('openclash.dashboard.trafficHidden')}
                </Chip>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </BasePage>
  )
}

export default Dashboard
