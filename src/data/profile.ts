// Everything on the page comes from Ankit's resume (f:\Predict\resume).

export const profile = {
  name: "Ankit Gaur",
  role: "Software Engineer",
  location: "Ghaziabad, India",
  email: "helloankitgaur@gmail.com",
  phone: "+91 87002 33007",
  phoneHref: "tel:+918700233007",
  whatsapp: "https://wa.me/918700233007",
  availability: "Open to collaborations, freelance work and full-time roles",
  github: "https://github.com/printAnkit",
  linkedin: "https://www.linkedin.com/in/helloankitgaur/",
  resume: "/ankit-gaur-resume.pdf",
  resumeName: "Ankit Gaur - Software Engineer.pdf",
};

export const heroFacts = [
  { value: "3", label: "Next.js apps on one PostgreSQL database" },
  { value: "94+", label: "tables and ~200 API routes" },
  { value: "2", label: "Android apps in Kotlin" },
];

export const predict = {
  name: "Predict",
  url: "https://predict.fit",
  demo: "https://predictfitdemo.vercel.app",
  client: {
    name: "OPTM Health Care",
    body: "Predict runs in production at OPTM Health Care, a pain and joint clinic with centres in Delhi and Kolkata. Front desk, doctors, therapists and the operations team work in it every day: patients, treatment courses, billing, WhatsApp follow-ups and lab reports.",
  },
  demos: [
    {
      name: "Patient app",
      kind: "For patients",
      body: "Biological age, seven health domains, biomarkers, appointments and an AI health assistant.",
      image: "/work/predict-patient.png",
      href: "https://predictfitdemo.vercel.app",
      host: "predictfitdemo.vercel.app",
      login: "Sign in as Demo patient",
    },
    {
      name: "Clinic system",
      kind: "For clinic staff",
      body: "Patients, appointments, therapy calendar, billing, reports, care plans, treatment plans and medicine stock.",
      image: "/work/predict-clinic.png",
      href: "https://predictfitdemo-clinic.vercel.app",
      host: "predictfitdemo-clinic.vercel.app",
      login: "Sign in as Clinic admin, Front desk or Doctor",
    },
    {
      name: "Operations console",
      kind: "For the ops team",
      body: "Lead journey, WhatsApp inbox, call queue, campaigns, automation flows, templates and AI replies.",
      image: "/work/predict-ops.png",
      href: "https://predictfitdemo-ops.vercel.app",
      host: "predictfitdemo-ops.vercel.app",
      login: "Sign in as Operations manager or Telecaller",
    },
  ],
  partner: {
    title: "New: a panel for partner doctors",
    body: "Outside doctors who refer patients get their own panel: today’s patients, their appointments, reports waiting for review, a lab inbox and messages. They only see their own patients and the clinics they work with.",
    images: [
      { src: "/work/predict-partner.png", alt: "Partner doctor panel: today’s patients, appointments, lab inbox and messages" },
      { src: "/work/predict-partner-patients.png", alt: "Partner doctor panel: patient list with app status and reports to review" },
    ],
  },
  period: "July 2026 to now",
  summary:
    "A production healthcare platform: a patient portal, a clinic management system and an operations console, built as a TypeScript monorepo on one PostgreSQL database. I designed it and build most of it.",
  points: [
    {
      title: "Clinic management, end to end",
      body: "Appointments and walk-ins, digital clinical forms, treatment packages with signed sitting logs, a therapy calendar, medicine stock and billing with dues and monthly profit.",
    },
    {
      title: "Strength testing in the browser",
      body: "VALD DynaMo dynamometers over Web Bluetooth for live strength and range-of-motion tests, with asymmetry, trends and printable reports.",
    },
    {
      title: "Automation that replaced n8n",
      body: "BullMQ and Redis workers run visual flows on domain events: WhatsApp templates approved through the Meta API, routing per clinic and daily patient check-ins.",
    },
    {
      title: "AI exercise plans with a doctor in charge",
      body: "Gemini and OpenAI structured outputs draft a plan from diagnosis, measurements and test results, on de-identified data. A doctor reviews it before it goes live.",
    },
  ],
  stack: ["TypeScript", "Next.js 16", "PostgreSQL", "Drizzle", "Redis / BullMQ", "AWS EC2 + S3", "Nginx"],
};

