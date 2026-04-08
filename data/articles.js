const articles = [
    {
        slug: 'mastering-expressjs',
        category: 'Tech Insights',
        date: 'Feb 10, 2026',
        readTime: '7 min read',
        title: {
            en: 'Mastering Express.js: Why I Moved from Flask',
            hi: 'Express.js में महारत: मैंने Flask से क्यों बदलाव किया'
        },
        excerpt: {
            en: 'A practical migration story with structure, speed, and deployment lessons from a real portfolio project.',
            hi: 'एक असली पोर्टफोलियो प्रोजेक्ट से माइग्रेशन की कहानी: बेहतर स्ट्रक्चर, स्पीड और डिप्लॉयमेंट सीखें।'
        },
        coverImage: '/images/a.image.jpg',
        intro: {
            en: 'I rebuilt my portfolio backend from Flask to Express.js to improve developer speed and keep frontend and backend in one JavaScript ecosystem.',
            hi: 'मैंने अपना पोर्टफोलियो बैकएंड Flask से Express.js में बदला ताकि डेवलपमेंट तेज हो और frontend/backend एक ही JavaScript ecosystem में रहें।'
        },
        sections: [
            {
                heading: {
                    en: 'What Changed in Real Project Flow',
                    hi: 'रियल प्रोजेक्ट फ्लो में क्या बदला'
                },
                points: [
                    {
                        en: 'Single-language stack reduced context switching between Python and JavaScript.',
                        hi: 'एक ही भाषा (JavaScript) होने से Python और JavaScript के बीच context switch कम हुआ।'
                    },
                    {
                        en: 'Routing and middleware became simpler for contact form validation and admin pages.',
                        hi: 'Contact form validation और admin pages के लिए routing और middleware ज्यादा सरल हो गए।'
                    },
                    {
                        en: 'SQLite integration stayed lightweight while adding analytics routes.',
                        hi: 'Analytics routes जोड़ते समय भी SQLite integration हल्का और आसान रहा।'
                    }
                ]
            },
            {
                heading: {
                    en: 'Migration Strategy You Can Repeat',
                    hi: 'ऐसी migration strategy जिसे आप भी दोहरा सकते हैं'
                },
                points: [
                    {
                        en: 'Move one route at a time, test each endpoint, then migrate templates.',
                        hi: 'एक-एक route migrate करें, हर endpoint test करें, फिर templates migrate करें।'
                    },
                    {
                        en: 'Keep DB schema stable first, then improve UI and analytics.',
                        hi: 'पहले DB schema stable रखें, फिर UI और analytics में सुधार करें।'
                    },
                    {
                        en: 'Measure response reliability after every refactor.',
                        hi: 'हर refactor के बाद response reliability को मापें।'
                    }
                ]
            }
        ],
        visualization: {
            title: {
                en: 'Before vs After (Project Metrics)',
                hi: 'Before vs After (प्रोजेक्ट मेट्रिक्स)'
            },
            type: 'comparison',
            rows: [
                {
                    label: { en: 'Feature Delivery Speed', hi: 'Feature Delivery Speed' },
                    before: 55,
                    after: 84
                },
                {
                    label: { en: 'Endpoint Clarity', hi: 'Endpoint Clarity' },
                    before: 60,
                    after: 88
                },
                {
                    label: { en: 'Maintenance Comfort', hi: 'Maintenance Comfort' },
                    before: 52,
                    after: 86
                }
            ]
        },
        takeaway: {
            en: 'Express.js worked best for my portfolio because it improved iteration speed without adding heavy complexity.',
            hi: 'मेरे पोर्टफोलियो के लिए Express.js सबसे बेहतर रहा क्योंकि इससे जटिलता बढ़ाए बिना iteration speed बढ़ी।'
        }
    },
    {
        slug: 'future-of-ai-in-web',
        category: 'Future Tech',
        date: 'Feb 5, 2026',
        readTime: '8 min read',
        title: {
            en: 'The Future of AI in Web Development',
            hi: 'वेब डेवलपमेंट में AI का भविष्य'
        },
        excerpt: {
            en: 'How AI assistants, personalization, and analytics are changing real websites today.',
            hi: 'AI assistants, personalization और analytics आज वास्तविक websites को कैसे बदल रहे हैं।'
        },
        coverImage: '/images/ach.img.jpg',
        intro: {
            en: 'AI in web development is moving from hype to practical use: faster coding, smarter UX, and better user support.',
            hi: 'वेब डेवलपमेंट में AI अब hype से practical use की तरफ आ चुका है: तेज coding, smarter UX और बेहतर user support।'
        },
        sections: [
            {
                heading: {
                    en: 'Where AI Is Already Useful',
                    hi: 'जहाँ AI अभी से उपयोगी है'
                },
                points: [
                    {
                        en: 'Content drafting for blogs, FAQs, and product pages.',
                        hi: 'Blogs, FAQs और product pages के लिए content drafting।'
                    },
                    {
                        en: 'User support automation with contextual chatbot flows.',
                        hi: 'Contextual chatbot flows के साथ user support automation।'
                    },
                    {
                        en: 'Behavior analytics to improve conversion and readability.',
                        hi: 'Conversion और readability सुधारने के लिए behavior analytics।'
                    }
                ]
            },
            {
                heading: {
                    en: 'Human + AI Collaboration Model',
                    hi: 'Human + AI collaboration मॉडल'
                },
                points: [
                    {
                        en: 'AI drafts first version; human reviews tone, facts, and trust signals.',
                        hi: 'AI पहला draft बनाता है; human tone, facts और trust signals verify करता है।'
                    },
                    {
                        en: 'AI suggests experiments; human decides business priorities.',
                        hi: 'AI experiments सुझाता है; business priorities इंसान तय करता है।'
                    },
                    {
                        en: 'Best outcomes come from clear prompts plus strong editing.',
                        hi: 'सबसे अच्छे परिणाम clear prompts और strong editing से आते हैं।'
                    }
                ]
            }
        ],
        visualization: {
            title: {
                en: 'AI Impact Areas in Modern Websites',
                hi: 'Modern Websites में AI Impact Areas'
            },
            type: 'distribution',
            rows: [
                {
                    label: { en: 'Content Generation', hi: 'Content Generation' },
                    value: 32
                },
                {
                    label: { en: 'Customer Support', hi: 'Customer Support' },
                    value: 28
                },
                {
                    label: { en: 'Personalization', hi: 'Personalization' },
                    value: 24
                },
                {
                    label: { en: 'Analytics Insights', hi: 'Analytics Insights' },
                    value: 16
                }
            ]
        },
        takeaway: {
            en: 'AI will not replace good developers; it will reward developers who combine technical skill with product understanding.',
            hi: 'AI अच्छे developers को replace नहीं करेगा; यह उन developers को आगे बढ़ाएगा जो technical skill और product understanding को जोड़ते हैं।'
        }
    }
];

function getArticleBySlug(slug) {
    return articles.find((article) => article.slug === slug);
}

module.exports = {
    articles,
    getArticleBySlug
};
