/**
 * Durian Asset Partnership - Main JavaScript
 * Handles language switching, navigation, and form handling
 */

// Bilingual translations (English + Simplified Chinese)
const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.about': 'About Us',
        'nav.project': 'Project',
        'nav.partnership': 'Partnership',
        'nav.contact': 'Contact',
        
        // Hero Section
        'hero.badge': '50-Year Partnership',
        'hero.title': 'Thailand Long-Term Agricultural Land Lease & 50-Year Durian Asset Partnership',
        'hero.feature.trees': '1,500 Monthong Durian Trees',
        'hero.feature.lease': '10–50 Year Lease Structure',
        'hero.feature.inspection': 'On-Site Inspection Required',
        'hero.feature.asset': 'Physical Asset Backed',
        'hero.cta.visit': 'Schedule Site Visit',
        'hero.cta.email': 'Contact via Email',
        'hero.cta.location': 'View Location',
        'hero.bento.trees': 'Durian Trees',
        'hero.bento.years': 'Year Lease',
        'hero.bento.physical': 'Physical Asset',
        
        // Investment Details Section
        'details.title': 'Investment Details',
        'details.pricing.title': 'Pricing',
        'details.pricing.rate': 'Rate',
        'details.pricing.rate.value': '50,000 THB per Rai (starting)',
        'details.pricing.size': 'Land Size',
        'details.pricing.size.value': '40–1,000 Rai',
        'details.pricing.terms': 'Lease Terms',
        'details.pricing.terms.value': '10 / 20 / 30 / 40 / 50 years',
        'details.legal.title': 'Legal Notice',
        'details.legal.description': 'Foreign investors must establish a Thai registered company.',
        'details.documents.title': 'Documents',
        'details.documents.deeds': 'Land Title Deeds available for viewing on-site',
        'details.documents.contract': 'Sample Contract available for review',
        
        // Process Section
        'process.title': 'Investment Process',
        'process.step1.title': 'Initial Consultation',
        'process.step1.description': 'Discuss investment requirements and company registration.',
        'process.step2.title': 'Site Visit',
        'process.step2.description': 'On-site inspection required prior to signing.',
        'process.step3.title': 'Company Setup',
        'process.step3.description': 'Thai registered company establishment.',
        'process.step4.title': 'Contract Review',
        'process.step4.description': 'Sample contract review and negotiation.',
        'process.step5.title': 'Document Verification',
        'process.step5.description': 'Land title deeds verification on-site.',
        'process.step6.title': 'Signing & Registration',
        'process.step6.description': 'Contract signing and Land Department registration.',
        
        // Notices Section
        'notices.title': 'Important Notices',
        'notices.payment.title': 'No Upfront Payment',
        'notices.payment.description': 'No upfront payment required.',
        'notices.visit.title': 'Site Visit Required',
        'notices.visit.description': 'Site visit required prior to signing the contract.',
        
        // Partnership Options
        'partnership.options.title': 'Investment Options',
        'partnership.options.tree.title': 'Buy Durian Trees',
        'partnership.options.tree.description': 'Purchase durian trees from us. Any number of trees.',
        'partnership.options.tree.profit': '50/50 Profit Share',
        'partnership.options.tree.f1': '✓ You own the trees',
        'partnership.options.tree.f2': '✓ We own the land',
        'partnership.options.tree.f3': '✓ Profit split 50/50',
        'partnership.options.tree.f4': '✓ We manage the farm',
        'partnership.options.tree.f5': '✓ Long-term partnership',
        'partnership.options.lease.title': 'Lease Land',
        'partnership.options.lease.description': 'Lease land from us for your own durian plantation.',
        'partnership.options.lease.profit': '100% Your Profit',
        'partnership.options.lease.f1': '✓ 100% profit to your company',
        'partnership.options.lease.f2': '✓ Your company owns production',
        'partnership.options.lease.f3': '✓ Long-term lease agreement',
        'partnership.options.lease.f4': '✓ Thai registered company required',
        'partnership.options.lease.f5': '✓ Full operational control',
        
        // Risk Disclosure
        'risk.title': 'Risk Disclosure',
        'risk.description': 'Agricultural investments carry inherent risks including but not limited to crop failure, market price fluctuations, natural disasters, and regulatory changes. Investors should conduct thorough due diligence and consult with legal and financial advisors before proceeding.',
        'risk.item1': '• Crop yield may vary based on weather conditions',
        'risk.item2': '• Market prices for durian fluctuate seasonally',
        'risk.item3': '• Foreign ownership restrictions apply',
        'risk.item4': '• Legal compliance requirements must be met',
        
        // Features Section
        'features.title': 'Why Invest With Us',
        'features.lease.title': '50-Year Lease',
        'features.lease.description': 'Long-term land lease agreements providing stability and security for your investment.',
        'features.sustainable.title': 'Sustainable Farming',
        'features.sustainable.description': 'Environmentally responsible durian cultivation using modern agricultural techniques.',
        'features.roi.title': 'Strong ROI Potential',
        'features.roi.description': 'Benefit from the growing global demand for premium Thai durian varieties.',
        'features.location.title': 'Prime Location',
        'features.location.description': 'Strategically located orchards in Central, Northeast, and Southern Thailand optimal durian-growing regions.',

        // Climate and Geographical Advantages
        'climate.title': 'Climate and Geographical Advantages',
        'climate.sun.title': 'Year-round Sunlight',
        'climate.sun.desc': 'High solar intensity promotes efficient photosynthesis, leading to rapid plant growth and continuous production.',
        'climate.biodiversity.title': 'Rich Biodiversity',
        'climate.biodiversity.desc': 'Thailand possesses a vast array of native plant species that are naturally resilient to local pests and diseases.',
        'climate.seasons.title': 'Favorable Growing Seasons',
        'climate.seasons.desc': 'Unlike temperate countries, Thailand lacks harsh winters or snow, allowing for farming throughout the year.',
        'climate.soil.title': 'Fertile Soil',
        'climate.soil.desc': 'The Chao Phraya River basin and various alluvial plains across the country provide nutrient-rich soil ideal for major cash crops.',
        'climate.rainfall.title': 'Abundant Rainfall',
        'climate.rainfall.desc': 'Average annual rainfall in many regions is sufficient to support rain-fed agriculture without heavy reliance on artificial irrigation.',
        'climate.topography.title': 'Diverse Topography',
        'climate.topography.desc': 'From low-lying plains for rice to highlands for cold-climate crops, Thailand can grow almost any type of produce.',
        'climate.rotation.title': 'Seasonal Crop Rotation',
        'climate.rotation.desc': 'A wide variety of fruits and vegetables are harvested at different times, ensuring there is never a "hungry season" or food shortage.',

        // Food Security and Survival
        'food.title': 'Food Security and Survival in Times of Crisis',
        'food.security.title': 'National Food Security',
        'food.security.desc': 'Thailand consistently produces far more food than its population consumes, making it a "Kitchen of the World."',
        'food.war.title': 'Survival During War',
        'food.war.desc': 'In the event of global conflict or trade blockades, Thailand will not face starvation because it has its own sources of protein and carbohydrates.',
        'food.sufficiency.title': 'Self-Sufficiency',
        'food.sufficiency.desc': 'The "Sufficiency Economy Philosophy" allows small-scale farmers to remain resilient even when the global economy is unstable.',
        'food.cost.title': 'Low Cost of Living',
        'food.cost.desc': 'During crises, those engaged in agriculture can rely on "backyard gardens" for food, drastically reducing daily expenses.',
        'food.labor.title': 'Labor Resilience',
        'food.labor.desc': 'During urban economic downturns, the agricultural sector acts as a "safety net," absorbing labor back to the countryside.',
        'food.asset.title': 'Real Asset Accumulation',
        'food.asset.desc': 'When currencies fluctuate, food and agricultural produce serve as "tangible assets" with intrinsic value.',

        // Competitive Potential and Global Standing
        'competitive.title': 'Competitive Potential and Global Standing',
        'competitive.wisdom.title': 'Local Wisdom',
        'competitive.wisdom.desc': 'Centuries of inherited farming knowledge provide Thais with unique skills in plant breeding and cultivation techniques.',
        'competitive.location.title': 'Strategic Location',
        'competitive.location.desc': 'Thailand serves as a central hub for agricultural exports within ASEAN and a gateway to the massive Chinese market.',
        'competitive.irrigation.title': 'Developed Irrigation Systems',
        'competitive.irrigation.desc': 'Continuous development of dams and canal networks helps manage water resources systematically.',
        'competitive.processing.title': 'Strong Food Processing Industry',
        'competitive.processing.desc': 'We have a robust secondary industry that transforms raw materials into high-value, packaged food products.',
        'competitive.demand.title': 'Global Market Demand',
        'competitive.demand.desc': 'Thai products like Jasmine rice, durian, and natural rubber are highly sought after worldwide.',
        'competitive.research.title': 'Research and Government Support',
        'competitive.research.desc': 'Dedicated agencies constantly research and develop crop varieties that are resilient to climate change.',
        'competitive.flavor.title': 'Unique Flavor Profiles',
        'competitive.flavor.desc': 'Thailand\'s specific soil and climate conditions give our fruits and rice unique tastes and aromas that are difficult to replicate elsewhere.',

        // Stats Section
        'stats.years': 'Years Partnership',
        'stats.acres': 'Acres of Land',
        'stats.trees': 'Durian Trees',
        'stats.legal': 'Legal Documentation',
        
        // About Preview
        'aboutPreview.title': 'About Our Partnership',
        'aboutPreview.description': 'We offer a unique opportunity to invest in Thailand\'s thriving durian industry through secure land lease agreements and transparent partnership structures.',
        'aboutPreview.list.1': '✓ Legally registered land lease agreements',
        'aboutPreview.list.2': '✓ Transparent profit-sharing model',
        'aboutPreview.list.3': '✓ Professional farm management',
        'aboutPreview.list.4': '✓ Regular progress reports',
        'aboutPreview.cta': 'Learn More',
        'aboutPreview.bento.legal': 'Legal',
        'aboutPreview.bento.premium': 'Premium',
        'aboutPreview.bento.sustainable': 'Sustainable',
        'aboutPreview.bento.transparent': 'Transparent',
        
        // Footer
        'footer.about': 'Your trusted partner for agricultural land investment in Thailand.',
        'footer.quickLinks': 'Quick Links',
        'footer.contact': 'Contact',
        'footer.copyright': '© 2024 Durian Asset Partnership. All rights reserved.',
        
        // About Page
        'about.title': 'About Us',
        'about.subtitle': 'Your Partner in Sustainable Durian Investment',
        'about.overview.title': 'Our Story',
        'about.overview.p1': 'Durian Asset Partnership was established to bridge international investors with premium agricultural opportunities in Thailand\'s thriving durian industry.',
        'about.overview.p2': 'With decades of combined experience in agriculture, land management, and investment facilitation, our team provides a transparent and secure platform for long-term agricultural partnerships.',
        'about.overview.p3': 'We specialize in structuring 50-year land lease agreements that comply with Thai law while providing international partners with clear ownership rights and profit-sharing arrangements.',
        'about.overview.image.alt': 'Our Team',
        'about.bento.experience': 'Decades of Experience',
        'about.bento.agriculture': 'Agriculture',
        'about.bento.investment': 'Investment',
        'about.orchard.title': 'Our Durian Orchards',
        'about.orchard.subtitle': 'Sustainable farming across Thailand\'s prime agricultural regions',
        'about.team.title': 'Meet Our Team',
        'about.team.description': 'Experienced agricultural professionals dedicated to sustainable durian cultivation and investor success.',
        'about.mission.title': 'Our Mission',
        'about.mission.description': 'To create sustainable, mutually beneficial partnerships that promote responsible agricultural development while delivering strong returns to our investors.',
        'about.vision.title': 'Our Vision',
        'about.vision.description': 'To become the leading facilitator of agricultural land partnerships in Southeast Asia, known for transparency, sustainability, and long-term value creation.',
        'about.values.title': 'Our Core Values',
        'about.values.transparency.title': 'Transparency',
        'about.values.transparency.description': 'Clear documentation, open communication, and honest reporting at every stage.',
        'about.values.integrity.title': 'Integrity',
        'about.values.integrity.description': 'Ethical business practices and compliance with all legal requirements.',
        'about.values.sustainability.title': 'Sustainability',
        'about.values.sustainability.description': 'Environmentally responsible farming that preserves land for future generations.',
        'about.values.partnership.title': 'Partnership',
        'about.values.partnership.description': 'Treating every investor as a long-term partner with shared interests.',
        'about.legal.title': 'Legal Compliance',
        'about.legal.description': 'All our partnerships are structured in full compliance with Thai land lease laws. Foreign investors can legally lease agricultural land for up to 30 years with renewal options, effectively providing 50-year partnership terms through properly documented agreements.',
        'about.legal.list.1': '✓ Registered land lease agreements with Land Department',
        'about.legal.list.2': '✓ Notarized partnership contracts',
        'about.legal.list.3': '✓ Clear profit-sharing terms',
        'about.legal.list.4': '✓ Dispute resolution mechanisms',
        'about.legal.list.5': '✓ Regular legal compliance reviews',
        
        // Project Page
        'project.title': 'Project Details',
        'project.subtitle': 'Premium Durian Orchards Across Thailand - North, Central, Northeast, South, West',
        'project.overview.title': 'Project Overview',
        'project.overview.description': 'Our durian plantation is located in the heart of Southern Thailand\'s premier durian-growing region, where optimal climate conditions and rich soil produce some of the world\'s finest durian varieties.',
        'project.overview.location.title': 'Location',
        'project.overview.location.text': 'Southern Thailand (Chanthaburi/Rayong region)',
        'project.overview.location.regions': 'Orchard Across Thailand - North, Central, Northeast, South, West',
        'project.overview.size.title': 'Land Size',
        'project.overview.size.text': '100+ acres of prime agricultural land',
        'project.overview.trees.title': 'Durian Trees',
        'project.overview.trees.text': '2,000+ mature and young trees',
        'project.overview.partnership.title': 'Partnership Term',
        'project.overview.partnership.text': '50-year lease agreement',
        'project.varieties.title': 'Durian Varieties',
        'project.varieties.monthong.title': 'Monthong (Golden Pillow)',
        'project.varieties.monthong.description': 'The most popular Thai durian variety, known for its sweet, creamy flesh and mild aroma. Highly demanded in domestic and export markets.',
        'project.varieties.monthong.f1': '✓ High yield production',
        'project.varieties.monthong.f2': '✓ Long shelf life',
        'project.varieties.monthong.f3': '✓ Premium market price',
        'project.varieties.chanee.title': 'Chanee (Gibbon)',
        'project.varieties.chanee.description': 'A traditional variety with intense flavor and strong aroma. Preferred by durian connoisseurs for its rich, complex taste.',
        'project.varieties.chanee.f1': '✓ Intense flavor profile',
        'project.varieties.chanee.f2': '✓ Loyal customer base',
        'project.varieties.chanee.f3': '✓ Heritage variety',
        'project.varieties.premium.title': 'Premium Varieties',
        'project.varieties.premium.description': 'Including Kan Yao, Kradum, and other specialty varieties that command premium prices in luxury markets.',
        'project.varieties.premium.f1': '✓ Ultra-premium pricing',
        'project.varieties.premium.f2': '✓ Limited production',
        'project.varieties.premium.f3': '✓ Export quality',
        'project.cultivation.title': 'Cultivation Process',
        'project.cultivation.step1.title': 'Land Preparation',
        'project.cultivation.step1.description': 'Soil testing, drainage systems, and organic matter enrichment.',
        'project.cultivation.step2.title': 'Planting',
        'project.cultivation.step2.description': 'Grafted saplings from certified nurseries, optimal spacing.',
        'project.cultivation.step3.title': 'Care & Maintenance',
        'project.cultivation.step3.description': 'Regular pruning, organic fertilization, pest management.',
        'project.cultivation.step4.title': 'Harvest',
        'project.cultivation.step4.description': 'Careful hand-picking at optimal maturity, quality sorting.',
        'project.infrastructure.title': 'Farm Infrastructure',
        'project.infrastructure.irrigation.title': 'Irrigation System',
        'project.infrastructure.irrigation.description': 'Modern drip irrigation ensuring optimal water distribution.',
        'project.infrastructure.access.title': 'Access Roads',
        'project.infrastructure.access.description': 'Internal roads for easy orchard access and harvest transport.',
        'project.infrastructure.storage.title': 'Storage Facilities',
        'project.infrastructure.storage.description': 'Climate-controlled storage for post-harvest handling.',
        'project.infrastructure.security.title': 'Security',
        'project.infrastructure.security.description': 'Fenced perimeter and 24/7 monitoring for crop protection.',

        // Project Regions
        'project.regions.title': 'Durian Cultivation Regions in Thailand',
        'project.regions.north.title': 'Northern Thailand',
        'project.regions.north.desc': 'Cool climate, mountainous terrain',
        'project.regions.central.title': 'Central Thailand',
        'project.regions.central.desc': 'Fertile plains, river basins',
        'project.regions.northeast.title': 'Northeastern Thailand',
        'project.regions.northeast.desc': 'Korat Plateau, unique soil',
        'project.regions.south.title': 'Southern Thailand',
        'project.regions.south.desc': 'Humid tropical climate, premium quality',
        'project.regions.east.title': 'Eastern Thailand',
        'project.regions.east.desc': 'Coastal plains, high production',
        'project.regions.west.title': 'Western Thailand',
        'project.regions.west.desc': 'River valleys, fertile soil',
        'project.overview.paragraph2': 'Our durian plantation is located in the heart of Southern Thailand\'s premier durian-growing region, where optimal climate conditions and rich soil produce some of the world\'s finest durian varieties.',

        // Partnership Page
        'partnership.title': 'Partnership Model',
        'partnership.subtitle': 'Transparent, Secure, and Mutually Beneficial',
        'partnership.structure.title': 'Partnership Structure',
        'partnership.structure.description': 'Our partnership model is designed to provide international investors with secure, long-term participation in Thailand\'s durian industry while fully complying with Thai land ownership laws.',
        'partnership.structure.box1.title': 'Land Owner',
        'partnership.structure.box1.text': 'Thai landowner provides land',
        'partnership.structure.box2.title': 'Lease Agreement',
        'partnership.structure.box2.text': '30+20 year registered lease',
        'partnership.structure.box3.title': 'Partnership Entity',
        'partnership.structure.box3.text': 'Joint management structure',
        'partnership.structure.box4.title': 'Investor',
        'partnership.structure.box4.text': 'Profit share & rights',
        'partnership.tiers.title': 'Investment Tiers',
        'partnership.tiers.basic.title': 'Basic Partnership',
        'partnership.tiers.basic.description': 'Entry-level investment with standard profit sharing',
        'partnership.tiers.basic.f1': '✓ 5% profit share',
        'partnership.tiers.basic.f2': '✓ Annual reports',
        'partnership.tiers.basic.f3': '✓ 50-year term',
        'partnership.tiers.basic.f4': '✓ Legal documentation',
        'partnership.tiers.standard.badge': 'Most Popular',
        'partnership.tiers.standard.title': 'Standard Partnership',
        'partnership.tiers.standard.description': 'Balanced investment with enhanced benefits',
        'partnership.tiers.standard.f1': '✓ 8% profit share',
        'partnership.tiers.standard.f2': '✓ Quarterly reports',
        'partnership.tiers.standard.f3': '✓ Site visit rights',
        'partnership.tiers.standard.f4': '✓ Priority harvest allocation',
        'partnership.tiers.standard.f5': '✓ 50-year term',
        'partnership.tiers.premium.title': 'Premium Partnership',
        'partnership.tiers.premium.description': 'Premium investment with maximum benefits',
        'partnership.tiers.premium.f1': '✓ 12% profit share',
        'partnership.tiers.premium.f2': '✓ Monthly reports',
        'partnership.tiers.premium.f3': '✓ Named orchard section',
        'partnership.tiers.premium.f4': '✓ Direct harvest access',
        'partnership.tiers.premium.f5': '✓ Management consultation',
        'partnership.tiers.premium.f6': '✓ 50-year term',
        'partnership.tiers.cta': 'Contact for Details',
        'partnership.profit.title': 'Profit Distribution',
        'partnership.profit.description': 'Profits from durian sales are distributed annually after deducting operational costs, maintenance, and reinvestment reserves.',
        'partnership.profit.bar1': 'Investors (50%)',
        'partnership.profit.bar1.short': 'Investors',
        'partnership.profit.bar2': 'Operations (35%)',
        'partnership.profit.bar2.short': 'Operations',
        'partnership.profit.bar3': 'Reserve Fund (15%)',
        'partnership.profit.bar3.short': 'Reserve Fund',
        'partnership.profit.notes.title': 'Distribution Timeline',
        'partnership.profit.notes.li1': '• Harvest season: March - August',
        'partnership.profit.notes.li2': '• Financial reconciliation: September',
        'partnership.profit.notes.li3': '• Profit distribution: October - November',
        'partnership.harvest.title': 'Premium Durian Harvest',
        'partnership.harvest.subtitle': 'High-quality Monthong durians ready for harvest',
        'partnership.legal.title': 'Legal Framework',
        'partnership.legal.lease.title': 'Land Lease Agreement',
        'partnership.legal.lease.description': 'Registered 30-year lease with 20-year renewal option, filed with the Thai Land Department.',
        'partnership.legal.contract.title': 'Partnership Contract',
        'partnership.legal.contract.description': 'Notarized agreement detailing profit sharing, rights, and obligations of all parties.',
        'partnership.legal.dispute.title': 'Dispute Resolution',
        'partnership.legal.dispute.description': 'Clear arbitration procedures and governing law specified in all contracts.',
        'partnership.legal.compliance.title': 'Compliance',
        'partnership.legal.compliance.description': 'Regular legal reviews ensuring ongoing compliance with Thai regulations.',
        'partnership.faq.title': 'Frequently Asked Questions',
        'partnership.faq.q1': 'Can foreigners legally lease land in Thailand?',
        'partnership.faq.a1': 'Yes, foreigners can lease land for up to 30 years under Thai law, with renewal options. Our 50-year partnership structure uses initial 30-year registered leases with pre-agreed 20-year renewal terms.',
        'partnership.faq.q2': 'How are profits calculated and distributed?',
        'partnership.faq.a2': 'Profits are calculated after deducting all operational costs, maintenance, and reserve funds. Distribution occurs annually after harvest season, with detailed financial reports provided to all partners.',
        'partnership.faq.q3': 'What happens if I want to exit the partnership?',
        'partnership.faq.a3': 'Partnership shares can be transferred to approved buyers subject to contract terms. We assist in finding replacement partners to ensure continuity.',
        'partnership.faq.q4': 'Are there additional costs beyond the initial investment?',
        'partnership.faq.a4': 'No, all operational costs are deducted from gross revenue before profit distribution. Your initial investment is the only capital required.',
        
        // Contact Page
        'contact.title': 'Contact Us',
        'contact.subtitle': 'Get in Touch About Investment Opportunities',
        'contact.info.title': 'Contact Information',
        'contact.info.description': 'Have questions about our durian partnership opportunities? We\'re here to help you understand our investment model and answer any questions.',
        'contact.info.location.title': 'Location',
        'contact.info.location.text': 'Central Thailand, Northeast Thailand, Southern Thailand',
        'contact.info.email.title': 'Email',
        'contact.info.phone.title': 'Phone',
        'contact.info.hours.title': 'Business Hours',
        'contact.info.hours.text': 'Monday - Friday<br>9:00 AM - 6:00 PM (GMT+7)',
        'contact.info.wechat.title': 'WeChat',
        'contact.info.languages.title': 'Languages Supported',
        'contact.info.languages.text': 'English, 中文 (Chinese), ภาษาไทย (Thai)',
        'contact.form.title': 'Send Us a Message',
        'contact.form.name': 'Full Name',
        'contact.form.email': 'Email Address',
        'contact.form.phone': 'Phone Number',
        'contact.form.interest': 'Area of Interest',
        'contact.form.interest.select': 'Select an option',
        'contact.form.interest.general': 'General Inquiry',
        'contact.form.message': 'Message',
        'contact.form.submit': 'Send Message',
        'contact.form.success.title': 'Thank You!',
        'contact.form.success.message': 'Your message has been sent. We\'ll get back to you within 2 business days.',
        'contact.location.title': 'Project Location',
        'contact.location.text': 'All Regions of Thailand - Premium Durian Growing Areas Across the Country',
        'contact.location.note': 'Exact location provided to serious investors'
    },
    
    zh: {
        // Navigation
        'nav.home': '首页',
        'nav.about': '关于我们',
        'nav.project': '项目详情',
        'nav.partnership': '合作模式',
        'nav.contact': '联系方式',
        
        // Hero Section
        'hero.badge': '50 年合作伙伴关系',
        'hero.title': '泰国长期农业土地租赁与 50 年榴莲资产合作伙伴关系',
        'hero.feature.trees': '1,500 棵金枕头榴莲树',
        'hero.feature.lease': '10-50 年租赁结构',
        'hero.feature.inspection': '需要现场检查',
        'hero.feature.asset': '实物资产支持',
        'hero.cta.visit': '安排现场访问',
        'hero.cta.email': '通过电子邮件联系',
        'hero.cta.location': '查看位置',
        'hero.bento.trees': '榴莲树',
        'hero.bento.years': '年租赁',
        'hero.bento.physical': '实物资产',
        
        // Investment Details Section
        'details.title': '投资详情',
        'details.pricing.title': '价格',
        'details.pricing.rate': '价格',
        'details.pricing.rate.value': '50,000 泰铢/莱（起）',
        'details.pricing.size': '土地面积',
        'details.pricing.size.value': '40-1,000 莱',
        'details.pricing.terms': '租赁期限',
        'details.pricing.terms.value': '10 / 20 / 30 / 40 / 50 年',
        'details.legal.title': '法律通知',
        'details.legal.description': '外国投资者必须成立泰国注册公司。',
        'details.documents.title': '文件',
        'details.documents.deeds': '土地所有权契据可在现场查看',
        'details.documents.contract': '样本合同可供审查',
        
        // Process Section
        'process.title': '投资流程',
        'process.step1.title': '初步咨询',
        'process.step1.description': '讨论投资要求和公司注册。',
        'process.step2.title': '现场访问',
        'process.step2.description': '签约前需要进行现场检查。',
        'process.step3.title': '公司设立',
        'process.step3.description': '泰国注册公司成立。',
        'process.step4.title': '合同审查',
        'process.step4.description': '样本合同审查和谈判。',
        'process.step5.title': '文件验证',
        'process.step5.description': '现场验证土地所有权契据。',
        'process.step6.title': '签约和注册',
        'process.step6.description': '合同签署和土地厅注册。',
        
        // Notices Section
        'notices.title': '重要通知',
        'notices.payment.title': '无需预付款',
        'notices.payment.description': '无需预付款。',
        'notices.visit.title': '需要现场访问',
        'notices.visit.description': '签署合同前需要进行现场访问。',
        
        // Partnership Options
        'partnership.options.title': '投资选择',
        'partnership.options.tree.title': '购买榴莲树',
        'partnership.options.tree.description': '从我们这里购买榴莲树。无论多少棵都可以。',
        'partnership.options.tree.profit': '50/50 利润分成',
        'partnership.options.tree.f1': '✓ 您拥有树木',
        'partnership.options.tree.f2': '✓ 我们拥有土地',
        'partnership.options.tree.f3': '✓ 利润 50/50 分成',
        'partnership.options.tree.f4': '✓ 我们管理农场',
        'partnership.options.tree.f5': '✓ 长期合作伙伴关系',
        'partnership.options.lease.title': '租赁土地',
        'partnership.options.lease.description': '从我们这里租赁土地用于您自己的榴莲种植园。',
        'partnership.options.lease.profit': '100% 您的利润',
        'partnership.options.lease.f1': '✓ 100% 利润归您的公司',
        'partnership.options.lease.f2': '✓ 您的公司拥有生产',
        'partnership.options.lease.f3': '✓ 长期租赁协议',
        'partnership.options.lease.f4': '✓ 需要泰国注册公司',
        'partnership.options.lease.f5': '✓ 完全运营控制权',
        
        // Risk Disclosure
        'risk.title': '风险披露',
        'risk.description': '农业投资存在固有风险，包括但不限于作物歉收、市场价格波动、自然灾害和监管变化。投资者应进行彻底的尽职调查，并在进行之前咨询法律和财务顾问。',
        'risk.item1': '• 作物产量可能因天气条件而异',
        'risk.item2': '• 榴莲市场价格季节性波动',
        'risk.item3': '• 外国所有权限制适用',
        'risk.item4': '• 必须满足法律合规要求',
        
        // Features Section
        'features.title': '为什么选择我们',
        'features.lease.title': '50 年租期',
        'features.lease.description': '长期土地租赁协议，为您的投资提供稳定性和安全保障。',
        'features.sustainable.title': '可持续种植',
        'features.sustainable.description': '采用现代农业技术，进行环境友好型的榴莲种植。',
        'features.roi.title': '强劲的投资回报潜力',
        'features.roi.description': '受益于全球对优质泰国榴莲品种日益增长的需求。',
        'features.location.title': '优越的地理位置',
        'features.location.description': '果园位于泰国中部、东北部和南部最适宜榴莲生长的黄金产区。',

        // Climate and Geographical Advantages
        'climate.title': '气候和地理优势',
        'climate.sun.title': '全年阳光充足',
        'climate.sun.desc': '高太阳辐射强度促进有效的光合作用，导致植物快速生长和持续生产。',
        'climate.biodiversity.title': '丰富的生物多样性',
        'climate.biodiversity.desc': '泰国拥有大量的本地植物物种，它们天生对当地病虫害具有抵抗力。',
        'climate.seasons.title': '适宜的生长季节',
        'climate.seasons.desc': '与温带国家不同，泰国没有严冬或降雪，全年都可以进行农业种植。',
        'climate.soil.title': '肥沃的土壤',
        'climate.soil.desc': '湄南河流域和全国各地的冲积平原提供了富含养分的土壤，非常适合主要经济作物。',
        'climate.rainfall.title': '充沛的降雨量',
        'climate.rainfall.desc': '许多地区的年平均降雨量足以支持雨养农业，无需严重依赖人工灌溉。',
        'climate.topography.title': '多样化的地形',
        'climate.topography.desc': '从低洼的水稻平原到高地的气候作物，泰国几乎可以种植任何类型的农产品。',
        'climate.rotation.title': '季节性作物轮作',
        'climate.rotation.desc': '各种水果和蔬菜在不同时间收获，确保永远不会出现"饥荒季节"或粮食短缺。',

        // Food Security and Survival
        'food.title': '粮食安全和危机时期的生存',
        'food.security.title': '国家粮食安全',
        'food.security.desc': '泰国的粮食产量一直远远超过人口消费量，使其成为"世界厨房"。',
        'food.war.title': '战争时期的生存',
        'food.war.desc': '在发生全球冲突或贸易封锁的情况下，泰国不会面临饥饿，因为它有自己的蛋白质和碳水化合物来源。',
        'food.sufficiency.title': '自给自足',
        'food.sufficiency.desc': '"充足经济理念"使小规模农民即使在全球经济不稳定时也能保持韧性。',
        'food.cost.title': '低生活成本',
        'food.cost.desc': '在危机期间，从事农业的人可以依靠"后院菜园"获取食物，大幅减少日常开支。',
        'food.labor.title': '劳动力韧性',
        'food.labor.desc': '在城市经济低迷期间，农业部门充当"安全网"，吸收劳动力回到农村。',
        'food.asset.title': '实物资产积累',
        'food.asset.desc': '当货币波动时，粮食和农产品作为具有内在价值的"有形资产"。',

        // Competitive Potential and Global Standing
        'competitive.title': '竞争潜力和全球地位',
        'competitive.wisdom.title': '本土智慧',
        'competitive.wisdom.desc': '几个世纪传承下来的农业知识为泰国人提供了独特的植物育种和种植技术技能。',
        'competitive.location.title': '战略位置',
        'competitive.location.desc': '泰国是东盟内部农产品出口的中心枢纽，也是进入庞大中国市场的门户。',
        'competitive.irrigation.title': '发达的灌溉系统',
        'competitive.irrigation.desc': '水坝和运河网络的持续发展有助于系统地管理水资源。',
        'competitive.processing.title': '强大的食品加工产业',
        'competitive.processing.desc': '我们拥有强大的二次产业，将原材料转化为高价值的包装食品。',
        'competitive.demand.title': '全球市场需求',
        'competitive.demand.desc': '泰国产品如茉莉香米、榴莲和天然橡胶在世界各地都很受欢迎。',
        'competitive.research.title': '研究和政府支持',
        'competitive.research.desc': '专门机构不断研究和开发对气候变化具有抵抗力的作物品种。',
        'competitive.flavor.title': '独特的风味特征',
        'competitive.flavor.desc': '泰国特有的土壤和气候条件赋予我们的水果和大米独特的口味和香气，这是其他地方难以复制的。',

        // Stats Section
        'stats.years': '年合作期',
        'stats.acres': '英亩土地',
        'stats.trees': '榴莲树',
        'stats.legal': '法律文件齐全',
        
        // About Preview
        'aboutPreview.title': '关于我们的合作',
        'aboutPreview.description': '我们提供独特的投资机会，让您通过安全的土地租赁协议和透明的合作结构，投资泰国蓬勃发展的榴莲产业。',
        'aboutPreview.list.1': '✓ 合法注册的土地租赁协议',
        'aboutPreview.list.2': '✓ 透明的利润分成模式',
        'aboutPreview.list.3': '✓ 专业农场管理',
        'aboutPreview.list.4': '✓ 定期进度报告',
        'aboutPreview.cta': '了解更多',
        'aboutPreview.bento.legal': '法律',
        'aboutPreview.bento.premium': '优质',
        'aboutPreview.bento.sustainable': '可持续',
        'aboutPreview.bento.transparent': '透明',
        
        // Footer
        'footer.about': '您在泰国农业土地投资的可靠合作伙伴。',
        'footer.quickLinks': '快速链接',
        'footer.contact': '联系方式',
        'footer.copyright': '© 2024 Durian Asset Partnership. 保留所有权利.',
        
        // About Page
        'about.title': '关于我们',
        'about.subtitle': '您可持续榴莲投资的合作伙伴',
        'about.overview.title': '我们的故事',
        'about.overview.p1': 'Durian Asset Partnership 成立的目的是将国际投资者与泰国蓬勃发展的榴莲产业中的优质农业机会联系起来。',
        'about.overview.p2': '我们的团队在农业、土地管理和投资促进方面拥有数十年的综合经验，为长期农业合作伙伴关系提供透明和安全的平台。',
        'about.overview.p3': '我们专注于构建符合泰国法律的 50 年土地租赁协议，同时为国际合作伙伴提供清晰的所有权和利润分成安排。',
        'about.overview.image.alt': '我们的团队',
        'about.bento.experience': '数十年经验',
        'about.bento.agriculture': '农业',
        'about.bento.investment': '投资',
        'about.orchard.title': '我们的榴莲园',
        'about.orchard.subtitle': '在泰国优质农业区的可持续种植',
        'about.team.title': '认识我们的团队',
        'about.team.description': '经验丰富的农业专业人士，致力于可持续榴莲种植和投资者成功。',
        'about.mission.title': '我们的使命',
        'about.mission.description': '创建可持续、互惠互利的合作伙伴关系，促进负责任的农业发展，同时为投资者带来丰厚回报。',
        'about.vision.title': '我们的愿景',
        'about.vision.description': '成为东南亚领先的农业土地合作促进者，以透明度、可持续性和长期价值创造而闻名。',
        'about.values.title': '我们的核心价值观',
        'about.values.transparency.title': '透明',
        'about.values.transparency.description': '每个阶段都有清晰的文档、开放的沟通和诚实的报告。',
        'about.values.integrity.title': '诚信',
        'about.values.integrity.description': '道德的商业实践，遵守所有法律要求。',
        'about.values.sustainability.title': '可持续性',
        'about.values.sustainability.description': '环境负责任的耕作，为后代保护土地。',
        'about.values.partnership.title': '合作伙伴关系',
        'about.values.partnership.description': '将每位投资者视为具有共同利益的长期合作伙伴。',
        'about.legal.title': '法律合规',
        'about.legal.description': '我们所有的合作伙伴关系都完全符合泰国土地租赁法。外国投资者可以合法租赁农业土地长达 30 年，并有续约选择，通过适当记录在案的协议，有效地提供 50 年的合作伙伴关系条款。',
        'about.legal.list.1': '✓ 在土地厅注册的土地租赁协议',
        'about.legal.list.2': '✓ 公证的合作伙伴合同',
        'about.legal.list.3': '✓ 清晰的利润分成条款',
        'about.legal.list.4': '✓ 争议解决机制',
        'about.legal.list.5': '✓ 定期法律合规审查',
        
        // Project Page
        'project.title': '项目详情',
        'project.subtitle': '泰国全境优质榴莲园 - 北部、中部、东北部、南部、西部',
        'project.overview.title': '项目概述',
        'project.overview.description': '我们的榴莲种植园位于泰国南部首要榴莲种植区的中心地带，那里 optimal 的气候条件和肥沃的土壤生产出世界上最优质的榴莲品种。',
        'project.overview.location.title': '位置',
        'project.overview.location.text': '泰国南部（尖竹汶府/罗勇府地区）',
        'project.overview.location.regions': '泰国全境榴莲园 - 北部、中部、东北部、南部、西部',
        'project.overview.size.title': '土地面积',
        'project.overview.size.text': '100+ 英亩优质农业用地',
        'project.overview.trees.title': '榴莲树',
        'project.overview.trees.text': '2,000+ 成熟和幼树',
        'project.overview.partnership.title': '合作期限',
        'project.overview.partnership.text': '50 年租赁协议',
        'project.varieties.title': '榴莲品种',
        'project.varieties.monthong.title': '金枕头 (Monthong)',
        'project.varieties.monthong.description': '最受欢迎的泰国榴莲品种，以其甜美、奶油般的果肉和温和的香气而闻名。在国内和出口市场需求量很大。',
        'project.varieties.monthong.f1': '✓ 高产',
        'project.varieties.monthong.f2': '✓ 保质期长',
        'project.varieties.monthong.f3': '✓ 优质市场价格',
        'project.varieties.chanee.title': '青尼 (Chanee)',
        'project.varieties.chanee.description': '传统品种，味道浓郁，香气浓郁。因其丰富、复杂的口感而受到榴莲鉴赏家的青睐。',
        'project.varieties.chanee.f1': '✓ 浓郁的风味',
        'project.varieties.chanee.f2': '✓ 忠实的客户群',
        'project.varieties.chanee.f3': '✓ 传统品种',
        'project.varieties.premium.title': '优质品种',
        'project.varieties.premium.description': '包括干尧、甲仑和其他 specialty 品种，在 luxury 市场上价格很高。',
        'project.varieties.premium.f1': '✓ 超高端定价',
        'project.varieties.premium.f2': '✓ 限量生产',
        'project.varieties.premium.f3': '✓ 出口品质',
        'project.cultivation.title': '种植流程',
        'project.cultivation.step1.title': '土地准备',
        'project.cultivation.step1.description': '土壤测试、排水系统和有机质改良。',
        'project.cultivation.step2.title': '种植',
        'project.cultivation.step2.description': '来自认证苗圃的嫁接苗，最佳间距。',
        'project.cultivation.step3.title': '护理与维护',
        'project.cultivation.step3.description': '定期修剪、有机施肥、害虫管理。',
        'project.cultivation.step4.title': '收获',
        'project.cultivation.step4.description': '在最佳成熟度时手工采摘，质量分级。',
        'project.infrastructure.title': '农场基础设施',
        'project.infrastructure.irrigation.title': '灌溉系统',
        'project.infrastructure.irrigation.description': '现代滴灌系统，确保 optimal 的水分配。',
        'project.infrastructure.access.title': '道路',
        'project.infrastructure.access.description': '内部道路，方便进入果园和运输收获。',
        'project.infrastructure.storage.title': '储存设施',
        'project.infrastructure.storage.description': '温控储存，用于收获后处理。',
        'project.infrastructure.security.title': '安全',
        'project.infrastructure.security.description': '围栏周边和 24/7 监控，保护作物。',

        // Project Regions
        'project.regions.title': '泰国榴莲种植区域',
        'project.regions.north.title': '泰国北部',
        'project.regions.north.desc': '气候凉爽，山区地形',
        'project.regions.central.title': '泰国中部',
        'project.regions.central.desc': '肥沃平原，河流流域',
        'project.regions.northeast.title': '泰国东北部',
        'project.regions.northeast.desc': '呵叻高原，独特土壤',
        'project.regions.south.title': '泰国南部',
        'project.regions.south.desc': '热带湿润气候，优质品质',
        'project.regions.east.title': '泰国东部',
        'project.regions.east.desc': '沿海平原，高产量',
        'project.regions.west.title': '泰国西部',
        'project.regions.west.desc': '河谷地带，肥沃土壤',
        'project.overview.description': '榴莲可以在泰国的所有地区成功种植。每个地区都提供独特的气候条件，有助于榴莲的独特特性。',
        'project.overview.paragraph2': '我们的榴莲种植园位于泰国南部首要榴莲种植区的中心地带，那里 optimal 的气候条件和肥沃的土壤生产出世界上最优质的榴莲品种。',

        // Partnership Page
        'partnership.title': '合作模式',
        'partnership.subtitle': '透明、安全、互惠互利',
        'partnership.structure.title': '合作结构',
        'partnership.structure.description': '我们的合作模式旨在为国际投资者提供安全、长期参与泰国榴莲产业的机会，同时完全遵守泰国土地所有权法律。',
        'partnership.structure.box1.title': '土地所有者',
        'partnership.structure.box1.text': '泰国土地所有者提供土地',
        'partnership.structure.box2.title': '租赁协议',
        'partnership.structure.box2.text': '30+20 年注册租赁',
        'partnership.structure.box3.title': '合作实体',
        'partnership.structure.box3.text': '联合管理结构',
        'partnership.structure.box4.title': '投资者',
        'partnership.structure.box4.text': '利润分成和权利',
        'partnership.tiers.title': '投资等级',
        'partnership.tiers.basic.title': '基础合作',
        'partnership.tiers.basic.description': '入门级投资，标准利润分成',
        'partnership.tiers.basic.f1': '✓ 5% 利润分成',
        'partnership.tiers.basic.f2': '✓ 年度报告',
        'partnership.tiers.basic.f3': '✓ 50 年期限',
        'partnership.tiers.basic.f4': '✓ 法律文件',
        'partnership.tiers.standard.badge': '最受欢迎',
        'partnership.tiers.standard.title': '标准合作',
        'partnership.tiers.standard.description': '平衡投资，增强福利',
        'partnership.tiers.standard.f1': '✓ 8% 利润分成',
        'partnership.tiers.standard.f2': '✓ 季度报告',
        'partnership.tiers.standard.f3': '✓ 实地考察权',
        'partnership.tiers.standard.f4': '✓ 优先收获分配',
        'partnership.tiers.standard.f5': '✓ 50 年期限',
        'partnership.tiers.premium.title': '高级合作',
        'partnership.tiers.premium.description': '高级投资，最大福利',
        'partnership.tiers.premium.f1': '✓ 12% 利润分成',
        'partnership.tiers.premium.f2': '✓ 月度报告',
        'partnership.tiers.premium.f3': '✓ 命名果园区域',
        'partnership.tiers.premium.f4': '✓ 直接收获 access',
        'partnership.tiers.premium.f5': '✓ 管理咨询',
        'partnership.tiers.premium.f6': '✓ 50 年期限',
        'partnership.tiers.cta': '联系了解详情',
        'partnership.profit.title': '利润分配',
        'partnership.profit.description': '榴莲销售利润在扣除运营成本、维护和再投资储备后每年分配。',
        'partnership.profit.bar1': '投资者 (50%)',
        'partnership.profit.bar1.short': '投资者',
        'partnership.profit.bar2': '运营 (35%)',
        'partnership.profit.bar2.short': '运营',
        'partnership.profit.bar3': '储备基金 (15%)',
        'partnership.profit.bar3.short': '储备基金',
        'partnership.profit.notes.title': '分配时间表',
        'partnership.profit.notes.li1': '• 收获季节：3 月 - 8 月',
        'partnership.profit.notes.li2': '• 财务结算：9 月',
        'partnership.profit.notes.li3': '• 利润分配：10 月 - 11 月',
        'partnership.harvest.title': '优质榴莲收获',
        'partnership.harvest.subtitle': '高品质的金枕头榴莲准备收获',
        'partnership.legal.title': '法律框架',
        'partnership.legal.lease.title': '土地租赁协议',
        'partnership.legal.lease.description': '注册 30 年租赁，20 年续约选择，已在泰国土地厅备案。',
        'partnership.legal.contract.title': '合作合同',
        'partnership.legal.contract.description': '公证协议，详细说明所有各方的利润分成、权利和义务。',
        'partnership.legal.dispute.title': '争议解决',
        'partnership.legal.dispute.description': '所有合同中均规定了清晰的仲裁程序和管辖法律。',
        'partnership.legal.compliance.title': '合规',
        'partnership.legal.compliance.description': '定期法律审查，确保持续符合泰国法规。',
        'partnership.faq.title': '常见问题',
        'partnership.faq.q1': '外国人可以在泰国合法租赁土地吗？',
        'partnership.faq.a1': '是的，根据泰国法律，外国人可以租赁土地长达 30 年，并有续约选择。我们的 50 年合作结构使用初始 30 年注册租赁，并有预先约定的 20 年续约条款。',
        'partnership.faq.q2': '利润如何计算和分配？',
        'partnership.faq.a2': '利润在扣除所有运营成本、维护和储备基金后计算。分配在收获季节后每年进行，并向所有合作伙伴提供详细的财务报告。',
        'partnership.faq.q3': '如果我想退出合作伙伴关系怎么办？',
        'partnership.faq.a3': '合作伙伴份额可以根据合同条款转让给批准的买家。我们协助寻找替代合作伙伴以确保连续性。',
        'partnership.faq.q4': '除了初始投资外还有其他费用吗？',
        'partnership.faq.a4': '没有，所有运营成本都在利润分配前从总收入中扣除。您的初始投资是唯一需要的资金。',
        
        // Contact Page
        'contact.title': '联系方式',
        'contact.subtitle': '联系了解投资机会',
        'contact.info.title': '联系信息',
        'contact.info.description': '对我们的榴莲合作机会有疑问？我们在这里帮助您了解我们的投资模式并回答任何问题。',
        'contact.info.location.title': '位置',
        'contact.info.location.text': '泰国中部、东北部、南部',
        'contact.info.email.title': '电子邮件',
        'contact.info.phone.title': '电话',
        'contact.info.hours.title': '营业时间',
        'contact.info.hours.text': '周一至周五<br>上午 9:00 - 下午 6:00 (GMT+7)',
        'contact.info.wechat.title': '微信',
        'contact.info.languages.title': '支持语言',
        'contact.info.languages.text': 'English, 中文 (Chinese), ภาษาไทย (Thai)',
        'contact.form.title': '给我们留言',
        'contact.form.name': '全名',
        'contact.form.email': '电子邮件地址',
        'contact.form.phone': '电话号码',
        'contact.form.interest': '感兴趣领域',
        'contact.form.interest.select': '选择一个选项',
        'contact.form.interest.general': '一般咨询',
        'contact.form.message': '留言',
        'contact.form.submit': '发送消息',
        'contact.form.success.title': '谢谢！',
        'contact.form.success.message': '您的消息已发送。我们将在 2 个工作日内回复您。',
        'contact.location.title': '项目位置',
        'contact.location.text': '泰国所有地区 - 全国优质榴莲种植区',
        'contact.location.note': '确切位置提供给认真的投资者'
    }
};

