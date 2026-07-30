import { useParams } from 'react-router-dom'
import { modules } from '../../data/modules'
import { ModuleDashboard } from './ModuleDashboard'
import { ModuleFormPage } from './ModuleFormPage'
import { ModuleListPage } from './ModuleListPage'
import { RecordDetailsPage } from './RecordDetailsPage'
import { ReportsPage } from './ReportsPage'
import { WorkspaceViewPage } from './WorkspaceViewPage'

const workspaceViews = ['calendar','meetings','phone-calls','customer-visits','tasks','reminders','team','templates','price-books','discount-approval','categories','tags','upload','workflows','versions','signatures','ai-insights']
export default function ModuleRoutePage() {
  const { module, view, id } = useParams(); const config = modules[module]
  if (!config) return null
  if (id) return <ModuleFormPage config={config} moduleKey={module} />
  if (config.records.some((record) => record.id === view)) return <RecordDetailsPage config={config} moduleKey={module} />
  if (view === 'dashboard') return <ModuleDashboard config={config} moduleKey={module} />
  if (view === 'create' || view === 'upload') return <ModuleFormPage config={config} moduleKey={module} />
  if (view === 'reports' || view === 'analytics') return <ReportsPage config={config} analytics={view === 'analytics'} />
  if (workspaceViews.includes(view)) return <WorkspaceViewPage config={config} view={view} />
  return <ModuleListPage config={config} view={view} />
}
