import {
  Stethoscope,
  Zap,
  Palette,
  Code,
  BookOpen,
  Users,
  Award,
  Target,
  TrendingUp,
  Building2,
  Briefcase,
  Brain,
  Microscope,
  Home,
  BarChart3,
  Shield,
  Gavel,
  Cpu,
  Lightbulb,
} from "lucide-react"

export interface RoadmapStep {
  title: string
  description: string
  duration: string
  skills: string[]
  activities: string[]
}

export interface CareerData {
  id: string
  title: string
  slug: string
  tagline: string
  icon: any
  color: string
  category: "Medical" | "Engineering" | "Commerce" | "Arts" | "Science" | "Design" | "Business" | "Public Service"
  description: string
  overview: string
  salary_range: string
  job_growth: string
  required_education: string[]
  core_skills: string[]
  roadmap: RoadmapStep[]
  opportunities: string[]
  mentors_count: number
  resources: {
    title: string
    description: string
    url?: string
  }[]
  popular?: boolean
}

export const careersData: CareerData[] = [
  // MEDICAL STREAM
  {
    id: "doctor",
    title: "Doctor",
    slug: "doctor",
    tagline: "Pathway to learn from experts",
    icon: Stethoscope,
    color: "from-red-400 to-pink-500",
    category: "Medical",
    description: "Become a healthcare professional dedicated to saving lives and improving patient well-being.",
    overview:
      "Medicine is a noble profession focused on diagnosing, treating, and preventing illnesses. Doctors work in diverse settings from hospitals and clinics to research laboratories and public health organizations.",
    salary_range: "$180,000 - $450,000+ per year",
    job_growth: "Steady growth with high demand",
    required_education: [
      "High School Diploma/12th Pass",
      "NEET Examination (India)",
      "Bachelor of Medicine, Bachelor of Surgery (5.5 years)",
      "Internship (1 year)",
      "Medical License",
    ],
    core_skills: [
      "Critical thinking",
      "Attention to detail",
      "Empathy and communication",
      "Problem-solving",
      "Scientific knowledge",
      "Time management",
    ],
    roadmap: [
      {
        title: "Class 8-10: Foundation Building",
        description: "Build a strong foundation in science, particularly Biology and Chemistry",
        duration: "3 Years",
        skills: ["Biology concepts", "Chemistry fundamentals", "English communication", "Mathematics"],
        activities: [
          "Focus on Science subjects",
          "Join science clubs at school",
          "Read medical books and documentaries",
          "Volunteer at local health centers",
        ],
      },
      {
        title: "Class 11-12: Preparation & Specialization",
        description: "Prepare for NEET and develop deeper knowledge in Biology",
        duration: "2 Years",
        skills: [
          "NEET examination skills",
          "Advanced biology",
          "Chemistry mastery",
          "Physics applications",
        ],
        activities: [
          "Enroll in NEET coaching classes",
          "Daily practice of NEET question papers",
          "Internship at hospitals or clinics",
          "Medical camps and health awareness programs",
        ],
      },
      {
        title: "NEET Preparation & Medical College",
        description: "Clear NEET exam and get admission to medical college",
        duration: "6-12 Months",
        skills: [
          "Exam strategy",
          "Time management under pressure",
          "Subject mastery",
          "Interview skills",
        ],
        activities: [
          "Mock tests weekly",
          "Previous year papers",
          "Counseling and college selection",
          "Medical college orientation",
        ],
      },
      {
        title: "MBBS Degree (5.5 Years)",
        description: "Complete comprehensive medical education and clinical training",
        duration: "5.5 Years",
        skills: [
          "Clinical examination",
          "Diagnosis and treatment",
          "Surgery basics",
          "Patient care",
          "Medical ethics",
        ],
        activities: [
          "Theoretical classes and practicals",
          "Hospital rotations and clinical postings",
          "Research projects",
          "Exams and assessments",
        ],
      },
      {
        title: "Internship & Specialization",
        description: "Complete mandatory internship and pursue specialization if desired",
        duration: "1-3+ Years",
        skills: ["Independent practice", "Specialization knowledge", "Leadership", "Research"],
        activities: [
          "Full-time clinical work as intern",
          "Medical licensing examination",
          "Choose specialization",
          "Post-graduation studies (MD/MS)",
        ],
      },
    ],
    opportunities: [
      "General Practice / Family Medicine",
      "Surgery",
      "Pediatrics",
      "Cardiology",
      "Neurology",
      "Orthopedics",
      "Public Health",
      "Medical Research",
      "Hospital Administration",
      "Telemedicine",
    ],
    mentors_count: 24,
    resources: [
      {
        title: "NEET Official Website",
        description: "Official NEET exam information and registration",
      },
      {
        title: "Medical Council of India",
        description: "Guidelines and regulations for medical education in India",
      },
      {
        title: "Medical Career Books",
        description: "Books on career guidance for aspiring doctors",
      },
    ],
    popular: true,
  },
  {
    id: "dentist",
    title: "Dentist",
    slug: "dentist",
    tagline: "Brighten smiles, improve health",
    icon: Stethoscope,
    color: "from-emerald-400 to-teal-500",
    category: "Medical",
    description: "Become a dental professional specializing in oral health and hygiene.",
    overview: "Dentists diagnose and treat teeth and gum diseases. They work in clinics, hospitals, and research settings.",
    salary_range: "₹50,000 - ₹200,000+ per month",
    job_growth: "Growing with increasing health awareness",
    required_education: [
      "12th Pass with Science",
      "NEET Examination",
      "Bachelor of Dental Surgery (4 years)",
      "Internship (1 year)",
    ],
    core_skills: [
      "Precision and attention to detail",
      "Patient communication",
      "Scientific knowledge",
      "Steady hands",
      "Empathy",
    ],
    roadmap: [
      {
        title: "Class 8-10: Science Foundation",
        description: "Strong foundation in Biology and Chemistry",
        duration: "3 Years",
        skills: ["Biology", "Chemistry", "Physics basics"],
        activities: [
          "Excel in science subjects",
          "Learn about dental health",
          "Visit dentist clinics for awareness",
        ],
      },
      {
        title: "Class 11-12: NEET Preparation",
        description: "Focused preparation for NEET exam",
        duration: "2 Years",
        skills: ["NEET subjects", "Biology mastery", "Mock tests"],
        activities: [
          "Coaching for NEET",
          "Practice previous papers",
          "Observe dental procedures",
        ],
      },
      {
        title: "BDS Degree",
        description: "Complete Bachelor of Dental Surgery",
        duration: "4 Years",
        skills: ["Dental procedures", "Patient care", "Clinical skills"],
        activities: [
          "Classroom and lab work",
          "Patient interactions",
          "Dental camps",
          "Research projects",
        ],
      },
      {
        title: "Internship & Practice",
        description: "Hands-on training and start practice",
        duration: "1-2 Years",
        skills: ["Independent practice", "Business management"],
        activities: [
          "Hospital internship",
          "License examination",
          "Set up clinic or join existing",
        ],
      },
    ],
    opportunities: [
      "General Dentistry",
      "Orthodontics",
      "Periodontics",
      "Endodontics",
      "Pediatric Dentistry",
      "Dental Research",
      "Dental Education",
      "Implant Specialist",
    ],
    mentors_count: 12,
    resources: [
      {
        title: "Dental Council of India",
        description: "Official guidelines for dental education",
      },
      {
        title: "NEET for Dental Courses",
        description: "Specific NEET guidelines for dental aspirants",
      },
    ],
  },
  {
    id: "nurse",
    title: "Nurse",
    slug: "nurse",
    tagline: "Care with compassion and skill",
    icon: Stethoscope,
    color: "from-blue-400 to-cyan-500",
    category: "Medical",
    description: "Become a healthcare professional providing patient care and support.",
    overview: "Nurses are essential healthcare professionals who provide patient care, support doctors, and ensure hospital operations.",
    salary_range: "₹25,000 - ₹80,000+ per month",
    job_growth: "Very high demand both in India and abroad",
    required_education: [
      "12th Pass with Science",
      "Bachelor of Science in Nursing (4 years) or Diploma (3 years)",
      "Nursing License",
    ],
    core_skills: [
      "Compassion and empathy",
      "Patient care",
      "Medical knowledge",
      "Communication",
      "Problem-solving",
      "Emotional strength",
    ],
    roadmap: [
      {
        title: "Class 8-10: Science & Soft Skills",
        description: "Build science foundation and develop caring attitude",
        duration: "3 Years",
        skills: ["Biology", "Chemistry", "Communication", "Empathy"],
        activities: [
          "Excel in science",
          "Volunteer in healthcare settings",
          "Develop soft skills",
          "Learn first aid",
        ],
      },
      {
        title: "Class 11-12: Nursing Entrance Preparation",
        description: "Prepare for nursing entrance exams",
        duration: "2 Years",
        skills: ["Entrance exam preparation", "Advanced biology"],
        activities: [
          "Take coaching for NEET/State entrance",
          "Practice entrance papers",
          "Hospital visits and internships",
        ],
      },
      {
        title: "BSc Nursing / Diploma in Nursing",
        description: "Complete nursing degree program",
        duration: "3-4 Years",
        skills: [
          "Patient care",
          "Clinical skills",
          "Medical procedures",
          "Patient communication",
        ],
        activities: [
          "Classroom theoretical learning",
          "Hospital clinical practice",
          "Skill development labs",
          "Community health programs",
        ],
      },
      {
        title: "Internship & Career",
        description: "Start professional nursing career",
        duration: "Ongoing",
        skills: ["Independent nursing", "Specialization", "Leadership"],
        activities: [
          "Hospital internship",
          "Get nursing license",
          "Work as staff nurse",
          "Pursue specialization if desired",
        ],
      },
    ],
    opportunities: [
      "Hospital Nurse",
      "Community Health Nurse",
      "Mental Health Nurse",
      "Pediatric Nurse",
      "ICU Nurse",
      "Operation Theatre Nurse",
      "Nursing Educator",
      "Nurse Manager",
      "Abroad Opportunities (UK, USA, Australia, Middle East)",
    ],
    mentors_count: 15,
    resources: [
      {
        title: "Indian Nursing Council",
        description: "Official nursing education guidelines",
      },
      {
        title: "Nursing Schools Directory",
        description: "List of reputable nursing colleges",
      },
    ],
  },

  // ENGINEERING STREAM
  {
    id: "engineer",
    title: "Software Engineer",
    slug: "engineer",
    tagline: "Build the future with technology",
    icon: Zap,
    color: "from-yellow-400 to-orange-500",
    category: "Engineering",
    description: "Design and build innovative solutions that shape the world through technology and infrastructure.",
    overview:
      "Engineering is a diverse field combining science, mathematics, and creativity to solve real-world problems. Engineers design, build, and improve machines, structures, and systems that benefit society.",
    salary_range: "₹50,000 - ₹200,000+ per month",
    job_growth: "Strong demand across all sectors",
    required_education: [
      "High School Diploma/12th Pass (Math & Science)",
      "JEE Main/Advanced (in India)",
      "Bachelor's Degree in Engineering (4 years)",
      "Optional: Master's Degree",
    ],
    core_skills: [
      "Mathematics and Physics",
      "Problem-solving",
      "Analytical thinking",
      "Computer skills",
      "Creativity",
      "Teamwork",
      "Communication",
    ],
    roadmap: [
      {
        title: "Class 8-10: Science Foundation",
        description: "Build strong fundamentals in Mathematics and Science",
        duration: "3 Years",
        skills: ["Mathematics", "Physics", "Chemistry", "Problem-solving"],
        activities: [
          "Excel in Maths and Science",
          "Participate in science olympiads",
          "Build simple projects",
          "Learn coding basics",
        ],
      },
      {
        title: "Class 11-12: JEE Preparation",
        description: "Intensive preparation for JEE Main and Advanced",
        duration: "2 Years",
        skills: [
          "Advanced mathematics",
          "Physics problem-solving",
          "Chemistry concepts",
          "Exam strategy",
        ],
        activities: [
          "Join JEE coaching institute",
          "Solve practice papers daily",
          "Participate in competitions",
          "Learn coding (Python/C++)",
        ],
      },
      {
        title: "JEE Exam & College Selection",
        description: "Clear JEE and choose engineering discipline",
        duration: "6-12 Months",
        skills: ["Test-taking skills", "Decision-making", "Time management"],
        activities: [
          "Mock exams weekly",
          "Counseling for college selection",
          "Choose engineering branch",
          "College admission process",
        ],
      },
      {
        title: "Bachelor's Degree (4 Years)",
        description: "Complete comprehensive engineering education",
        duration: "4 Years",
        skills: [
          "Core engineering concepts",
          "Programming",
          "System design",
          "Project management",
        ],
        activities: [
          "Attend classes and labs",
          "Work on projects and internships",
          "Participate in tech clubs",
          "Develop portfolio",
        ],
      },
      {
        title: "Specialization & Career",
        description: "Choose specialization and start professional career",
        duration: "Ongoing",
        skills: ["Domain expertise", "Leadership", "Innovation"],
        activities: [
          "Internships at companies",
          "Build real-world projects",
          "Optional master's degree",
          "Start working as graduate engineer",
        ],
      },
    ],
    opportunities: [
      "Software Engineer",
      "Civil Engineer",
      "Mechanical Engineer",
      "Electrical Engineer",
      "Aerospace Engineer",
      "Data Engineer",
      "DevOps Engineer",
      "Robotics Engineer",
      "IoT Developer",
      "Startup Founder",
    ],
    mentors_count: 32,
    resources: [
      {
        title: "JEE Main Official Website",
        description: "JEE exam information and application portal",
      },
      {
        title: "Engineering Colleges Directory",
        description: "List of top engineering colleges in India",
      },
      {
        title: "Online Learning Platforms",
        description: "Coursera, edX, and other platforms for learning",
      },
    ],
    popular: true,
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    slug: "data-scientist",
    tagline: "Unlock insights from data",
    icon: Brain,
    color: "from-purple-400 to-indigo-500",
    category: "Engineering",
    description: "Use data and AI to solve complex business problems and drive innovation.",
    overview:
      "Data Scientists analyze complex data to help organizations make informed decisions. They combine statistics, programming, and domain expertise.",
    salary_range: "₹80,000 - ₹300,000+ per month",
    job_growth: "Extremely high demand and rapidly growing",
    required_education: [
      "12th Pass with Math & Science",
      "BTech/BSc in CS/IT or related field (4 years)",
      "Programming and statistics knowledge",
      "Optional: M.Tech or specialized courses",
    ],
    core_skills: [
      "Statistics and mathematics",
      "Programming (Python, R)",
      "Machine learning",
      "Data analysis",
      "Problem-solving",
      "Communication",
    ],
    roadmap: [
      {
        title: "Class 8-10: Math Foundation",
        description: "Strong foundation in Mathematics and logic",
        duration: "3 Years",
        skills: ["Mathematics", "Statistics basics", "Logical thinking"],
        activities: [
          "Excel in mathematics",
          "Learn data interpretation",
          "Participate in math competitions",
          "Explore coding basics",
        ],
      },
      {
        title: "Class 11-12: Advanced Math & Coding",
        description: "Advanced mathematics and introduction to programming",
        duration: "2 Years",
        skills: ["Advanced calculus", "Statistics", "Python basics"],
        activities: [
          "Learn Python programming",
          "Study statistics and probability",
          "Work with datasets",
          "Build small projects",
        ],
      },
      {
        title: "BTech/BSc in CS/IT",
        description: "Complete engineering or science degree",
        duration: "4 Years",
        skills: [
          "Database management",
          "Machine learning",
          "Data visualization",
          "Big data tools",
        ],
        activities: [
          "Advanced programming courses",
          "Statistics and probability",
          "Machine learning projects",
          "Internships with data teams",
        ],
      },
      {
        title: "Specialization & Career",
        description: "Specialize in data science and start career",
        duration: "Ongoing",
        skills: ["AI/ML mastery", "Cloud platforms", "Business analytics"],
        activities: [
          "Kaggle competitions",
          "Real-world projects",
          "Industry internships",
          "Build professional portfolio",
        ],
      },
    ],
    opportunities: [
      "Data Scientist",
      "Machine Learning Engineer",
      "AI Researcher",
      "Analytics Engineer",
      "Business Analyst",
      "Research Scientist",
      "Data Engineer",
      "Product Analyst",
    ],
    mentors_count: 28,
    resources: [
      {
        title: "Kaggle",
        description: "Datasets and competitions for learning",
      },
      {
        title: "Andrew Ng's Courses",
        description: "Machine learning and deep learning courses",
      },
      {
        title: "Fast.ai",
        description: "Practical deep learning for coders",
      },
    ],
  },
  {
    id: "coder",
    title: "Web Developer",
    slug: "coder",
    tagline: "Master programming and innovation",
    icon: Code,
    color: "from-blue-400 to-cyan-500",
    category: "Engineering",
    description: "Write code that powers applications and systems, turning innovative ideas into functional reality.",
    overview:
      "Web developers create websites and web applications used by billions. They combine design, functionality, and user experience.",
    salary_range: "₹40,000 - ₹150,000+ per month",
    job_growth: "Extremely high demand across all industries",
    required_education: [
      "High School Diploma",
      "Computer Science Knowledge (self-taught or formal)",
      "Bootcamp or Degree (optional)",
    ],
    core_skills: [
      "Programming languages (JavaScript, Python, Java, C++)",
      "Problem-solving",
      "Logical thinking",
      "Web technologies",
      "Database management",
      "Git/Version control",
    ],
    roadmap: [
      {
        title: "Class 8-10: Programming Basics",
        description: "Learn fundamentals of programming and computer science",
        duration: "3 Years",
        skills: [
          "Python/C++ basics",
          "Programming logic",
          "Problem-solving",
          "Computer fundamentals",
        ],
        activities: [
          "Learn Python (beginner-friendly)",
          "Solve coding challenges on Codechef",
          "Understand data types and loops",
          "Create simple programs",
        ],
      },
      {
        title: "Class 11-12: Core Concepts & Web Development",
        description: "Deepen programming knowledge and learn web development",
        duration: "2 Years",
        skills: [
          "Data structures",
          "Algorithms",
          "HTML/CSS/JavaScript",
          "Object-oriented programming",
        ],
        activities: [
          "Master data structures and algorithms",
          "Learn JavaScript and web development",
          "Participate in competitive programming",
          "Build first projects and portfolio",
        ],
      },
      {
        title: "Specialization & Advanced Skills",
        description: "Choose area of specialization and deepen expertise",
        duration: "1-2 Years",
        skills: [
          "Advanced web frameworks (React, Vue, Angular)",
          "Backend development (Node.js, Python, Java)",
          "Databases (SQL, MongoDB, Firebase)",
        ],
        activities: [
          "Enroll in coding bootcamp (optional)",
          "Take courses on Udemy, Codecademy",
          "Build 3-5 substantial projects",
          "Learn system design concepts",
        ],
      },
      {
        title: "Project Building & Internships",
        description: "Build real-world projects and gain professional experience",
        duration: "1-2 Years",
        skills: [
          "Full-stack development",
          "Debugging and optimization",
          "Team collaboration",
          "Code review practices",
        ],
        activities: [
          "Freelance on Upwork and Fiverr",
          "Contribute to open-source projects on GitHub",
          "Internship at tech companies",
          "Build personal products",
        ],
      },
      {
        title: "Professional Development",
        description: "Start career and continue learning and growing",
        duration: "Ongoing",
        skills: ["Leadership", "Architecture design", "Mentoring", "Innovation"],
        activities: [
          "Work as Web Developer at company",
          "Continue learning new technologies",
          "Advance to Senior/Lead roles",
          "Optional: Start own tech startup",
        ],
      },
    ],
    opportunities: [
      "Frontend Developer",
      "Backend Developer",
      "Full-Stack Developer",
      "Mobile App Developer (iOS/Android)",
      "DevOps Engineer",
      "Cloud Architect",
      "Game Developer",
      "Startup Founder",
    ],
    mentors_count: 42,
    resources: [
      {
        title: "Codecademy",
        description: "Interactive coding courses and projects",
      },
      {
        title: "LeetCode",
        description: "Coding interview preparation platform",
      },
      {
        title: "GitHub",
        description: "Version control and open-source collaboration",
      },
    ],
    popular: true,
  },

  // COMMERCE STREAM
  {
    id: "ca",
    title: "Chartered Accountant (CA)",
    slug: "ca",
    tagline: "Master financial excellence",
    icon: BarChart3,
    color: "from-green-400 to-emerald-500",
    category: "Commerce",
    description: "Become a financial expert managing accounts, audits, and financial planning.",
    overview:
      "Chartered Accountants are highly qualified finance professionals trusted to manage financial statements, taxes, and audits. CAs work in firms, corporations, or independently.",
    salary_range: "₹50,000 - ₹300,000+ per month",
    job_growth: "Strong and consistent demand",
    required_education: [
      "12th Pass (Commerce stream preferred)",
      "CA Foundation (4 months)",
      "CA Intermediate (8 months)",
      "Articleship (3 years)",
      "CA Final",
    ],
    core_skills: [
      "Financial analysis",
      "Attention to detail",
      "Mathematical aptitude",
      "Law knowledge",
      "Communication",
      "Ethics",
    ],
    roadmap: [
      {
        title: "Class 8-10: Commerce Foundation",
        description: "Learn basics of business and economics",
        duration: "3 Years",
        skills: ["Mathematics", "Business awareness", "Economics basics"],
        activities: [
          "Excel in mathematics",
          "Learn about business",
          "Understand economics",
          "Develop analytical skills",
        ],
      },
      {
        title: "Class 11-12: Commerce Stream",
        description: "Study Commerce with Accounting and Economics",
        duration: "2 Years",
        skills: ["Accounting basics", "Economics", "Business studies"],
        activities: [
          "Study Accountancy",
          "Learn business practices",
          "Develop financial literacy",
          "Prepare for CA registration",
        ],
      },
      {
        title: "CA Foundation & Intermediate",
        description: "Complete CA Foundation and Intermediate levels",
        duration: "1.5-2 Years",
        skills: [
          "Financial accounting",
          "Taxation",
          "Audit",
          "Cost accounting",
        ],
        activities: [
          "Study CA Foundation (4 months)",
          "Prepare for Intermediate exam",
          "Understand taxation",
          "Learn audit procedures",
        ],
      },
      {
        title: "Articleship Training",
        description: "Practical training period as articleship student",
        duration: "3 Years",
        skills: [
          "Practical accounting",
          "Tax planning",
          "Audit execution",
          "Client management",
        ],
        activities: [
          "Work under qualified CA mentor",
          "Handle real client accounts",
          "Study CA Final",
          "Develop professional skills",
        ],
      },
      {
        title: "CA Final & Practice",
        description: "Complete CA Final and start professional practice",
        duration: "Ongoing",
        skills: ["Advanced taxation", "Audit", "Financial strategy"],
        activities: [
          "Clear CA Final exam",
          "Join CA firm or establish practice",
          "Build client base",
          "Continue professional development",
        ],
      },
    ],
    opportunities: [
      "Auditing",
      "Taxation",
      "Financial Advisory",
      "Corporate Accounting",
      "Forensic Accounting",
      "Insolvency Professional",
      "Tax Consultant",
      "Independent Practice",
    ],
    mentors_count: 18,
    resources: [
      {
        title: "Institute of Chartered Accountants of India",
        description: "Official CA education authority",
      },
      {
        title: "CA Study Materials",
        description: "Official study guides and previous papers",
      },
    ],
  },
  {
    id: "cs",
    title: "Company Secretary (CS)",
    slug: "cs",
    tagline: "Lead corporate governance",
    icon: Briefcase,
    color: "from-amber-400 to-orange-500",
    category: "Commerce",
    description: "Manage corporate compliance, governance, and legal matters.",
    overview:
      "Company Secretaries ensure proper compliance with corporate laws and governance standards. They are key to a company's legal and administrative functions.",
    salary_range: "₹40,000 - ₹150,000+ per month",
    job_growth: "Growing with increasing regulatory requirements",
    required_education: [
      "12th Pass",
      "Bachelor's Degree (any stream)",
      "CS Foundation (after graduation)",
      "CS Intermediate and Final",
      "Practical Training",
    ],
    core_skills: [
      "Legal knowledge",
      "Compliance awareness",
      "Communication",
      "Organizational skills",
      "Attention to detail",
    ],
    roadmap: [
      {
        title: "Class 8-12: General Education",
        description: "Complete school education with focus on English and Social Science",
        duration: "5 Years",
        skills: ["Legal awareness", "Communication", "Business knowledge"],
        activities: [
          "Study well in all subjects",
          "Develop communication skills",
          "Learn about governance",
        ],
      },
      {
        title: "Bachelor's Degree",
        description: "Complete any bachelor's degree",
        duration: "3 Years",
        skills: ["Subject knowledge", "Professional skills"],
        activities: [
          "Study any undergraduate course",
          "Develop analytical skills",
          "Understand business environment",
        ],
      },
      {
        title: "CS Foundation & Intermediate",
        description: "Register and complete CS Foundation and Intermediate",
        duration: "1-2 Years",
        skills: [
          "Corporate law",
          "Compliance",
          "Secretarial practice",
          "Company law",
        ],
        activities: [
          "Register as CS student",
          "Study company law",
          "Learn compliance requirements",
          "Prepare for exams",
        ],
      },
      {
        title: "Practical Training & CS Final",
        description: "Undergo practical training and clear CS Final",
        duration: "3 Years",
        skills: [
          "Practical compliance",
          "Governance",
          "Legal drafting",
          "Corporate administration",
        ],
        activities: [
          "Work as CS trainee",
          "Handle company secretarial work",
          "Study CS Final",
          "Build professional experience",
        ],
      },
    ],
    opportunities: [
      "In-house Company Secretary",
      "Corporate Governance Consultant",
      "Compliance Officer",
      "Corporate Legal Advisor",
      "Secretarial Audit",
      "NGO Secretary",
      "Government Organizations",
    ],
    mentors_count: 10,
    resources: [
      {
        title: "Institute of Company Secretaries of India",
        description: "Official CS education and regulation authority",
      },
    ],
  },

  // ARTS STREAM
  {
    id: "lawyer",
    title: "Lawyer",
    slug: "lawyer",
    tagline: "Advocate for justice and rights",
    icon: Gavel,
    color: "from-indigo-400 to-purple-500",
    category: "Arts",
    description: "Become a legal professional fighting for justice and protecting rights.",
    overview:
      "Lawyers practice law, represent clients in courts, and provide legal advice. They work in law firms, courts, corporate sectors, or as independent practitioners.",
    salary_range: "₹40,000 - ₹500,000+ per month",
    job_growth: "Steady with emerging specializations",
    required_education: [
      "12th Pass (any stream)",
      "Bachelor of Laws (LLB) - 3 or 5 years",
      "Bar Council Registration",
      "Optional: Specialization/Master's",
    ],
    core_skills: [
      "Legal knowledge",
      "Reasoning and logic",
      "Communication and advocacy",
      "Research skills",
      "Ethical judgment",
    ],
    roadmap: [
      {
        title: "Class 8-10: General Foundation",
        description: "Build communication and reasoning skills",
        duration: "3 Years",
        skills: ["English communication", "Logic", "Current affairs awareness"],
        activities: [
          "Excel in English and Social Studies",
          "Develop debating skills",
          "Stay updated with current affairs",
          "Read about legal cases",
        ],
      },
      {
        title: "Class 11-12: Arts/Commerce Stream",
        description: "Study in Arts or Commerce stream",
        duration: "2 Years",
        skills: ["History/Political Science", "Economics", "English"],
        activities: [
          "Study History and Political Science",
          "Develop legal awareness",
          "Participate in debates",
          "Read law books",
        ],
      },
      {
        title: "Bachelor of Laws (LLB)",
        description: "Complete 3-year LLB after graduation or 5-year integrated course",
        duration: "3-5 Years",
        skills: [
          "Constitutional law",
          "Criminal law",
          "Civil law",
          "Legal drafting",
          "Research",
        ],
        activities: [
          "Study law subjects",
          "Moot courts and debates",
          "Internships at law firms",
          "Legal research projects",
        ],
      },
      {
        title: "Bar Admission & Practice",
        description: "Clear Bar examination and start legal practice",
        duration: "Ongoing",
        skills: ["Courtroom advocacy", "Client management", "Legal strategy"],
        activities: [
          "Clear All India Bar Examination",
          "Practice in courts or firms",
          "Build clientele",
          "Specialize in areas",
        ],
      },
    ],
    opportunities: [
      "Litigation Lawyer",
      "Corporate Lawyer",
      "Criminal Lawyer",
      "Family Law Specialist",
      "Constitutional Lawyer",
      "Tax Lawyer",
      "Intellectual Property Lawyer",
      "Judge (through UPSC)",
      "Legal Consultant",
    ],
    mentors_count: 20,
    resources: [
      {
        title: "Bar Council of India",
        description: "Official body regulating legal profession",
      },
      {
        title: "Law College Rankings",
        description: "Directory of law schools in India",
      },
    ],
  },
  {
    id: "journalist",
    title: "Journalist",
    slug: "journalist",
    tagline: "Tell stories that matter",
    icon: BookOpen,
    color: "from-rose-400 to-pink-500",
    category: "Arts",
    description: "Become a journalist reporting truth and shaping public discourse.",
    overview:
      "Journalists investigate, research, and report stories for newspapers, news channels, websites, and media outlets. They play a crucial role in an informed society.",
    salary_range: "₹30,000 - ₹200,000+ per month",
    job_growth: "Changing with digital media evolution",
    required_education: [
      "12th Pass (any stream)",
      "Bachelor's Degree (any subject)",
      "Diploma/Master's in Journalism",
    ],
    core_skills: [
      "Communication and writing",
      "Research and investigation",
      "Critical thinking",
      "Ethics",
      "Adaptability",
      "Quick learning",
    ],
    roadmap: [
      {
        title: "Class 8-10: Communication Skills",
        description: "Develop writing and communication abilities",
        duration: "3 Years",
        skills: [
          "English writing",
          "Reading comprehension",
          "Current affairs awareness",
        ],
        activities: [
          "Write for school magazine",
          "Participate in debates",
          "Read newspapers daily",
          "Develop writing skills",
        ],
      },
      {
        title: "Class 11-12: Subject Selection",
        description: "Choose subjects that help journalism",
        duration: "2 Years",
        skills: ["Advanced English", "Social Studies", "Communication"],
        activities: [
          "Study English literature and language",
          "History and current affairs",
          "Write articles and columns",
          "Start a school blog",
        ],
      },
      {
        title: "Bachelor's Degree",
        description: "Complete any bachelor's degree (ideally in Arts)",
        duration: "3 Years",
        skills: [
          "Subject expertise",
          "Research skills",
          "Communication",
          "Critical thinking",
        ],
        activities: [
          "Study humanities or social sciences",
          "Work for college magazine/newspaper",
          "Internship at news outlets",
          "Build portfolio of writing",
        ],
      },
      {
        title: "Journalism Diploma/Master's & Career",
        description: "Pursue journalism studies and start career",
        duration: "1-2 Years + Ongoing",
        skills: [
          "Investigative reporting",
          "News writing",
          "Video/multimedia journalism",
          "Editing",
        ],
        activities: [
          "Enroll in journalism course",
          "Internship at major news organizations",
          "Start freelance writing",
          "Build credibility in journalism",
        ],
      },
    ],
    opportunities: [
      "News Reporter",
      "Investigative Journalist",
      "News Editor",
      "Columnist",
      "Broadcast Journalist",
      "Digital Content Creator",
      "Documentary Filmmaker",
      "News Anchor",
      "Freelance Journalist",
    ],
    mentors_count: 14,
    resources: [
      {
        title: "Indian Press Council",
        description: "Code of conduct and guidelines for journalism",
      },
      {
        title: "Journalism Schools",
        description: "Top journalism institutes in India",
      },
    ],
  },
  {
    id: "teacher",
    title: "Teacher",
    slug: "teacher",
    tagline: "Shape future leaders and thinkers",
    icon: Users,
    color: "from-sky-400 to-blue-500",
    category: "Arts",
    description: "Become an educator nurturing young minds and creating positive change.",
    overview:
      "Teachers educate students, shape their character, and inspire learning. They work in schools, colleges, or coaching institutes, directly impacting society.",
    salary_range: "₹30,000 - ₹100,000+ per month",
    job_growth: "Consistent demand with government vacancies",
    required_education: [
      "12th Pass (any stream)",
      "Bachelor's Degree (in subject of interest)",
      "Bachelor of Education (B.Ed) or D.El.Ed",
      "Teacher Certification/License",
    ],
    core_skills: [
      "Subject knowledge",
      "Communication",
      "Patience and empathy",
      "Leadership",
      "Creativity",
      "Adaptability",
    ],
    roadmap: [
      {
        title: "Class 8-10: Interest Development",
        description: "Choose subject of interest and develop clarity",
        duration: "3 Years",
        skills: ["Subject knowledge", "Communication", "Mentoring ability"],
        activities: [
          "Excel in subject of choice",
          "Help junior students",
          "Participate in educational activities",
          "Develop teaching interest",
        ],
      },
      {
        title: "Class 11-12: Subject Mastery",
        description: "Master the subject you want to teach",
        duration: "2 Years",
        skills: ["Deep subject knowledge", "Teaching methods"],
        activities: [
          "Study subject thoroughly",
          "Tutor junior students",
          "Develop pedagogical interest",
          "Research teaching methods",
        ],
      },
      {
        title: "Bachelor's Degree",
        description: "Complete degree in your chosen subject",
        duration: "3 Years",
        skills: ["Subject expertise", "Research", "Analysis"],
        activities: [
          "Study degree program",
          "Engage in subject-specific projects",
          "Develop teaching portfolio",
          "Participate in education research",
        ],
      },
      {
        title: "B.Ed / Teacher Training & Career",
        description: "Complete teacher training and start teaching career",
        duration: "2 Years + Ongoing",
        skills: [
          "Pedagogy",
          "Classroom management",
          "Assessment",
          "Curriculum design",
        ],
        activities: [
          "Enroll in B.Ed program",
          "School internship and practice teaching",
          "Get teacher certification",
          "Apply for teaching positions",
        ],
      },
    ],
    opportunities: [
      "School Teacher (Primary/Secondary/Senior Secondary)",
      "College Lecturer",
      "Private Tutor/Coach",
      "Online Educator",
      "Educational Counselor",
      "Curriculum Designer",
      "Educational Administrator",
      "Government Teacher (through UPSC/State exams)",
    ],
    mentors_count: 22,
    resources: [
      {
        title: "National Council for Teacher Education",
        description: "Guidelines for teacher education in India",
      },
      {
        title: "State Teacher Recruitment",
        description: "Government teaching job notifications",
      },
    ],
  },

  // DESIGN STREAM
  {
    id: "designer",
    title: "UX/UI Designer",
    slug: "designer",
    tagline: "Create beautiful user experiences",
    icon: Palette,
    color: "from-pink-400 to-purple-500",
    category: "Design",
    description: "Transform ideas into visually stunning and user-friendly experiences across digital and physical products.",
    overview:
      "Designers create visual solutions, user interfaces, and experiences that are both beautiful and functional, impacting how millions of people interact with products.",
    salary_range: "₹40,000 - ₹150,000+ per month",
    job_growth: "Rapidly growing with digital transformation",
    required_education: [
      "High School Diploma",
      "Design Diploma or Bachelor's Degree (optional but recommended)",
      "Online Design Certifications",
    ],
    core_skills: [
      "Visual communication",
      "Design thinking",
      "User research",
      "Software proficiency (Figma, Adobe XD)",
      "Creativity",
      "Attention to detail",
      "Empathy",
    ],
    roadmap: [
      {
        title: "Class 8-10: Creative Foundation",
        description: "Develop artistic skills and creative thinking",
        duration: "3 Years",
        skills: [
          "Drawing and sketching",
          "Color theory",
          "Basic design principles",
          "Digital literacy",
        ],
        activities: [
          "Take art/design classes",
          "Explore design through online platforms",
          "Create digital art projects",
          "Study great designs and designers",
        ],
      },
      {
        title: "Class 11-12: Design Tools & Theory",
        description: "Learn design theory and start with design tools",
        duration: "2 Years",
        skills: [
          "Adobe Creative Suite basics",
          "Design principles",
          "Typography",
          "UI/UX fundamentals",
        ],
        activities: [
          "Learn Figma, Adobe XD, Photoshop",
          "Take online design courses",
          "Create personal design projects",
          "Build portfolio with 5-10 pieces",
        ],
      },
      {
        title: "Design Certifications & Skills",
        description: "Get certified and deepen design expertise",
        duration: "1-2 Years",
        skills: ["UX Design", "UI Design", "Web Design", "Interaction Design"],
        activities: [
          "Complete design bootcamps (Google UX Design, Interaction Design Foundation)",
          "Learn user research methods",
          "Master design tools",
          "Create case studies",
        ],
      },
      {
        title: "Freelance & Internships",
        description: "Build professional experience and portfolio",
        duration: "1-2 Years",
        skills: ["Client communication", "Project management", "Design systems"],
        activities: [
          "Freelance on Fiverr, Upwork, Dribbble",
          "Internship at design agencies or tech companies",
          "Contribute to open-source design projects",
          "Network with designers",
        ],
      },
      {
        title: "Professional Career",
        description: "Launch full-time career as professional designer",
        duration: "Ongoing",
        skills: ["Leadership", "Strategic thinking", "Innovation", "Design mentorship"],
        activities: [
          "Work as UX/UI Designer at companies",
          "Build personal brand on Dribbble/Behance",
          "Speak at design conferences",
          "Optional: Start design agency or product",
        ],
      },
    ],
    opportunities: [
      "UX/UI Designer",
      "Graphic Designer",
      "Web Designer",
      "Product Designer",
      "Interaction Designer",
      "Brand Designer",
      "Motion Designer",
      "Design Lead/Manager",
      "Design Consultant",
      "Design Educator",
    ],
    mentors_count: 18,
    resources: [
      {
        title: "Interaction Design Foundation",
        description: "Free UX/UI design courses and certifications",
      },
      {
        title: "Google UX Design Certificate",
        description: "Comprehensive UX design course on Coursera",
      },
      {
        title: "Design Portfolio Platforms",
        description: "Dribbble, Behance, and ArtStation for showcasing work",
      },
    ],
    popular: true,
  },
  {
    id: "architect",
    title: "Architect",
    slug: "architect",
    tagline: "Design spaces that inspire",
    icon: Home,
    color: "from-slate-400 to-gray-500",
    category: "Design",
    description: "Create innovative buildings and spaces that serve people and communities.",
    overview:
      "Architects design buildings, spaces, and structures. They combine creativity, technical knowledge, and understanding of human needs to create functional and beautiful environments.",
    salary_range: "₹50,000 - ₹250,000+ per month",
    job_growth: "Strong growth in construction and infrastructure",
    required_education: [
      "12th Pass with Science and Math",
      "Bachelor of Architecture (5 years)",
      "Practical Training (2-3 years)",
      "Professional License",
    ],
    core_skills: [
      "Design thinking",
      "Technical drawing",
      "3D visualization",
      "CAD software",
      "Mathematics",
      "Creativity",
      "Project management",
    ],
    roadmap: [
      {
        title: "Class 8-10: Design Foundation",
        description: "Develop design sense and technical foundation",
        duration: "3 Years",
        skills: ["Drawing and geometry", "Mathematics", "Technical thinking"],
        activities: [
          "Excel in Math and Science",
          "Learn technical drawing",
          "Visit and appreciate buildings",
          "Study architecture basics",
        ],
      },
      {
        title: "Class 11-12: Architecture Preparation",
        description: "Prepare for architecture entrance exams",
        duration: "2 Years",
        skills: [
          "Advanced math and drawing",
          "Design aptitude",
          "Creative thinking",
        ],
        activities: [
          "Study Architecture Aptitude Test (AAT) syllabus",
          "Practice drawing and design",
          "Learn CAD basics",
          "Study famous architects",
        ],
      },
      {
        title: "Bachelor of Architecture",
        description: "Complete 5-year architecture degree",
        duration: "5 Years",
        skills: [
          "Architectural design",
          "Building construction",
          "Structural design",
          "Urban planning",
          "CAD and BIM",
        ],
        activities: [
          "Design studios and projects",
          "Study building materials and construction",
          "Internships with architects",
          "Site visits and documentation",
        ],
      },
      {
        title: "Registration & Practice",
        description: "Get registered as architect and start practice",
        duration: "Ongoing",
        skills: [
          "Independent design",
          "Project management",
          "Client relations",
          "Specialization",
        ],
        activities: [
          "Complete practical training",
          "Register with Council of Architecture",
          "Start private practice or join firms",
          "Build project portfolio",
        ],
      },
    ],
    opportunities: [
      "Residential Architect",
      "Commercial Architect",
      "Urban Planner",
      "Heritage Conservationist",
      "Landscape Architect",
      "Interior Designer",
      "Sustainability Architect",
      "Architect in Government/NGO",
    ],
    mentors_count: 13,
    resources: [
      {
        title: "Council of Architecture",
        description: "Official body regulating architecture profession",
      },
      {
        title: "Architecture Colleges",
        description: "Directory of top architecture institutes",
      },
    ],
  },

  // PUBLIC SERVICE / CIVIL SERVICES
  {
    id: "ias",
    title: "IAS Officer (Civil Services)",
    slug: "ias",
    tagline: "Serve the nation with distinction",
    icon: Shield,
    color: "from-amber-400 to-yellow-500",
    category: "Public Service",
    description: "Become a civil servant leading governance and public administration.",
    overview:
      "IAS (Indian Administrative Service) officers are top-ranked civil servants who administer districts, formulate policies, and serve the nation. It's one of the most prestigious and impactful careers.",
    salary_range: "₹50,000 - ₹450,000+ per month",
    job_growth: "Limited but highly competitive",
    required_education: [
      "12th Pass (any stream)",
      "Bachelor's Degree (any subject)",
      "UPSC Civil Services Exam",
      "Training at LBSNAA",
    ],
    core_skills: [
      "General awareness",
      "Current affairs knowledge",
      "Analytical thinking",
      "Communication",
      "Leadership",
      "Ethics and integrity",
    ],
    roadmap: [
      {
        title: "Class 8-10: General Knowledge",
        description: "Build strong general knowledge foundation",
        duration: "3 Years",
        skills: [
          "English communication",
          "History and geography",
          "Current affairs awareness",
        ],
        activities: [
          "Excel in all subjects",
          "Read newspapers and books",
          "Participate in debates and discussions",
          "Develop writing skills",
        ],
      },
      {
        title: "Class 11-12: Stream Selection & Preparation",
        description: "Choose stream and start UPSC preparation mindset",
        duration: "2 Years",
        skills: [
          "Subject knowledge",
          "Essay writing",
          "Analytical thinking",
        ],
        activities: [
          "Study history, geography, and civics deeply",
          "Read newspapers daily",
          "Follow current affairs",
          "Develop general knowledge",
        ],
      },
      {
        title: "Bachelor's Degree & UPSC Exam",
        description: "Complete degree and prepare for UPSC Civil Services Exam",
        duration: "3-5 Years",
        skills: [
          "Deep subject knowledge",
          "Essay and answer writing",
          "Interview skills",
          "General studies",
        ],
        activities: [
          "Study bachelor's degree",
          "Systematic UPSC preparation",
          "Current affairs tracking",
          "Mock interviews and tests",
          "Join optional subject study group",
        ],
      },
      {
        title: "UPSC Exam & LBSNAA Training",
        description: "Clear UPSC and train at LBSNAA academy",
        duration: "2 Years",
        skills: [
          "Advanced administration",
          "Leadership",
          "Public policy",
          "Ethics",
        ],
        activities: [
          "Clear Prelims, Mains, and Interview",
          "Training at LBSNAA",
          "Field training and postings",
          "Officer induction",
        ],
      },
    ],
    opportunities: [
      "District Magistrate",
      "Divisional Commissioner",
      "Chief Secretary",
      "Secretary to Government",
      "Finance Ministry",
      "External Affairs (Diplomat)",
      "Election Commission Official",
      "Policy Maker",
    ],
    mentors_count: 8,
    resources: [
      {
        title: "UPSC Official Website",
        description: "Civil services exam information and syllabus",
      },
      {
        title: "NCERT Books",
        description: "Foundation books for UPSC preparation",
      },
      {
        title: "Current Affairs Magazines",
        description: "Books like Pratiyogita Darpan and monthly magazines",
      },
    ],
  },

  // SCIENCE STREAM
  {
    id: "scientist",
    title: "Scientist / Research Fellow",
    slug: "scientist",
    tagline: "Unlock discoveries and innovation",
    icon: Microscope,
    color: "from-violet-400 to-purple-500",
    category: "Science",
    description: "Conduct research that advances scientific knowledge and solves real-world problems.",
    overview:
      "Scientists conduct research in laboratories and field settings, contributing to knowledge in physics, chemistry, biology, astronomy, and other fields. They work in universities, research institutes, and industries.",
    salary_range: "₹50,000 - ₹250,000+ per month",
    job_growth: "Growing with research funding and innovation focus",
    required_education: [
      "12th Pass with Science",
      "Bachelor's Degree in Science (3-4 years)",
      "Master's Degree in specialized field (2 years)",
      "PhD (Research Doctorate) - Optional but preferred",
    ],
    core_skills: [
      "Scientific method and research",
      "Laboratory skills",
      "Data analysis",
      "Critical thinking",
      "Communication of findings",
      "Mathematics",
    ],
    roadmap: [
      {
        title: "Class 8-10: Science Foundation",
        description: "Build strong science foundation",
        duration: "3 Years",
        skills: [
          "Physics",
          "Chemistry",
          "Biology",
          "Laboratory basics",
          "Mathematical thinking",
        ],
        activities: [
          "Excel in science subjects",
          "Conduct science experiments",
          "Visit science museums and labs",
          "Participate in science fairs",
        ],
      },
      {
        title: "Class 11-12: Science Specialization",
        description: "Choose science stream and specialize",
        duration: "2 Years",
        skills: [
          "Advanced physics and chemistry",
          "Research methods introduction",
          "Project work",
        ],
        activities: [
          "Study advanced science",
          "Conduct research projects",
          "Learn lab techniques",
          "Participate in science competitions",
        ],
      },
      {
        title: "Bachelor's Degree in Science",
        description: "Complete BSc in preferred science field",
        duration: "3-4 Years",
        skills: [
          "Subject expertise",
          "Research skills",
          "Laboratory proficiency",
          "Data analysis",
        ],
        activities: [
          "Study specialized courses",
          "Laboratory practicals",
          "Research projects",
          "Internships at research institutes",
        ],
      },
      {
        title: "Master's & PhD Research",
        description: "Pursue Master's and PhD for advanced research",
        duration: "4-6 Years",
        skills: [
          "Independent research",
          "Research design",
          "Publications",
          "Grant writing",
        ],
        activities: [
          "Master's thesis research",
          "PhD research at university/institute",
          "Publish research papers",
          "Attend conferences",
        ],
      },
    ],
    opportunities: [
      "University Researcher/Professor",
      "Research Institute Scientist",
      "Industry Research & Development",
      "Pharmaceutical Researcher",
      "Environmental Scientist",
      "Astronomer",
      "Geologist",
      "Physics Researcher",
      "Chemistry Researcher",
      "Biotechnologist",
    ],
    mentors_count: 15,
    resources: [
      {
        title: "Scientific Societies of India",
        description: "Indian Science Academy, Indian Academy of Sciences",
      },
      {
        title: "Research Funding Bodies",
        description: "CSIR, DSIR, Department of Science & Technology",
      },
      {
        title: "Research Journals",
        description: "Current Science, Indian Journal of Science and Technology",
      },
    ],
  },

  // BUSINESS STREAM
  {
    id: "entrepreneur",
    title: "Entrepreneur / Business Founder",
    slug: "entrepreneur",
    tagline: "Create and build your vision",
    icon: Lightbulb,
    color: "from-orange-400 to-red-500",
    category: "Business",
    description: "Start and grow your own business, creating jobs and solving problems.",
    overview:
      "Entrepreneurs identify market opportunities, start businesses, and build companies. They take risks, innovate, and drive economic growth while solving real-world problems.",
    salary_range: "Variable - from ₹0 to unlimited",
    job_growth: "Growing startup ecosystem in India",
    required_education: [
      "12th Pass",
      "Formal education helpful but not mandatory",
      "Business skills development",
      "Industry-specific knowledge",
    ],
    core_skills: [
      "Problem-solving",
      "Business acumen",
      "Risk-taking",
      "Leadership",
      "Sales and marketing",
      "Financial management",
      "Resilience",
    ],
    roadmap: [
      {
        title: "Class 8-10: Awareness & Skill Building",
        description: "Develop entrepreneurial mindset and basic skills",
        duration: "3 Years",
        skills: [
          "Problem identification",
          "Communication",
          "Teamwork",
          "Basic business knowledge",
        ],
        activities: [
          "Identify problems around you",
          "Start small projects/clubs",
          "Learn money management",
          "Read biographies of entrepreneurs",
        ],
      },
      {
        title: "Class 11-12: Business Foundation",
        description: "Learn business basics and accounting",
        duration: "2 Years",
        skills: [
          "Business studies",
          "Accounting and finance",
          "Marketing basics",
          "Economics",
        ],
        activities: [
          "Study commerce/economics",
          "Start small business/product",
          "Learn digital marketing",
          "Develop business plan",
        ],
      },
      {
        title: "Higher Education & Exploration",
        description: "Study in business/relevant field and experiment with ideas",
        duration: "3-4 Years",
        skills: [
          "Advanced business knowledge",
          "Leadership skills",
          "Financial analysis",
          "Market research",
        ],
        activities: [
          "Pursue degree in Commerce/Business",
          "Internships in business roles",
          "Start side projects",
          "Network with entrepreneurs",
        ],
      },
      {
        title: "Business Launch & Growth",
        description: "Start your business and scale it",
        duration: "Ongoing",
        skills: [
          "Customer acquisition",
          "Team building",
          "Fundraising",
          "Scaling operations",
          "Strategic planning",
        ],
        activities: [
          "Identify and validate business idea",
          "Create business plan",
          "Secure funding if needed",
          "Build team and operations",
          "Scale and grow business",
        ],
      },
    ],
    opportunities: [
      "Tech Startup Founder",
      "E-commerce Business Owner",
      "Service Business Owner",
      "Manufacturing Business",
      "Social Enterprise Founder",
      "Franchise Owner",
      "Consulting Firm Founder",
      "Content Creator/YouTuber",
      "Real Estate Developer",
      "Retail Shop Owner",
    ],
    mentors_count: 30,
    resources: [
      {
        title: "Startup India Portal",
        description: "Government initiatives and benefits for startups",
      },
      {
        title: "NASSCOM & TiE",
        description: "Tech entrepreneur networks and communities",
      },
      {
        title: "Books on Entrepreneurship",
        description: "Lean Startup, Zero to One, and other resources",
      },
    ],
  },
]

export function getCareerBySlug(slug: string): CareerData | undefined {
  return careersData.find((career) => career.slug === slug)
}

export function getAllCareerSlugs(): string[] {
  return careersData.map((career) => career.slug)
}

export function getCareersByCategory(category: string): CareerData[] {
  return careersData.filter((career) => career.category === category)
}

export function getAllCategories(): string[] {
  const categories = careersData.map((career) => career.category)
  return [...new Set(categories)].sort()
}

export function getPopularCareers(): CareerData[] {
  return careersData.filter((career) => career.popular).slice(0, 6)
}
