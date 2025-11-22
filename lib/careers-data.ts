import { Stethoscope, Zap, Palette, Code, BookOpen, Users, Award, Target, TrendingUp } from "lucide-react"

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
}

export const careersData: CareerData[] = [
  {
    id: "doctor",
    title: "Doctor",
    slug: "doctor",
    tagline: "Pathway to learn from experts",
    icon: Stethoscope,
    color: "from-red-400 to-pink-500",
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
  },
  {
    id: "engineer",
    title: "Engineer",
    slug: "engineer",
    tagline: "Build the future with technology",
    icon: Zap,
    color: "from-yellow-400 to-orange-500",
    description: "Design and build innovative solutions that shape the world through technology and infrastructure.",
    overview:
      "Engineering is a diverse field combining science, mathematics, and creativity to solve real-world problems. Engineers design, build, and improve machines, structures, and systems that benefit society.",
    salary_range: "$150,000 - $350,000+ per year",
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
  },
  {
    id: "designer",
    title: "Designer",
    slug: "designer",
    tagline: "Create beautiful user experiences",
    icon: Palette,
    color: "from-pink-400 to-purple-500",
    description: "Transform ideas into visually stunning and user-friendly experiences across digital and physical products.",
    overview:
      "Design is about solving problems creatively. Designers create visual solutions, user interfaces, and experiences that are both beautiful and functional, impacting how millions of people interact with products.",
    salary_range: "$120,000 - $280,000+ per year",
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
  },
  {
    id: "coder",
    title: "Coder",
    slug: "coder",
    tagline: "Master programming and innovation",
    icon: Code,
    color: "from-blue-400 to-cyan-500",
    description: "Write code that powers applications and systems, turning innovative ideas into functional reality.",
    overview:
      "Coding and software development is the backbone of modern technology. Programmers create applications, websites, systems, and tools that billions of people use every day.",
    salary_range: "$140,000 - $350,000+ per year",
    job_growth: "Extremely high demand across all industries",
    required_education: [
      "High School Diploma",
      "Computer Science Knowledge (self-taught or formal)",
      "Bootcamp or Degree (optional)",
    ],
    core_skills: [
      "Programming languages (Python, JavaScript, Java, C++)",
      "Problem-solving",
      "Logical thinking",
      "Data structures & algorithms",
      "Web development",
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
          "Solve simple coding challenges on Codechef",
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
          "Work as Software Engineer at company",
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
      "Data Scientist",
      "Machine Learning Engineer",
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
  },
]

export function getCareerBySlug(slug: string): CareerData | undefined {
  return careersData.find((career) => career.slug === slug)
}

export function getAllCareerSlugs(): string[] {
  return careersData.map((career) => career.slug)
}