export const androidApps = [
  {
    name: "Predict Android app",
    body: "The patient app in Kotlin and Jetpack Compose: health dashboard, biomarkers, diet and daily logs, family sharing and coach chat. Health Connect brings in steps, sleep and heart data from wearables.",
    flow: ["Wearable", "Health Connect", "Predict app", "Predict API"],
  },
  {
    name: "Predict Dialer",
    body: "A staff app for telecallers. It takes the next call from the operations queue, dials from the chosen SIM, reads the outcome and talk time from the call log and uploads the recording. It keeps working offline.",
    flow: ["Ops queue", "Dialer", "Call log", "S3 + console"],
  },
];

export const lokaci = {
  company: "Lokaci Innovations & Technologies",
  place: "Noida",
  period: "Aug 2024 to June 2026",
  projects: [
    {
      name: "LokaciPro",
      kind: "Multi-tenant salon websites",
      body: "Each salon picks a design and gets its own site on a subdomain, deployed automatically from shared templates.",
      image: "/work/lokacipro-demo.png",
      href: "https://demo.lokacipro.com/",
      host: "demo.lokacipro.com",
    },
    {
      name: "Stylelink",
      kind: "Salon job portal",
      body: "Moved from React to Next.js for SEO and Core Web Vitals. Job listings and the hiring flow for salons across India.",
      image: "/work/stylelink.png",
      href: "https://stylelink.in",
      host: "stylelink.in",
    },
    {
      name: "Atlas ERP",
      kind: "Internal ERP",
      body: "Monitors the CRM's users, operations and business workflows, with React dashboards and role-based permissions.",
      image: "/work/atlas.png",
      href: "https://atlas.lokaci.com/login",
      host: "atlas.lokaci.com",
    },
    {
      name: "Lokaci",
      kind: "Company site, React to Next.js",
      body: "Migrated to Next.js with better routing, metadata, sitemaps and image handling.",
      image: "/work/lokaci.png",
      href: "https://lokaci.com",
      host: "lokaci.com",
    },
  ],
  crm: {
    name: "Lokaci CRM",
    kind: "Salon scheduling software",
    href: "https://lokacicrm.com/",
    host: "lokacicrm.com",
    body: "The full CRM a salon runs on: clients, appointments and the calendar, billing and payments, feedback and reviews, campaigns and automation, with role-based access for owners and staff. Bulk WhatsApp campaigns run on Node.js Worker Threads with Undici.",
    modules: ["Clients", "Appointments", "Calendar", "Billing", "Payments", "Reviews", "Campaigns", "Automation", "Staff roles"],
    fact: "10,000+",
    factLabel: "WhatsApp messages sent within seconds",
  },
};

export const experience = [
  {
    period: "July 2026 to now",
    role: "Software Engineer",
    company: "Predict",
    place: "Healthcare platform",
    points: [
      "Architect and lead developer of three Next.js apps and two Android apps.",
      "Own production on AWS: blue/green deploys with health checks, rollback and zero downtime.",
      "Role-based permissions for front desk, doctor, nutritionist, therapist and admin, scoped per clinic.",
    ],
  },
  {
    period: "Aug 2024 to June 2026",
    role: "Software Engineer, MERN full stack",
    company: "Lokaci Innovations & Technologies",
    place: "Noida",
    points: [
      "Built CRM, ERP, job-portal and multi-tenant SaaS products with React, Next.js, Node.js, MongoDB and MySQL.",
      "Secure REST APIs with JWT, validation middleware, role-based access and central error handling.",
      "Handled the full cycle: debugging, testing, deployment and production fixes.",
    ],
  },
  {
    period: "Aug 2023 to Sept 2023",
    role: "Web Developer Intern",
    company: "OctaNet Services",
    place: "Remote",
    points: ["Built a responsive food-delivery landing page with HTML, CSS and JavaScript."],
  },
];

export const education = {
  school: "R D Engineering College, Ghaziabad",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2020 to 2024",
};

export const certifications = [
  {
    name: "React: The Complete Guide (incl. Next.js, Redux)",
    issuer: "Udemy",
    date: "July 2025",
    href: "https://www.udemy.com/certificate/UC-9665f143-9798-4172-9f7a-79a18d56710b/",
  },
  {
    name: "AWS Academy Cloud Architecting",
    issuer: "AWS Academy",
    date: "July 2023",
    href: "https://www.credly.com/badges/45d6951c-e313-4afe-a3a5-bd79310f8e04/print",
  },
  {
    name: "MySQL Basics",
    issuer: "Great Learning",
    date: "Sept 2023",
    href: "https://www.mygreatlearning.com/certificate/CNJHZHFM",
  },
];