// Current language
let currentLang = 'en';

/**
 * Initialize the application
 */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize language
    initLanguage();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize contact form
    initContactForm();
    
    // Initialize dark mode
    initDarkMode();
    
    // Load saved language preference
    loadLanguagePreference();
});

/**
 * Initialize language switching functionality
 */
function initLanguage() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            if (lang && lang !== currentLang) {
                setLanguage(lang);
            }
        });
    });
}

/**
 * Set the application language
 */
function setLanguage(lang) {
    if (!translations[lang]) return;
    
    currentLang = lang;
    
    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    
    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            // Handle HTML content (like <br> tags)
            if (translations[lang][key].includes('<')) {
                element.innerHTML = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Save preference
    saveLanguagePreference(lang);
}

/**
 * Save language preference to localStorage
 */
function saveLanguagePreference(lang) {
    try {
        localStorage.setItem('durianPartnership_lang', lang);
    } catch (e) {
        console.warn('Could not save language preference');
    }
}

/**
 * Load language preference from localStorage
 */
function loadLanguagePreference() {
    try {
        const savedLang = localStorage.getItem('durianPartnership_lang');
        if (savedLang && translations[savedLang]) {
            setLanguage(savedLang);
        }
    } catch (e) {
        console.warn('Could not load language preference');
    }
}

/**
 * Initialize mobile navigation toggle
 */
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            }
        });
        
        // Close menu when clicking on a link
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            });
        });
    }
}

