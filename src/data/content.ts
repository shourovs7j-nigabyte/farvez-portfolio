export type CloudService = { id: string; title: string; description: string; coverLabel: string; url: string };
export const cloudServices: CloudService[] = [
  { id: "hosting", title: "Web & WordPress Hosting", description: "NVMe-powered hosting for websites and WordPress, with SSL, cPanel, and business-ready tools.", coverLabel: "WEB HOSTING", url: "https://clients.zenexcloud.com/index.php?rp=/store/web-hosting" },
  { id: "vps", title: "Virtual Private Servers", description: "Linux and Windows VPS options with dedicated resources, NVMe storage, and root access.", coverLabel: "VIRTUAL SERVERS", url: "https://zenexcloud.com/hosting" },
  { id: "storage", title: "S3 Object Storage", description: "S3-compatible cloud storage for application files, media, and backups.", coverLabel: "OBJECT STORAGE", url: "https://zenexcloud.com/s3-bucket" },
  { id: "domains-email", title: "Domains & Business Email", description: "Explore domain registration and professional email services through ZenexCloud.", coverLabel: "DOMAINS & EMAIL", url: "https://zenexcloud.com/business-email" },
];

export type ClientSite = { name: string; type: string; owner: string; image: string; url: string; chatbot?: boolean };
export const clientSites: ClientSite[] = [
  { name: "MindHyve.ai", type: "Agentic AI Service Provider", owner: "Belal Faruki", image: "mindhyve.png", url: "https://mindhyve.ai" },
  { name: "Yame Shop", type: "Fashion Marketplace", owner: "Nguyen Phiem", image: "yame-shop.png", url: "https://mola-zone.com/en" },
  { name: "Job Assistant for France", type: "AI Job Assistant", owner: "Nureldin", image: "job-assistant-france.png", url: "https://www.jobassistantforfrance.com/" },
  { name: "Virtuals Protocol", type: "A Society of AI Agents", owner: "Daniel", image: "virtuals.png", url: "https://www.virtuals.io/" },
  { name: "WePlan", type: "Smart Wedding Planning Platform", owner: "Ubaid & Abrar", image: "weplan.png", url: "https://weplan.com.pk/" },
  { name: "Betopia Group", type: "ERP & Odoo System", owner: "Monir", image: "betopia-group.png", url: "https://betopiagroup.com/" },
  { name: "RYZR Exchange", type: "Digital Asset Exchange", owner: "Excelovate", image: "ryzr-exchange.png", url: "https://ryzr-exchange-website.vercel.app/" },
  { name: "TrendAssist", type: "AI Trend Analysis Chatbot", owner: "TrendAssist AI", image: "trendassist.png", url: "https://app.trendassist.ai/signin", chatbot: true },
  { name: "Earkick Chat", type: "AI Mental Health Chatbot", owner: "Earkick", image: "earkick.png", url: "https://chat.earkick.com/", chatbot: true },
  { name: "Blaze", type: "AI Marketing Chatbot", owner: "Blaze AI", image: "blaze-ai.png", url: "https://www.blaze.ai/", chatbot: true },
];

