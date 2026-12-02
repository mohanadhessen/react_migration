export const TEST_USERS = [
  {
    hash_id: '0190a1b2c3d47e8f9a0b1c2d3e4f5a6b',
    company_name: 'Mobarak Trading',
    email: 'info@mobarak-trading.com',
    avatar_url: 'https://i.pravatar.cc/80?img=12',
  },
  {
    hash_id: '0190a1b2c3d57a1b2c3d4e5f6a7b8c9d',
    company_name: 'Moon Logistics',
    email: 'ops@moonlogistics.kw',
    avatar_url: null,
  },
  {
    hash_id: '0190a1b2c3d67b2c3d4e5f6a7b8c9d0e',
    company_name: 'Al Mohannad Consulting',
    email: 'contact@mohannad.co',
    avatar_url: null,
  },
  {
    hash_id: '0190a1b2c3d77c3d4e5f6a7b8c9d0e1f',
    company_name: 'Modern Builders',
    email: 'mona@modernbuilders.com',
    avatar_url: null,
  },
  {
    hash_id: '0190a1b2c3d87d4e5f6a7b8c9d0e1f2a',
    company_name: 'Gulf Horizon International Engineering & Contracting Co.',
    email: 'procurement.department@gulfhorizon-engineering.com',
    avatar_url: 'https://i.pravatar.cc/80?img=47',
  },
  {
    hash_id: '0190a1b2c3d97e5f6a7b8c9d0e1f2a3b',
    company_name: 'Delta Trading',
    email: 'ahmed@deltatrading.com',
    avatar_url: null,
  },
]


export async function searchUsers(text) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  if (!text) return []
  return TEST_USERS.filter((user) =>
    user.company_name.toLowerCase().includes(text.toLowerCase()) ||
    user.email.toLowerCase().includes(text.toLowerCase())
  );
}

