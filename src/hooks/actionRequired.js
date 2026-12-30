



const REVIEW_COMMENTS = [
    "The team explained each step clearly and answered all of my questions.",
    "The process was straightforward, and I received a helpful update along the way.",
    "Great service overall. The staff were professional and easy to work with.",
    "I appreciated the quick response and the clear guidance throughout the process.",
    "The service met my expectations, and the team followed up when they said they would.",
    "Everything was handled smoothly, from the first inquiry to the final update.",
    "The team was knowledgeable and helped me understand the available options.",
    "Communication was good, and my request was handled with care.",
    "A positive experience. The instructions were clear and easy to follow.",
    "The staff were courteous, and I received the information I needed.",
    "The process went well, though a little more frequent communication would help.",
    "I am satisfied with the support and the attention given to my request.",
    "The team was responsive and made the whole experience much easier.",
    "Helpful service and clear answers. I would be happy to use it again.",
    "My experience was smooth, and the team kept me informed at every stage.",
]

const TEST_ACTION = {
    items: [
        {
            type: "request",
            id: "req_0",
            created_at: "2026-11-05T09:30:00Z",
            user: {
                hash_id: "0190a1b2c3d47e8f9a0b1c2d3e4f5a6b",
                company_name: "Mobarak Trading",
                email: "info@mobarak-trading.com",
                phone: "+965 51234567",
                avatar_url: "https://i.pravatar.cc/80?img=12",
            },
            request: {
                request_id: "0194a2000",
                service_type: "partnership",
                status: "pending",
                files: [
                    { file_id: "f0a", filename: "company_profile.pdf", content_type: "application/pdf", size: 2516582 },
                ],
            },
            review: null,
        },
        {
            type: "request",
            id: "req_1",
            created_at: "2026-11-05T08:15:00Z",
            user: {
                hash_id: "0190a1b2c3d57a1b2c3d4e5f6a7b8c9d",
                company_name: "Moon Logistics",
                email: "ops@moonlogistics.kw",
                phone: null,
                avatar_url: null,
            },
            request: {
                request_id: "0194a2001",
                service_type: "feasibility study",
                status: "approved",
                files: [
                    { file_id: "f1a", filename: "company_profile.pdf", content_type: "application/pdf", size: 1850000 },
                    { file_id: "f1b", filename: "commercial_registration.pdf", content_type: "application/pdf", size: 920000 },
                    { file_id: "f1c", filename: "business_license.pdf", content_type: "application/pdf", size: 1100000 },
                    { file_id: "f1d", filename: "tax_certificate.pdf", content_type: "application/pdf", size: 780000 },
                    { file_id: "f1e", filename: "financial_statement.pdf", content_type: "application/pdf", size: 2400000 },
                    { file_id: "f1f", filename: "operational_plan.pdf", content_type: "application/pdf", size: 1650000 },
                    { file_id: "f1g", filename: "team_structure.pdf", content_type: "application/pdf", size: 850000 },
                    { file_id: "f1h", filename: "previous_projects.pdf", content_type: "application/pdf", size: 3200000 },
                ],
            },
            review: null,
        },
        {
            type: "review",
            id: "rev_3",
            created_at: "2026-11-04T09:30:00Z",
            user: {
                hash_id: "0190a1b2c3d67b2c3d4e5f6a7b8c9d0e",
                company_name: "Al Mohannad Consulting",
                email: "contact@mohannad.co",
                phone: "+965 62345678",
                avatar_url: null,
            },
            request: null,
            review: {
                review_id: "0194b3003",
                stars: 3,
                review_text: "The service was good, but response times could be improved.",
                is_published: false,
            },
        },
        {
            type: "request",
            id: "req_2",
            created_at: "2026-11-04T07:45:00Z",
            user: {
                hash_id: "0190a1b2c3d77c3d4e5f6a7b8c9d0e1f",
                company_name: "Modern Builders",
                email: "mona@modernbuilders.com",
                phone: null,
                avatar_url: null,
            },
            request: {
                request_id: "0194a2002",
                service_type: "partnership",
                status: "rejected",
                files: [
                    { file_id: "f2a", filename: "company_profile.pdf", content_type: "application/pdf", size: 1950000 },
                ],
            },
            review: null,
        },
        {
            type: "request",
            id: "req_3",
            created_at: "2026-11-03T14:20:00Z",
            user: {
                hash_id: "0190a1b2c3d87d4e5f6a7b8c9d0e1f2a",
                company_name: "Gulf Horizon International Engineering & Contracting Co.",
                email: "procurement.department@gulfhorizon-engineering.com",
                phone: "+965 93456789",
                avatar_url: "https://i.pravatar.cc/80?img=47",
            },
            request: {
                request_id: "0194a2003",
                service_type: "feasibility study",
                status: "pending",
                files: [
                    { file_id: "f3a", filename: "company_profile.pdf", content_type: "application/pdf", size: 2100000 },
                    { file_id: "f3b", filename: "commercial_registration.pdf", content_type: "application/pdf", size: 950000 },
                    { file_id: "f3c", filename: "business_license.pdf", content_type: "application/pdf", size: 1200000 },
                    { file_id: "f3d", filename: "tax_certificate.pdf", content_type: "application/pdf", size: 800000 },
                    { file_id: "f3e", filename: "financial_statement.pdf", content_type: "application/pdf", size: 2750000 },
                    { file_id: "f3f", filename: "operational_plan.pdf", content_type: "application/pdf", size: 1750000 },
                    { file_id: "f3g", filename: "team_structure.pdf", content_type: "application/pdf", size: 900000 },
                    { file_id: "f3h", filename: "previous_projects.pdf", content_type: "application/pdf", size: 2900000 },
                ],
            },
            review: null,
        },
        {
            type: "review",
            id: "rev_4",
            created_at: "2026-11-03T11:10:00Z",
            user: {
                hash_id: "0190a1b2c3d97e5f6a7b8c9d0e1f2a3b",
                company_name: "Delta Trading",
                email: "ahmed@deltatrading.com",
                phone: "+965 55667788",
                avatar_url: null,
            },
            request: null,
            review: {
                review_id: "0194b3004",
                stars: 5,
                review_text: "Excellent experience. The team was professional and delivered everything on time.",
                is_published: true,
            },
        },
        {
            type: "request",
            id: "req_4",
            created_at: "2026-11-02T16:30:00Z",
            user: {
                hash_id: "0194f1006",
                first_name: "Yousef",
                last_name: "Khaled",
                company_name: "Khaled International",
                email: "yousef@khaledintl.com",
                phone: "+965 51112233",
                avatar_url: null,
            },
            request: {
                request_id: "0194a2004",
                service_type: "partnership",
                status: "pending",
                files: [
                    { file_id: "f4a", filename: "company_profile.pdf", content_type: "application/pdf", size: 2300000 },
                ],
            },
            review: null,
        },
        {
            type: "request",
            id: "req_5",
            created_at: "2026-11-02T10:00:00Z",
            user: {
                hash_id: "0194f1007",
                first_name: "Noura",
                last_name: "Salem",
                company_name: "Al Safwa Services",
                email: "noura@alsafwa.com",
                phone: "+965 67778899",
                avatar_url: null,
            },
            request: {
                request_id: "0194a2005",
                service_type: "feasibility study",
                status: "approved",
                files: [
                    { file_id: "f5a", filename: "company_profile.pdf", content_type: "application/pdf", size: 1900000 },
                    { file_id: "f5b", filename: "commercial_registration.pdf", content_type: "application/pdf", size: 870000 },
                    { file_id: "f5c", filename: "business_license.pdf", content_type: "application/pdf", size: 1150000 },
                    { file_id: "f5d", filename: "tax_certificate.pdf", content_type: "application/pdf", size: 760000 },
                    { file_id: "f5e", filename: "financial_statement.pdf", content_type: "application/pdf", size: 2200000 },
                    { file_id: "f5f", filename: "operational_plan.pdf", content_type: "application/pdf", size: 1800000 },
                    { file_id: "f5g", filename: "team_structure.pdf", content_type: "application/pdf", size: 950000 },
                    { file_id: "f5h", filename: "previous_projects.pdf", content_type: "application/pdf", size: 3100000 },
                ],
            },
            review: null,
        },
        {
            type: "request",
            id: "req_6",
            created_at: "2026-11-01T12:45:00Z",
            user: {
                hash_id: "0194f1008",
                first_name: "Omar",
                last_name: "Fahad",
                company_name: "Future Tech Solutions",
                email: "omar@futuretech.com",
                phone: "+965 69990011",
                avatar_url: null,
            },
            request: {
                request_id: "0194a2006",
                service_type: "partnership",
                status: "approved",
                files: [
                    { file_id: "f6a", filename: "company_profile.pdf", content_type: "application/pdf", size: 1750000 },
                ],
            },
            review: null,
        },
        {
            type: "request",
            id: "req_7",
            created_at: "2026-10-31T09:15:00Z",
            user: {
                hash_id: "0194f1009",
                first_name: "Layla",
                last_name: "Ahmed",
                company_name: "Prime Solutions",
                email: "layla@primesolutions.com",
                phone: "+965 54443322",
                avatar_url: null,
            },
            request: {
                request_id: "0194a2007",
                service_type: "feasibility study",
                status: "rejected",
                files: [
                    { file_id: "f7a", filename: "company_profile.pdf", content_type: "application/pdf", size: 2000000 },
                    { file_id: "f7b", filename: "commercial_registration.pdf", content_type: "application/pdf", size: 920000 },
                    { file_id: "f7c", filename: "business_license.pdf", content_type: "application/pdf", size: 1050000 },
                    { file_id: "f7d", filename: "tax_certificate.pdf", content_type: "application/pdf", size: 820000 },
                    { file_id: "f7e", filename: "financial_statement.pdf", content_type: "application/pdf", size: 2600000 },
                    { file_id: "f7f", filename: "operational_plan.pdf", content_type: "application/pdf", size: 1700000 },
                    { file_id: "f7g", filename: "team_structure.pdf", content_type: "application/pdf", size: 880000 },
                    { file_id: "f7h", filename: "previous_projects.pdf", content_type: "application/pdf", size: 2950000 },
                ],
            },
            review: null,
        },
        ...Array.from({ length: 15 }, (_, index) => {
            const extraUsers = [
                {
                    hash_id: "0190a1b2c3d47e8f9a0b1c2d3e4f5a6b",
                    company_name: "Mobarak Trading",
                    email: "info@mobarak-trading.com",
                    phone: "+965 51234567",
                    avatar_url: "https://i.pravatar.cc/80?img=12",
                },
                {
                    hash_id: "0190a1b2c3d57a1b2c3d4e5f6a7b8c9d",
                    company_name: "Moon Logistics",
                    email: "ops@moonlogistics.kw",
                    phone: null,
                    avatar_url: null,
                },
                {
                    hash_id: "0190a1b2c3d67b2c3d4e5f6a7b8c9d0e",
                    company_name: "Al Mohannad Consulting",
                    email: "contact@mohannad.co",
                    phone: "+965 62345678",
                    avatar_url: null,
                },
                {
                    hash_id: "0190a1b2c3d77c3d4e5f6a7b8c9d0e1f",
                    company_name: "Modern Builders",
                    email: "mona@modernbuilders.com",
                    phone: null,
                    avatar_url: null,
                },
                {
                    hash_id: "0190a1b2c3d87d4e5f6a7b8c9d0e1f2a",
                    company_name: "Gulf Horizon International Engineering & Contracting Co.",
                    email: "procurement.department@gulfhorizon-engineering.com",
                    phone: "+965 93456789",
                    avatar_url: "https://i.pravatar.cc/80?img=47",
                },
                {
                    hash_id: "0190a1b2c3d97e5f6a7b8c9d0e1f2a3b",
                    company_name: "Delta Trading",
                    email: "ahmed@deltatrading.com",
                    phone: "+965 55667788",
                    avatar_url: null,
                },
            ];
            const user = extraUsers[index % extraUsers.length];
            const isRequest = index < 2;

            return {
                type: isRequest ? "request" : "review",
                id: isRequest ? `req_extra_${index}` : `rev_extra_${index}`,
                created_at: new Date(Date.UTC(2026, 10, 6 - index)).toISOString(),
                user: { ...user, hash_id: `test_action_user_${index}` },
                request: isRequest ? {
                    request_id: `0194a2extra${index}`,
                    service_type: index % 2 === 0 ? "partnership" : "feasibility study",
                    status: "pending",
                    files: [],
                } : null,
                review: isRequest ? null : {
                    review_id: `0194b3extra${index}`,
                    stars: (index % 5) + 1,
                    review_text: REVIEW_COMMENTS[index % REVIEW_COMMENTS.length],
                    is_published: index % 2 === 0,
                },
            };
        }),
    ],
    page: 1,
    page_size: 10,
    total: 24,
    total_pages: 3,
    counts: {
        all: 24,
        requests: 9,
        reviews: 15,
    },
};

export async function actionRequired() {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return TEST_ACTION
}