export type BetopiaProduct = { name: string; category: string; description: string; url: string };
export const betopiaProducts: BetopiaProduct[] = [
  { name: "Business Brain", category: "AI-powered business platform", description: "Connects factory, inventory, sales, and finance data with agents that propose actions for approval.", url: "https://getbusinessbrain.ai" },
  { name: "Beto", category: "Private enterprise AI", description: "A private AI platform for organizations, deployable on QSor GPUs or a company’s own infrastructure.", url: "https://beto.sh" },
  { name: "Joya", category: "AI receptionist", description: "A bilingual Bangla- and English-speaking AI receptionist for visitor questions and front-desk support.", url: "https://getjoya.ai" },
  { name: "QSor", category: "AI cloud infrastructure", description: "Bangladesh-hosted GPU compute, serverless model APIs, and an agent runtime.", url: "https://qsor.cloud" },
  { name: "Mail Campaign", category: "Corporate communications", description: "A private B2B emailing platform for employee campaigns, scheduling, segmentation, and analytics.", url: "https://www.betopialimited.com/products/mail-campaign" },
  { name: "CareOS", category: "Hospital management", description: "Hospital operations software covering patient records, appointments, billing, pharmacy, and laboratory workflows.", url: "https://www.betopialimited.com/products/betopia-careos" },
  { name: "EduOS", category: "Campus management", description: "Academic and administrative tools for courses, admissions, student records, and fee management.", url: "https://www.betopialimited.com/products/betopia-eduos" },
  { name: "SMart IVR", category: "Voice automation", description: "An interactive voice response system for automated self-service and intelligent call routing.", url: "https://www.betopialimited.com/products/smart-ivr" },
  { name: "Smart Class", category: "Digital learning", description: "A digital education solution combining student lifecycle, virtual learning, fee collection, and operations.", url: "https://www.betopialimited.com/products/betopia-smart-class" },
  { name: "AI Chatbot", category: "Conversational AI", description: "An omnichannel conversational assistant for instant, multilingual customer support with human handoff.", url: "https://www.betopialimited.com/products/ai-chatbot" },
];

export const automationSteps = [
  ["Discovery & Requirement Analysis", "Understand business goals, pain points, opportunities, scope, workflows, and success metrics.", "Clear automation brief"],
  ["Process Mapping & Solution Design", "Map existing processes, design the future automated workflow, and define AI models and integrations.", "Solution architecture"],
  ["Data Collection & Preparation", "Identify data sources, collect and clean inputs, then prepare dependable data for AI and automation.", "Automation-ready data"],
  ["AI Model Development", "Build or fine-tune models, configure automation logic, and establish rules, triggers, and decisions.", "Configured AI logic"],
  ["Integration & Automation Setup", "Connect CRM, APIs, databases, and third-party tools into one end-to-end automated ecosystem.", "Integrated workflow"],
  ["Testing & Quality Assurance", "Test workflows, AI accuracy, performance, data flow, integrations, edge cases, and recovery paths.", "Reliable production system"],
  ["Deployment", "Release the automation, monitor initial performance, and confirm stable operation in the live environment.", "Live automation"],
  ["Monitoring & Optimization", "Track KPIs, model accuracy, and workflow performance while continuously improving results.", "Optimized performance"],
  ["Support & Continuous Improvement", "Provide maintenance, updates, enhancements, and long-term scaling support.", "Sustainable growth"],
] as const;

export const proofPoints = [
  ["Dedicated delivery team", "A structured 10-15 person team covering design, engineering, QA, and project management."],
  ["Agile weekly sprints", "Frequent releases, clear feedback loops, and room to adapt as priorities evolve."],
  ["QA and live previews", "Code review, manual and automated testing, plus staging previews before release."],
  ["12 months maintenance", "Free maintenance, documentation, training, and optional long-term support plans."],
  ["Fast bug response", "High-priority fixes and responsive communication when production needs attention."],
  ["Secure architecture", "Encryption, scalable foundations, and future-ready engineering practices."],
  ["Organized collaboration", "Transparent project management, scheduled meetings, and an active feedback loop."],
  ["Full source ownership", "You own the files, codebase, and access. Your data is never reused or shared."],
] as const;

