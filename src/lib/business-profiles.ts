/** Owner-verified business reference for the NDH ecosystem.
 * Describes business scope, not a live monitoring feed or a complete course catalogue.
 */
export const ACADEMY_SCHOOLS = [
  {
    name: "AI Engineering",
    topics: "Agents, No-Code Apps, Prompt Engineering, SaaS Launch, Automations",
  },
  {
    name: "Design & Brand",
    topics: "3D Product Animation, UI/UX, Brand Systems, Illustration, Retouching",
  },
  {
    name: "Media & Video",
    topics: "AI Video Generation, Video Editing, Podcast Production, YouTube Growth",
  },
  {
    name: "Writing & Content",
    topics: "Copywriting, Content Strategy, SEO & Blogging, Ghostwriting, E-books",
  },
  { name: "Marketing & Growth", topics: "Email Marketing, Paid Ads, CRO, Social Media Management" },
  {
    name: "Business & Operations",
    topics:
      "CRM Setup (HubSpot/GHL), Support, Virtual Assistance, Project Management, Data Analysis",
  },
] as const;

export const ACADEMY_SNAPSHOT = { courses: 60, schools: ACADEMY_SCHOOLS.length } as const;
export const AGENCY_SNAPSHOT = { departments: 10 } as const;

/**
 * `role` is the one-line description the owner uses for each business — it is
 * printed on the directory card, the profile page and inside the Studio.
 */
