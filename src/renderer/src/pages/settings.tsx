import { Button } from '@heroui/react'
import BasePage from '@renderer/components/base/base-page'
import { CgWebsite } from 'react-icons/cg'
import { IoLogoGithub } from 'react-icons/io5'
import WebdavConfig from '@renderer/components/settings/webdav-config'
import GeneralConfig from '@renderer/components/settings/general-config'
import MihomoConfig from '@renderer/components/settings/mihomo-config'
import Actions from '@renderer/components/settings/actions'
import ShortcutConfig from '@renderer/components/settings/shortcut-config'
import { FaTelegramPlane } from 'react-icons/fa'
import SiderConfig from '@renderer/components/settings/sider-config'
import SubStoreConfig from '@renderer/components/settings/substore-config'
import LocalBackupConfig from '@renderer/components/settings/local-backup-config'
import { useTranslation } from 'react-i18next'
import PageHero from '@renderer/components/openclash/page-hero'
import SectionCard from '@renderer/components/openclash/section-card'

const Settings: React.FC = () => {
  const { t } = useTranslation()

  return (
    <BasePage
      title={t('settings.title')}
      header={
        <>
          <Button
            isIconOnly
            size="sm"
            variant="light"
            title={t('settings.links.docs')}
            className="app-nodrag"
            onPress={() => {
              window.open('https://github.com/zero1wizard/openclash/tree/main/docs')
            }}
          >
            <CgWebsite className="text-lg" />
          </Button>
          <Button
            isIconOnly
            size="sm"
            variant="light"
            className="app-nodrag"
            title={t('settings.links.github')}
            onPress={() => {
              window.open('https://github.com/zero1wizard/openclash')
            }}
          >
            <IoLogoGithub className="text-lg" />
          </Button>
          <Button
            isIconOnly
            size="sm"
            variant="light"
            className="app-nodrag"
            title={t('settings.links.telegram')}
            onPress={() => {
              window.open('https://t.me/mihomo_party_group')
            }}
          >
            <FaTelegramPlane className="text-lg" />
          </Button>
        </>
      }
    >
      <div className="oc-page">
        <PageHero
          title={t('settings.title')}
          description={t('openclash.settings.description')}
          stats={[
            { label: t('openclash.metrics.theme'), value: t('settings.theme') },
            { label: t('openclash.metrics.navigation'), value: t('openclash.settings.navigation') },
            { label: t('openclash.metrics.backup'), value: 'WebDAV' }
          ]}
        />
        <div className="oc-grid oc-grid-2">
          <SectionCard
            title={t('openclash.settings.experienceTitle')}
            description={t('openclash.settings.experienceDescription')}
          >
            <GeneralConfig />
            <SiderConfig />
            <ShortcutConfig />
          </SectionCard>
          <SectionCard
            title={t('openclash.settings.operationsTitle')}
            description={t('openclash.settings.operationsDescription')}
          >
            <SubStoreConfig />
            <WebdavConfig />
            <LocalBackupConfig />
            <MihomoConfig />
            <Actions />
          </SectionCard>
        </div>
      </div>
    </BasePage>
  )
}

export default Settings
