import BasePage from '@renderer/components/base/base-page'
import PageHero from '@renderer/components/openclash/page-hero'
import SectionCard from '@renderer/components/openclash/section-card'
import RuleItem from '@renderer/components/rules/rule-item'
import { Virtuoso } from 'react-virtuoso'
import { useMemo, useState } from 'react'
import { Divider, Input } from '@heroui/react'
import { useRules } from '@renderer/hooks/use-rules'
import { includesIgnoreCase } from '@renderer/utils/includes'
import { useTranslation } from 'react-i18next'

const Rules: React.FC = () => {
  const { rules } = useRules()
  const [filter, setFilter] = useState('')
  const { t } = useTranslation()
  const disabledRules =
    rules?.rules?.filter((rule) => {
      return rule.extra.disabled
    }).length ?? 0

  const filteredRules = useMemo(() => {
    if (!rules) return []
    if (filter === '') return rules.rules
    return rules.rules.filter((rule) => {
      return (
        includesIgnoreCase(rule.payload, filter) ||
        includesIgnoreCase(rule.type, filter) ||
        includesIgnoreCase(rule.proxy, filter)
      )
    })
  }, [rules, filter])

  return (
    <BasePage title={t('rules.title')}>
      <div className="oc-page">
        <PageHero
          title={t('rules.title')}
          description={t('openclash.rules.description')}
          stats={[
            { label: t('openclash.metrics.rules'), value: rules?.rules?.length ?? 0 },
            { label: t('openclash.metrics.filtered'), value: filteredRules.length },
            { label: t('openclash.metrics.disabledRules'), value: disabledRules }
          ]}
        />
        <SectionCard
          title={t('openclash.rules.libraryTitle')}
          description={t('openclash.rules.libraryDescription')}
          className="sticky top-0 z-40"
        >
          <Input
            size="sm"
            value={filter}
            placeholder={t('rules.filter')}
            isClearable
            onValueChange={setFilter}
          />
        </SectionCard>
        <Divider className="my-5" />
        <SectionCard
          title={t('openclash.rules.resultsTitle')}
          description={t('openclash.rules.resultsDescription')}
        >
          <div className="h-[calc(100vh-320px)] min-h-[420px] mt-px">
            <Virtuoso
              data={filteredRules}
              itemContent={(i, rule) => (
                <RuleItem
                  index={rule.index ?? i}
                  type={rule.type}
                  payload={rule.payload}
                  proxy={rule.proxy}
                  size={rule.size}
                  extra={rule.extra}
                />
              )}
            />
          </div>
        </SectionCard>
      </div>
    </BasePage>
  )
}

export default Rules
