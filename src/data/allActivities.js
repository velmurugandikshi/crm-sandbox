const owners = [
  { name: 'Aisha Khan', initials: 'AK', color: '#2563EB' },
  { name: 'Marcus Lee', initials: 'ML', color: '#7C3AED' },
  { name: 'Priya Shah', initials: 'PS', color: '#059669' },
  { name: 'Daniel Kim', initials: 'DK', color: '#D97706' },
  { name: 'Sofia Reyes', initials: 'SR', color: '#DB2777' },
]
const accounts = ['Global Logistics Corp.', 'Nebula Systems', 'Innovate Hub', 'Vertex Labs', 'Northstar Finance', 'Acme Industries', 'Pioneer Health']
const titles = ['Quarterly review call', 'Contract signing', 'On-site workshop', 'Product demonstration', 'Renewal follow-up', 'Discovery meeting', 'Account health review']
const types = ['Call', 'Meeting', 'Task', 'Visit', 'Email']
const statuses = ['Scheduled', 'Completed', 'In Progress', 'Overdue', 'Cancelled']
const priorities = ['High', 'Medium', 'Low']

export const allActivities = Array.from({ length: 42 }, (_, index) => {
  const owner = owners[index % owners.length]
  const day = (index % 28) + 1
  const hour = 9 + (index % 8)
  return {
    id: index + 1,
    title: titles[index % titles.length],
    account: accounts[(index * 2) % accounts.length],
    type: types[index % types.length],
    status: statuses[index % statuses.length],
    priority: priorities[index % priorities.length],
    owner,
    dueDate: `2026-08-${String(day).padStart(2, '0')}T${String(hour).padStart(2, '0')}:30:00`,
  }
})
