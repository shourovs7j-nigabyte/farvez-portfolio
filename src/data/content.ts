export const fiverrProfile = "https://www.fiverr.com/farvez_hossen";
export const fiverrInbox = "https://www.fiverr.com/inbox/farvez_hossen";

export type Gig = {
  id: string; title: string; description: string; price: number; url: string; image: string;
  imageWidth: number; imageHeight: number;
};

// Original full-resolution Fiverr cover artwork, stored locally.
export const gigs: Gig[] = [
  {
    "id": "cross-platform",
    "title": "Cross-Platform Development",
    "description": "Mobile app development for Android and iOS, including AI app creation.",
    "price": 205,
    "url": "https://www.fiverr.com/farvez_hossen/reskin-and-modify-android-app-or-setup-codecanyon-code?ref_ctx_id=f3dc35a5d6ea4825805b0cf99f147605&pckg_id=1&source=seller_page",
    "image": "/assets/gigs/cross-platform-executive-chair.webp",
    "imageWidth": 1536,
    "imageHeight": 1024
  },
  {
    "id": "ai-mobile",
    "title": "AI Mobile Apps",
    "description": "AI mobile app development, AI chatbots, and intelligent app experiences.",
    "price": 395,
    "url": "https://www.fiverr.com/farvez_hossen/do-ai-mobile-app-development-ai-chatbot-ai-website-ai-saas-as-ai-developer?ref_ctx_id=6a017643669a4b39a41d5e158b93d276&pckg_id=1&source=seller_page",
    "image": "/assets/gigs/ai-mobile-hd.webp",
    "imageWidth": 4000,
    "imageHeight": 2416
  },
  {
    "id": "app-design",
    "title": "App Design",
    "description": "Modern mobile app and website UI/UX design using Figma.",
    "price": 295,
    "url": "https://www.fiverr.com/farvez_hossen/do-ui-ux-design-for-mobile-app-and-website-design-using-figma?ref_ctx_id=6a017643669a4b39a41d5e158b93d276&pckg_id=1&source=seller_page",
    "image": "/assets/gigs/app-design-hd.webp",
    "imageWidth": 4000,
    "imageHeight": 2416
  },
  {
    "id": "ai-websites",
    "title": "AI Websites & SaaS",
    "description": "AI-powered SaaS, websites, cross-platform apps, and full-stack development.",
    "price": 250,
    "url": "https://www.fiverr.com/farvez_hossen/do-an-ai-job-portal-recruitment-website-with-resume-cover-letter-matching?ref_ctx_id=6a017643669a4b39a41d5e158b93d276&pckg_id=1&source=seller_page",
    "image": "/assets/gigs/ai-websites-hd.webp",
    "imageWidth": 1536,
    "imageHeight": 1024
  },
  {
    "id": "automation",
    "title": "Automations & Agents",
    "description": "AI agents, n8n workflows, RAG chatbots, and business automation.",
    "price": 295,
    "url": "https://www.fiverr.com/farvez_hossen/build-n8n-automation-n8n-ai-agent-n8n-workflow-automation-api-integrations?ref_ctx_id=6a017643669a4b39a41d5e158b93d276&pckg_id=1&source=seller_page",
    "image": "/assets/gigs/automation-hd.webp",
    "imageWidth": 4000,
    "imageHeight": 2416
  },
  {
    "id": "game-creation",
    "title": "Full Game Creation",
    "description": "3D mobile games, VR games, and metaverse experiences for Meta Quest.",
    "price": 995,
    "url": "https://www.fiverr.com/farvez_hossen/develop-ai-fitness-app-ai-nutrition-app-diet-app-and-meal-plan-for-you?ref_ctx_id=6a017643669a4b39a41d5e158b93d276&pckg_id=1&source=seller_page",
    "image": "/assets/gigs/game-creation-hd.webp",
    "imageWidth": 1536,
    "imageHeight": 1024
  }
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

export type LiveApp = { name: string; category: string; platform: string; icon: string; screenshot: string; url: string; colors: string };
export const liveApps: LiveApp[] = [
  { name: "Help Me Speak", category: "AI Translator and AI Tool", platform: "Google Play", icon: "help-me-speak-icon.png", screenshot: "help-me-speak-screen.png", url: "https://play.google.com/store/apps/details?id=com.nureldin.helpmespeak&hl=en", colors: "#1677ff,#6d38e8" },
  { name: "ChefStarz", category: "AI Recipe App", platform: "App Store", icon: "chefstarz-icon.jpg", screenshot: "chefstarz-screen.webp", url: "https://apps.apple.com/pk/app/chefstarz/id6764403899", colors: "#ff7a18,#f43f5e" },
  { name: "TailsDate", category: "Pet Dating App", platform: "Google Play", icon: "tailsdate-icon.jpg", screenshot: "tailsdate-screen.png", url: "https://play.google.com/store/apps/details?id=com.natderwin.tails_date&hl=en", colors: "#f65d8f,#8b5cf6" },
  { name: "DUDU Car Malaysia", category: "Uber-like Ride Sharing App", platform: "App Store", icon: "dudu-car-icon.jpg", screenshot: "dudu-car-screen.webp", url: "https://apps.apple.com/us/app/dudu-car-malaysia/id6751107228", colors: "#13b981,#0ea5e9" },
  { name: "AccuraMeet", category: "Networking and Meeting App", platform: "Google Play", icon: "accurameet-icon.png", screenshot: "accurameet-screen.jpg", url: "https://play.google.com/store/apps/details?id=com.sagigroup.accurameet&pli=1", colors: "#2563eb,#7c3aed" },
  { name: "Runwey", category: "Fashion Discovery App", platform: "Google Play", icon: "runwey-icon.png", screenshot: "runwey-screen.png", url: "https://play.google.com/store/apps/details?id=com.joshua.runwey", colors: "#111827,#ec4899" },
  { name: "Pentagon Care Staffing", category: "Healthcare Staffing App", platform: "App Store", icon: "pentagon-care-icon.jpg", screenshot: "pentagon-care-screen.webp", url: "https://apps.apple.com/us/app/pentagon-care-staffing/id6738979360", colors: "#0f766e,#38bdf8" },
  { name: "WoContacts", category: "Service Providing App", platform: "Google Play", icon: "wocontacts-icon.png", screenshot: "wocontacts-screen.png", url: "https://play.google.com/store/apps/details?id=com.hkk4coding.wocontacts", colors: "#0ea5e9,#22c55e" },
  { name: "Tripadvisor", category: "Booking App", platform: "Google Play", icon: "tripadvisor-icon.png", screenshot: "tripadvisor-screen.jpg", url: "https://play.google.com/store/apps/details?id=com.tripadvisor.tripadvisor&hl=en", colors: "#00aa6c,#047857" },
  { name: "FitnessAI", category: "AI Powered Fitness App", platform: "Google Play", icon: "fitnessai-icon.png", screenshot: "fitnessai-screen.jpg", url: "https://play.google.com/store/apps/details?id=com.fitnessai.android&hl=en", colors: "#3b82f6,#8b5cf6" },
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
