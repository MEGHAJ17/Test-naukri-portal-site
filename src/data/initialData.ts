import { Job, Application } from '../types';

export const INITIAL_JOBS: Job[] = [
  {
    id: 'mnc-google-1',
    title: 'Frontend Software Engineer',
    company: 'Google',
    logo: 'G',
    companyType: 'mnc',
    salary: '₹18,00,000 - ₹24,00,000 / year',
    description: 'We are looking for a Software Engineer to join our Google Search UX team. In this role, you will build responsive, lightning-fast interfaces that millions of users interact with daily. The work involves optimizing performance, writing secure client-side state, and collaborating with designers to create intuitive customer journeys. No expectation of overwork; we respect standard 40-hour work weeks and value product quality above artificial rush.',
    requirements: [
      'Proficient with modern HTML, CSS, JavaScript, and React or Angular',
      '2+ years of experience building accessible interfaces (WCAG compliance)',
      'Basic knowledge of browser networking, caching, and DOM optimization'
    ],
    status: 'open',
    location: 'Bengaluru, Karnataka (Hybrid)',
    experienceNeeded: '2 - 5 Years',
    postedDate: '2026-05-28',
    referralContact: 'Ananya Sharma, Senior Engineering Manager (Search UX)',
    contactEmail: 'ananya.sharma@google.com'
  },
  {
    id: 'mnc-tcs-1',
    title: 'Senior systems engineer (Java Core)',
    company: 'Tata Consultancy Services',
    logo: 'T',
    companyType: 'mnc',
    salary: '₹8,50,000 - ₹12,00,000 / year',
    description: 'This is a dedicated role for backend development within our banking enterprise platform division. You will manage and scale Spring Boot microservices, maintain relational databases, and collaborate with onshore client delivery leads. We specify accurate skill definitions: there is no demand to know 15 different frameworks or maintain 24/7 on-call schedules single-handedly. Reasonable expectations with balanced team load distribution.',
    requirements: [
      'Strong grasp of Core Java, Multithreading, and Spring Boot framework',
      '4+ years of professional software development experience',
      'Solid experience writing SQL queries and tuning database schemas'
    ],
    status: 'open',
    location: 'Mumbai, Maharashtra',
    experienceNeeded: '4 - 7 Years',
    postedDate: '2026-05-30',
    referralContact: 'Rajesh Nair, VP of Enterprise Delivery',
    contactEmail: 'rajesh.nair@tcs.com'
  },
  {
    id: 'mnc-microsoft-1',
    title: 'Cloud Solutions Architect',
    company: 'Microsoft',
    logo: 'M',
    companyType: 'mnc',
    salary: '₹26,00,000 - ₹35,00,000 / year',
    description: 'Help enterprise clients architect scalable cloud infrastructures on Azure. This role focuses on active consulting, translating technical blueprints to IT teams, and designing hybrid networking architectures. This job has been successfully filled internally by an employee referral. We display this status transparently so applicants do not waste fresh credits or custom resume tailoring.',
    requirements: [
      'Deep understanding of Virtual Machines, Kubernetes, and VPC networking',
      'Prior consulting role or client-facing technical advisory experience',
      ' Azure Solutions Architect Expert certification is a plus but not mandatory'
    ],
    status: 'filled_referral',
    location: 'Hyderabad, Telangana (Remote)',
    experienceNeeded: '5 - 10 Years',
    postedDate: '2026-05-15',
    referralContact: 'Vikram Grover, Azure Lead Recruiter',
    contactEmail: 'vikram.grover@microsoft.com'
  },
  {
    id: 'startup-devflow-1',
    title: 'Full Stack Engineer (Svelte & Node)',
    company: 'DevFlow Inc.',
    logo: 'D',
    companyType: 'startup',
    salary: '₹14,00,000 - ₹20,00,000 / year',
    description: 'We are a fast-paced team building developer-productivity dashboards. As an early engineer, you will own features end-to-end: wireframing frontend components, creating relational tables in PostgreSQL, and deploying services. Great learning ecosystem, equity options available, and a highly collaborative team workspace.',
    requirements: [
      'Experience with modern reactive SPAs (React, Svelte, or Vue)',
      'Capable of writing clean Node.js APIs (Express, Fastify)',
      'Enthusiastic about fast developer tooling and shipping code daily'
    ],
    status: 'open',
    location: 'Bengaluru (Indiranagar)',
    experienceNeeded: '1 - 3 Years',
    postedDate: '2026-05-29',
    contactEmail: 'founders@devflow.io'
  },
  {
    id: 'startup-quickcart-1',
    title: 'Lead Mobile-App Developer (React Native)',
    company: 'QuickCart',
    logo: 'Q',
    companyType: 'startup',
    salary: '₹18,00,000 - ₹25,00,000 / year',
    description: 'QuickCart is building hyper-local quick-delivery infrastructure. You will optimize our rider tracking app, refine offline sync, and integrate location APIs. Highly responsive, energetic startup culture. We need someone who enjoys hands-on debugging on live devices and looking for a high-impact role.',
    requirements: [
      'Proficient with React Native, TypeScript, and state management (Zustand/Redux)',
      'Comfortable implementing Google Maps API, background geolocation, and push triggers',
      'Has shipped at least two production apps on Apple App Store or Google Play Store'
    ],
    status: 'open',
    location: 'Pune (Koregaon Park)',
    experienceNeeded: '3 - 6 Years',
    postedDate: '2026-05-25',
    contactEmail: 'jobs@quickcart.space'
  },
  {
    id: 'startup-zephyr-1',
    title: 'AI Engineering Specialist',
    company: 'Zephyr Health AI',
    logo: 'Z',
    companyType: 'startup',
    salary: '₹22,00,000 - ₹30,00,000 / year',
    description: 'We analyze electronic health records to predict diagnostic patterns using small localized LLMs. You will pipeline data into vector databases, fine-tune models, and manage deployment latency. Generous options package.',
    requirements: [
      'Basic understanding of Vector DBs (Chroma/Pinecone) and LLM Orchestration (LangChain/LlamaIndex)',
      'Strong Python programming skills and experience with PyTorch or Transformers',
      'Interest in HIPAA compliance and private data processing protocols'
    ],
    status: 'open',
    location: 'Noida, UP (Hybrid)',
    experienceNeeded: '2 - 5 Years',
    postedDate: '2026-05-20',
    contactEmail: 'hiring@zephyrhealth.ai'
  },
  {
    id: 'mnc-infosys-1',
    title: 'Lead security operations analyst',
    company: 'Infosys',
    logo: 'I',
    companyType: 'private',
    salary: '₹11,00,000 - ₹15,50,000 / year',
    description: 'Join our cybersecurity command center overseeing infrastructure defense for European banking clients. This position has been successfully filled through internal promotion. Listed for regulatory auditing clarity.',
    requirements: [
      'Ethical hacking, penetration testing or SOC operations experience',
      'Solid familiarity with firewall rules, SIEM platforms, and incident logging',
      'Excellent report-writing skills and cross-regional meeting coordination'
    ],
    status: 'filled_internal',
    location: 'Bengaluru, India',
    experienceNeeded: '5 - 8 Years',
    postedDate: '2026-05-18',
    referralContact: 'Shrivas Rao, SecOps Regional Lead',
    contactEmail: 'shrivas.rao@infosys.com'
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app-1',
    jobId: 'startup-devflow-1',
    jobTitle: 'Full Stack Engineer (Svelte & Node)',
    companyName: 'DevFlow Inc.',
    companyType: 'startup',
    candidateName: 'Amit Patel',
    candidateEmail: 'amit.patel@gmail.com',
    candidatePhone: '+91 98765 43210',
    candidateExperience: '2.5 Years',
    candidateSkills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript'],
    candidateResume: 'I have been working as a Full Stack Developer for 2.5 years, creating SaaS administrative systems. I love optimizing Postgres query speeds, writing clean TypeScript APIs, and I am highly interested in switching to Svelte for developer tooling dashboards.',
    status: 'applied',
    appliedDate: '2026-05-30'
  },
  {
    id: 'app-2',
    jobId: 'startup-devflow-1',
    jobTitle: 'Full Stack Engineer (Svelte & Node)',
    companyName: 'DevFlow Inc.',
    companyType: 'startup',
    candidateName: 'Neha Deshmukh',
    candidateEmail: 'neha.deshmukh@outlook.com',
    candidatePhone: '+91 87654 32109',
    candidateExperience: '3 Years',
    candidateSkills: ['Svelte', 'Node.js', 'Express', 'MongoDB'],
    candidateResume: 'Skilled Javascript engineer with 3 years of building interactive web tools. I have hands-on production experience with Svelte, creating fluid data charts and complex dashboard flows. Passionate about sleek designs.',
    status: 'screening',
    appliedDate: '2026-05-29'
  },
  {
    id: 'app-3',
    jobId: 'startup-quickcart-1',
    jobTitle: 'Lead Mobile-App Developer (React Native)',
    companyName: 'QuickCart',
    companyType: 'startup',
    candidateName: 'Sanjay Kumar',
    candidateEmail: 'sanjay.k@hotmail.com',
    candidatePhone: '+91 76543 21098',
    candidateExperience: '5 Years',
    candidateSkills: ['React Native', 'Zustand', 'TypeScript', 'Google Maps API'],
    candidateResume: 'Mobile developer of 5 years. Managed rider apps for last-mile logistics for 2 years prior. Expertise includes background localization triggers, caching geographical points, and smooth offline syncing in unstable networks.',
    status: 'interviewing',
    interviewDate: '2026-06-03T10:30',
    interviewType: 'technical',
    interviewLink: 'https://meet.google.com/abc-defg-hij',
    appliedDate: '2026-05-26',
    notes: 'Strong alignment with our stack. Excited for the technical round.'
  },
  {
    id: 'app-4',
    jobId: 'startup-zephyr-1',
    jobTitle: 'AI Engineering Specialist',
    companyName: 'Zephyr Health AI',
    companyType: 'startup',
    candidateName: 'Dr. Aris Rawat',
    candidateEmail: 'aris.rawat@research.edu',
    candidatePhone: '+91 95432 10987',
    candidateExperience: '4 Years',
    candidateSkills: ['Python', 'PyTorch', 'Transformers', 'Vector Database'],
    candidateResume: 'Recent Postdoc in bio-informatics. Working with LLM parameter tailoring for custom healthcare documentation pipelines. Shipped several models on HuggingFace and have clean proficiency in Python.',
    status: 'offered',
    appliedDate: '2026-05-21',
    notes: 'Offered visual salary benchmark of ₹25L + options. Awaiting acceptance.'
  }
];