export type TechItem = readonly [string, string];
export type TechGroup = { name: string; items: TechItem[] };
export const techGroups: TechGroup[] = [
  { name: "Frontend", items: [["flutter.svg", "Flutter"], ["react-native.svg", "React Native"], ["nextjs.svg", "Next.js"]] },
  { name: "UI/UX Design", items: [["figma.svg", "Figma"]] },
  { name: "Backend & APIs", items: [["nodejs.svg", "Node.js"], ["openai.svg", "AI / ML"], ["auth0.svg", "Authentication"]] },
  { name: "Realtime & Automation", items: [["socketio.svg", "Socket.io"], ["n8n.svg", "n8n"], ["zapier.svg", "Zapier"], ["make.svg", "Make"]] },
  { name: "Payments", items: [["stripe.svg", "Stripe"], ["paypal.svg", "PayPal"], ["apple-pay.svg", "Apple Pay"], ["google-pay.svg", "Google Pay"], ["stripe.svg", "Subscriptions"], ["stripe.svg", "Payment processing"]] },
  { name: "Other APIs", items: [["google-maps.svg", "Maps & routing"], ["google-calendar.svg", "Calendar & scheduling"], ["auth0.svg", "User verification"]] },
  { name: "Database", items: [["postgresql.svg", "PostgreSQL / Cloud SQL"], ["mongodb.svg", "MongoDB / NoSQL"]] },
  { name: "Cloud & Infrastructure", items: [["aws.svg", "AWS"], ["google-cloud.svg", "Google Cloud"], ["ec2.svg", "Amazon EC2"], ["s3.svg", "Amazon S3"], ["cloudfront.svg", "CloudFront"]] },
  { name: "Security & Reliability", items: [["auth0.svg", "End-to-end encryption"], ["auth0.svg", "Secure APIs"], ["cloudfront.svg", "High availability"], ["aws.svg", "Automated backups"]] },
  { name: "Game Development", items: [["unity.svg", "Unity"], ["csharp.svg", "C#"], ["unreal.svg", "Unreal Engine"], ["blender.svg", "Blender"]] },
];

export type Review = { name: string; country: string; project: string; rating: number; text: string };
export const reviews: Review[] = [
  { name: "Nureldin", country: "France", project: "Help Me Speak & Job Assistant for France", rating: 5, text: "Farvez and his team delivered the Job Assistant for France MVP professionally and with strong cooperation throughout the project. Communication was consistent, they listened carefully to feedback, and they were willing to make adjustments when needed. I especially appreciated their patience, responsiveness, and willingness to go above and beyond." },
  { name: "rosannalie", country: "Netherlands", project: "AI Task Management App", rating: 5, text: "Everything I had in mind came to life. It is very pleasant to work with Parvez and his team. They are very professional, understanding, and do their very best to make your vision a reality. I am very happy that I came across this team of professionals." },
  { name: "manuelsuarez87", country: "Spain", project: "DUDU Car Ride Sharing App", rating: 5, text: "Great project development for a car rental app. Very fast and easy communication. Outstanding work." },
  { name: "frankmiles7135", country: "Turkey", project: "Vehicle Marketplace Mobile App", rating: 5, text: "Very, very, very good. Parvez is the guy." },
  { name: "janeasuzu", country: "United States", project: "AI Product Development", rating: 5, text: "This developer team went above and beyond to make sure I got what I asked for. They take the extra step to help fine-tune your ideas and give you the best of what you are asking for." },
  { name: "khyano88", country: "Aruba", project: "Cross-Platform Development", rating: 5, text: "Great experience working with this AI developer! Communication was clear, delivery was on time, and the quality exceeded my expectations. Highly skilled, professional, and easy to work with. I would definitely recommend and hire again." },
  { name: "mendlxl", country: "France", project: "Cross-Platform Development", rating: 5, text: "Farvez and his team delivered high-quality work with excellent communication and technical expertise. They understood the project requirements, implemented the requested features, and remained committed to ensuring everything worked correctly." },
  { name: "angel1951", country: "United Kingdom", project: "Cross-Platform Development", rating: 5, text: "Yes, it took time because we needed to get the best, and at the end the job was done perfectly." },
  { name: "cecilemiche", country: "Luxembourg", project: "AI Mobile Apps", rating: 4.3, text: "Very professional." },
  { name: "arashhematl", country: "Sweden", project: "Cross-Platform Development", rating: 4.7, text: "Very good job, fast delivery, and excellent service." },
  { name: "yonca_ciftcl", country: "Germany", project: "AI Job Portal", rating: 4.7, text: "We had a great experience working with this IT team. They were hardworking, polite, highly professional, responsive, and committed to implementing every detail as envisioned. We truly appreciate their effort and look forward to continuing our collaboration." },
  { name: "frankmiles7135", country: "Turkey", project: "Vehicle Marketplace Mobile App", rating: 5, text: "I have never seen a team this polite and professional. They made my life very easy and felt like business development on my side. I cannot wait to finish and work with them again." },
];
