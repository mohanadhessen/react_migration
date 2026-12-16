import { useEffect, useState } from 'react'

const REQUESTS = [
  {
    type: 'request',
    id: 'req_101',
    created_at: '2026-12-14T09:30:00Z',
    user: {
      hash_id: 'request_user_101',
      company_name: 'Gulf Logistics',
      email: 'operations@gulflogistics.com',
      phone: '+965 5555 0101',
      avatar_url: null,
    },
    request: {
      request_id: '0194a2101',
      service_type: 'partnership',
      status: 'pending',
      files: [
        { file_id: 'request_file_101', filename: 'company_profile.pdf', content_type: 'application/pdf', size: 2516582 },
      ],
    },
    review: null,
  },
  {
    type: 'request',
    id: 'req_102',
    created_at: '2026-12-12T11:15:00Z',
    user: {
      hash_id: 'request_user_102',
      company_name: 'Nasser Trading',
      email: 'contact@nassertrading.com',
      phone: '+965 5555 0102',
      avatar_url: null,
    },
    request: {
      request_id: '0194a2102',
      service_type: 'feasibility study',
      status: 'approved',
      files: [
        { file_id: 'request_file_102', filename: 'project_brief.pdf', content_type: 'application/pdf', size: 1850000 },
        { file_id: 'request_file_102b', filename: 'financial_summary.pdf', content_type: 'application/pdf', size: 920000 },
      ],
    },
    review: null,
  },
  {
    type: 'request',
    id: 'req_103',
    created_at: '2026-12-10T14:20:00Z',
    user: {
      hash_id: 'request_user_103',
      company_name: 'Delta Ventures',
      email: 'hello@deltaventures.io',
      phone: '+965 5555 0103',
      avatar_url: null,
    },
    request: {
      request_id: '0194a2103',
      service_type: 'partnership',
      status: 'rejected',
      files: [
        { file_id: 'request_file_103', filename: 'partnership_proposal.pdf', content_type: 'application/pdf', size: 1950000 },
      ],
    },
    review: null,
  },
  {
    type: 'request',
    id: 'req_104',
    created_at: '2026-12-08T08:45:00Z',
    user: {
      hash_id: 'request_user_104',
      company_name: 'Sabah Holdings',
      email: 'admin@sabahholdings.kw',
      phone: '+965 5555 0104',
      avatar_url: null,
    },
    request: {
      request_id: '0194a2104',
      service_type: 'feasibility study',
      status: 'pending',
      files: [],
    },
    review: null,
  },
]

export function useRequests() {
  const [actions, setActions] = useState([])
  const [actionsLoading, setActionsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setActions(REQUESTS)
      setActionsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return { actions, actionsLoading }
}
