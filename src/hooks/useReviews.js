import { useEffect, useState } from 'react'

const REVIEWS = [
  {
    type: 'review',
    id: 'rev_201',
    created_at: '2026-12-14T10:20:00Z',
    user: {
      hash_id: 'review_user_201',
      company_name: 'Kuwait Consulting Co.',
      email: 'sara@kcc.com.kw',
      phone: '+965 5555 0201',
      avatar_url: null,
    },
    request: null,
    review: {
      review_id: '0194b3201',
      stars: 5,
      review_text: 'The team explained each step clearly and made the whole process easy to follow.',
      is_published: true,
    },
  },
  {
    type: 'review',
    id: 'rev_202',
    created_at: '2026-12-12T13:40:00Z',
    user: {
      hash_id: 'review_user_202',
      company_name: 'Nile Systems',
      email: 'youssef@nilesystems.com',
      phone: '+965 5555 0202',
      avatar_url: null,
    },
    request: null,
    review: {
      review_id: '0194b3202',
      stars: 4,
      review_text: 'Quick responses and helpful guidance. I appreciated being kept informed throughout.',
      is_published: true,
    },
  },
  {
    type: 'review',
    id: 'rev_203',
    created_at: '2026-12-11T09:05:00Z',
    user: {
      hash_id: 'review_user_203',
      company_name: 'Bloom Studio',
      email: 'layla@bloomstudio.io',
      phone: '+965 5555 0203',
      avatar_url: null,
    },
    request: null,
    review: {
      review_id: '0194b3203',
      stars: 3,
      review_text: 'The service was good, though a faster update during the review would have helped.',
      is_published: false,
    },
  },
  {
    type: 'review',
    id: 'rev_204',
    created_at: '2026-12-09T15:30:00Z',
    user: {
      hash_id: 'review_user_204',
      company_name: 'Future Tech Solutions',
      email: 'omar@futuretech.com',
      phone: '+965 5555 0204',
      avatar_url: null,
    },
    request: null,
    review: {
      review_id: '0194b3204',
      stars: 5,
      review_text: 'Professional service from start to finish. The team answered all of my questions.',
      is_published: true,
    },
  },
]

export function useReviews() {
  const [reviews, setReviews] = useState([])
  const [reviewsLoading, setReviewsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setReviews(REVIEWS)
      setReviewsLoading(false)
    }, 100000)

    return () => clearTimeout(timer)
  }, [])

  return { reviews, reviewsLoading }
}
