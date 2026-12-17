export const MOCK_PLANS = [
  {
    id: 1,
    name: 'Starter',
    monthly_price: 69.0,
    yearly_price: 720.0,
    isMostPopular: false,
    features: [
      { en: 'Monthly Transactions: 250', enabled: true },
      { en: 'Users: 1', enabled: true },
      { en: 'General Accounts', enabled: true },
      { en: 'Invoices & Sales', enabled: true },
      { en: 'Purchases & Suppliers', enabled: true },
      { en: 'Basic Reports', enabled: true },
      { en: 'Payroll Management', enabled: true },
      { en: 'Fixed Assets', enabled: true },
      { en: 'Email Support', enabled: true },
      { en: 'Phone Support', enabled: true },
    ],
  },
  {
    id: 2,
    name: 'Business',
    monthly_price: 89.9,
    yearly_price: 917.0,
    isMostPopular: true,
    features: [
      { en: 'Monthly Transactions: 500', enabled: true },
      { en: 'Users: 3', enabled: true },
      { en: 'Advanced Reports', enabled: true },
      { en: 'Inventory Management', enabled: true },
      { en: 'Live Chat Support', enabled: true },
    ],
  },
  {
    id: 3,
    name: 'Pro',
    monthly_price: 149.9,
    yearly_price: 1529.0,
    isMostPopular: false,
    features: [
      { en: 'Monthly Transactions: 750', enabled: true },
      { en: 'Users: 5', enabled: true },
      { en: 'Advanced KPI Analytics', enabled: true },
      { en: 'Bank Integrations', enabled: true },
      { en: 'Multiple Branches', enabled: true },
      { en: 'Phone Support', enabled: true },
    ],
  },
  {
    id: 5,
    name: 'Enterprise',
    monthly_price: 250.0,
    yearly_price: 2700.0,
    isMostPopular: false,
    features: [
      { en: 'Monthly Transactions: Unlimited', enabled: true },
      { en: 'Users: Unlimited', enabled: true },
      { en: 'Dedicated Account Manager', enabled: true },
    ],
  },
]

export async function plans() {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return MOCK_PLANS
}
