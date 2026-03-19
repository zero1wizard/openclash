import { Chip } from '@heroui/react'
import { useAppConfig } from '@renderer/hooks/use-app-config'
import { useControledMihomoConfig } from '@renderer/hooks/use-controled-mihomo-config'
import { useLiveTraffic } from '@renderer/hooks/use-live-traffic'
import { useProfileConfig } from '@renderer/hooks/use-profile-config'
import { calcTraffic } from '@renderer/utils/calc'
import { useTranslation } from 'react-i18next'

const ShellStatus: React.FC = () => {
  const { t } = useTranslation()
  const { appConfig } = useAppConfig()
  const { profileConfig } = useProfileConfig()
  const { controledMihomoConfig } = useControledMihomoConfig()
  const traffic = useLiveTraffic()
  const activeProfile = profileConfig?.items?.find((item) => item.id === profileConfig?.current)
  const tunEnabled = Boolean(controledMihomoConfig?.tun?.enable)
  const systemProxyEnabled = Boolean(appConfig?.sysProxy?.enable)
  const showTraffic = Boolean(appConfig?.showTraffic)

  return (
    <section className="oc-shell-status">
      <div className="oc-shell-status-row">
        <span className="oc-shell-status-label">{t('openclash.metrics.activeProfile')}</span>
        <strong className="oc-shell-status-value">
          {activeProfile?.name || t('openclash.dashboard.noProfile')}
        </strong>
      </div>
      <div className="oc-shell-status-row">
        <span className="oc-shell-status-label">{t('openclash.metrics.mode')}</span>
        <div className="oc-chip-row">
          <Chip size="sm" variant="flat" color="primary">
            {controledMihomoConfig?.mode || 'rule'}
          </Chip>
          <Chip size="sm" variant="flat" color={tunEnabled ? 'success' : 'default'}>
            {tunEnabled ? t('common.tun') : t('openclash.dashboard.tunOff')}
          </Chip>
          <Chip size="sm" variant="flat" color={systemProxyEnabled ? 'success' : 'default'}>
            {systemProxyEnabled
              ? t('openclash.dashboard.systemProxyOn')
              : t('openclash.dashboard.systemProxyOff')}
          </Chip>
        </div>
      </div>
      <div className="oc-shell-status-row">
        <span className="oc-shell-status-label">{t('openclash.metrics.traffic')}</span>
        <div className="oc-shell-traffic">
          <div>
            <span>{t('openclash.metrics.upload')}</span>
            <strong>{calcTraffic(traffic.up)}/s</strong>
          </div>
          <div>
            <span>{t('openclash.metrics.download')}</span>
            <strong>{calcTraffic(traffic.down)}/s</strong>
          </div>
          <Chip size="sm" variant="bordered" color={showTraffic ? 'primary' : 'default'}>
            {showTraffic
              ? t('openclash.dashboard.trafficVisible')
              : t('openclash.dashboard.trafficHidden')}
          </Chip>
        </div>
      </div>
    </section>
  )
}

export default ShellStatus
