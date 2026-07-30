const customers = ['Global Dynamics Inc.', 'Stark Industries', 'Wayne Enterprises', 'Acme Solutions', 'Kumar Jewellery', 'Nova Retail', 'Apex Technologies', 'Royal Traders']
const employees = ['Jane Doe', 'Marcus Thorne', 'Sarah Chen', 'Arun Kumar', 'Priya Sharma', 'David Wilson']
const statuses = ['Draft', 'Pending', 'In Progress', 'Approved', 'Completed', 'Overdue', 'Cancelled', 'Active']
const priorities = ['High', 'Medium', 'Low']

const moduleMeta = {
  activities: { singular: 'Activity', title: 'Activities', idPrefix: 'ACT', subjects: ['Quarterly Review', 'Follow-up on Proposal', 'Onboarding Documentation', 'Product Demo', 'Contract Discussion'], valueLabel: 'Completion Rate' },
  'follow-ups': { singular: 'Follow-up', title: 'Follow-ups', idPrefix: 'FUP', subjects: ['Renewal Discussion', 'First Contact', 'Proposal Feedback', 'Negotiation Check-in', 'Decision Follow-up'], valueLabel: 'Conversion Rate' },
  documents: { singular: 'Document', title: 'Documents', idPrefix: 'DOC', subjects: ['Master Service Agreement', 'Product Catalogue', 'Implementation Plan', 'Pricing Schedule', 'Compliance Certificate'], valueLabel: 'Storage Used' },
  proposals: { singular: 'Proposal', title: 'Proposals', idPrefix: 'PR', subjects: ['Digital Transformation', 'Enterprise Support', 'Cloud Migration', 'Retail Expansion', 'CRM Implementation'], valueLabel: 'Acceptance Rate' },
  agreements: { singular: 'Agreement', title: 'Agreements', idPrefix: 'AGR', subjects: ['Annual Services Agreement', 'Support Retainer', 'Distribution Agreement', 'Software License', 'Consulting Engagement'], valueLabel: 'Renewal Rate' },
  quotations: { singular: 'Quotation', title: 'Quotations', idPrefix: 'QT', subjects: ['Enterprise Licenses', 'Implementation Services', 'Annual Support', 'Hardware Bundle', 'Training Package'], valueLabel: 'Conversion Rate' },
}

function recordsFor(key) {
  const meta = moduleMeta[key]
  return Array.from({ length: 36 }, (_, index) => ({
    id: `${meta.idPrefix}-${String(8201 + index)}`,
    subject: meta.subjects[index % meta.subjects.length], customer: customers[(index * 3) % customers.length], related: index % 2 ? `Opportunity #${410 + index}` : `Customer Account`,
    owner: employees[index % employees.length], date: `2026-${String(8 + (index % 4)).padStart(2, '0')}-${String((index % 27) + 1).padStart(2, '0')}`,
    dueDate: `2026-${String(9 + (index % 3)).padStart(2, '0')}-${String((index % 27) + 1).padStart(2, '0')}`,
    status: statuses[index % statuses.length], priority: priorities[index % priorities.length], value: 12500 + index * 2750, updated: `${(index % 9) + 1}h ago`, type: ['Call', 'Meeting', 'Email', 'Visit'][index % 4],
  }))
}

export const modules = Object.fromEntries(Object.entries(moduleMeta).map(([key, meta]) => [key, { ...meta, records: recordsFor(key) }]))
export const moduleKeys = Object.keys(modules)
export const viewLabels = { all: 'All', today: 'Today', pending: 'Pending', overdue: 'Overdue', completed: 'Completed', drafts: 'Drafts', approved: 'Approved', rejected: 'Rejected', sent: 'Sent', accepted: 'Accepted', declined: 'Declined', expired: 'Expired', converted: 'Converted', active: 'Active', renewals: 'Renewals', shared: 'Shared', recent: 'Recent', favorites: 'Favorites', approval: 'Approval Queue', archive: 'Archive', templates: 'Templates', analytics: 'Analytics', reports: 'Reports' }