/**
 * Initialize contact form handling
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('formSuccess');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = currentLang === 'en' ? 'Sending...' : '发送中...';
            submitBtn.disabled = true;

            const formData = new FormData(form);

            fetch(form.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(Object.fromEntries(formData))
            })
            .then(async response => {
                if (response.ok) {
                    form.style.display = 'none';
                    successMessage.classList.add('show');
                    form.reset();
                } else {
                    const errorData = await response.json();
                    alert(currentLang === 'en' ? 'Error sending message. Please try again.' : '发送消息时出错。请重试。');
                    console.error('Form submission error:', errorData);
                }
            })
            .catch(error => {
                alert(currentLang === 'en' ? 'Error sending message. Please try again.' : '发送消息时出错。请重试。');
                console.error('Form submission error:', error);
            })
            .finally(() => {
                if (!successMessage.classList.contains('show')) {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            });
        });
    }
}

/**
 * Initialize dark mode toggle
 */
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    if (!darkModeToggle) return;
    
    // Load saved dark mode preference
    loadDarkModePreference();
    
    darkModeToggle.addEventListener('click', function() {
        toggleDarkMode();
    });
}

/**
 * Toggle dark mode
 */
function toggleDarkMode() {
    const html = document.documentElement;
    const darkModeToggle = document.getElementById('darkModeToggle');
    const isDark = html.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        html.setAttribute('data-theme', 'light');
        darkModeToggle.textContent = '🌙';
        saveDarkModePreference('light');
    } else {
        html.setAttribute('data-theme', 'dark');
        darkModeToggle.textContent = '☀️';
        saveDarkModePreference('dark');
    }
}

/**
 * Save dark mode preference to localStorage
 */
function saveDarkModePreference(theme) {
    try {
        localStorage.setItem('durianPartnership_theme', theme);
    } catch (e) {
        console.warn('Could not save dark mode preference');
    }
}

/**
 * Load dark mode preference from localStorage
 */
function loadDarkModePreference() {
    try {
        const savedTheme = localStorage.getItem('durianPartnership_theme');
        const html = document.documentElement;
        const darkModeToggle = document.getElementById('darkModeToggle');
        
        if (savedTheme === 'dark') {
            html.setAttribute('data-theme', 'dark');
            if (darkModeToggle) darkModeToggle.textContent = '☀️';
        } else {
            html.setAttribute('data-theme', 'light');
            if (darkModeToggle) darkModeToggle.textContent = '🌙';
        }
    } catch (e) {
        console.warn('Could not load dark mode preference');
    }
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { translations, setLanguage, currentLang };
}