export const BUSINESS_PROFILES = {
  academy: {
    name: "NDH Academy",
    role: "Practical tech and AI skills with verified certificates.",
    category: "Tech & Digital Work",
    tagline: "Learn useful digital and AI skills, build real projects, and earn a verified certificate.",
    description:
      "An online school for practical tech and digital skills. With 60 courses across six schools — AI Engineering, Design & Brand, Media & Video, Writing & Content, Marketing & Growth, and Business & Operations — you move from clear lessons to a real final project and a certificate anyone can check online.",
    point1: "Short video lessons, quick quizzes, and real projects",
    point2: "Verified certificates employers can check online",
  },
  agency: {
    name: "NDH Agency",
    role: "Professional website design, branding, and software development.",
    category: "Tech & Digital Work",
    tagline: "Websites, branding, AI tools, and digital work handled from start to finish.",
    description:
      "Websites, apps, logos, brand guides, AI workflows, and marketing built by trusted specialists and guided by one dedicated project manager. We agree on the work, timeline, and quality checks up front so you receive finished work you can use right away.",
    point1: "One project manager handles your brief, timeline, and quality",
    point2: "Design, websites, apps, and AI tools under one roof",
  },
  shopos: {
    name: "NDH ShopOS",
    role: "Build your own online shop on a simple monthly or yearly plan.",
    category: "Business Software",
    tagline: "Open your own online store in minutes — no developer needed.",
    description:
      "An online store builder for everyday businesses. Set up your own branded shop with products, checkout, payments, and promo tools on a simple monthly or yearly plan — no coding and no extra hosting bill. Made for traders, boutiques, pharmacies, food sellers, and local brands.",
    point1: "Products, orders, payments, and promos in one dashboard",
    point2: "Simple monthly or yearly plans with no coding needed",
  },
  schoolos: {
    name: "NDH SchoolOS",
    role: "Student records, exam grading, report cards, school fees, and parent WhatsApp updates.",
    category: "Business Software",
    tagline: "Run your entire school without spreadsheets or paper stress.",
    description:
      "A complete school management platform for nursery, primary, secondary, integrated, and college campuses. Manage student records, attendance, test and exam scores, ready-to-print report cards, school fees and receipts, staff salaries, and parent SMS or WhatsApp updates in one place.",
    point1: "Clear fee tracking and receipts for every family",
    point2: "Automatic report cards and parent SMS or WhatsApp notices",
  },
  farmfund: {
    name: "NDH FarmFund",
    role: "Fund real farming cycles and share profits at harvest.",
    category: "Agri, Living & Impact",
    tagline: "Back real, tracked farming cycles and share the harvest openly.",
    description:
      "A transparent way to fund real farming cycles. Contributors pool funds into checked livestock and crop cycles while farm operators record feeding, growth, and costs along the way. Every member sees their exact share, and harvest profits are shared fairly when the cycle closes.",
    point1: "Follow feeding, growth, and farm costs as the cycle runs",
    point2: "Clear member shares and fair profit sharing at harvest",
  },
  mall: {
    name: "NDH Mall",
    role: "Everyday online shopping with trusted sellers and NDH-backed delivery.",
    category: "Commerce & Payments",
    tagline: "One trusted online mall for everyday shopping.",
    description:
      "Coming soon. One trusted place to shop for fashion, phones, electronics, home items, and more. NDH Mall brings together products we sell directly and items from checked partner sellers, all under one simple checkout and support team.",
    point1: "Checked partner sellers alongside NDH direct items",
    point2: "One safe checkout and reliable customer support",
  },
  cloud: {
    name: "NDH Cloud",
    role: "Simple cloud tools, AI services, and web hosting for growing businesses.",
    category: "Business Software",
    tagline: "Simple cloud tools, AI services, and hosting built for growing businesses.",
    description:
      "Coming soon. Ready-to-use business software, helpful AI assistants, and reliable web hosting set up and supported by our team so you can focus on running your business.",
    point1: "Ready AI tools and web hosting set up for you",
    point2: "Simple software to speed up sales, finance, and support",
  },
  express: {
    name: "NDH Express",
    role: "Fast local parcel pickup and doorstep delivery you can track.",
    category: "Commerce & Payments",
    tagline: "Local delivery that arrives when it should.",
    description:
      "Coming soon. A local delivery network for documents, online shop orders, and fresh farm produce — starting with NDH Mall, NDH ShopOS sellers, and NDH FarmFund, then opening to every business in town.",
    point1: "Pickup and same-city delivery with live tracking",
    point2: "Built to connect smoothly with NDH Mall and ShopOS",
  },
  pay: {
    name: "NDH Pay",
    role: "Safe online payments, bills, invoices, and fast seller payouts.",
    category: "Commerce & Payments",
    tagline: "Simple, safe payments for buyers and sellers.",
    description:
      "Coming soon. Easy card and bank-transfer payments, recurring bills, invoices, and seller payouts — plus payment protection that holds funds safely until an order is delivered.",
    point1: "Card and bank payments, bills, and invoices in one place",
    point2: "Fast payouts with buyer protection built in",
  },
  travel: {
    name: "NDH Travel",
    role: "Flight bookings, holiday trips, and guided Hajj & Umrah travel.",
    category: "Agri, Living & Impact",
    tagline: "Book flights and plan trips with real people helping you.",
    description:
      "Coming soon. Easy flight bookings, family holiday packages, hotel stays, and guided Hajj and Umrah trips — supported by real travel advisors who stay with you from booking to return.",
    point1: "Flight bookings and ready family or group packages",
    point2: "Real travel advisors instead of confusing forms",
  },
  health: {
    name: "NDH Health",
    role: "Online doctor visits, clinic appointments, and digital patient records.",
    category: "Agri, Living & Impact",
    tagline: "Better, faster clinic care and digital health records.",
    description:
      "Coming soon. Online doctor consultations, simple clinic appointment booking, and secure digital patient records for clinics and hospitals to cut waiting times and keep care organised.",
    point1: "Talk to a doctor online or book a clinic visit easily",
    point2: "Safe digital patient records for clinics and hospitals",
  },
  foundation: {
    name: "NDH Foundation",
    role: "Free tech scholarships, youth skills training, and community support.",
    category: "Agri, Living & Impact",
    tagline: "Helping young people learn, grow, and build a better future.",
    description:
      "Coming soon. The non-profit arm of NDH focused on tech scholarships, free digital skills training for young people, school equipment support, and community programmes with open reporting.",
    point1: "Free tech scholarships and youth skills programmes",
    point2: "Open updates showing how every partner contribution helps",
  },
} as const;
