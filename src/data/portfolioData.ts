import { ReactNode } from "react";

export type SkillStage = 1 | 2 | 3 | 4 | 5;

export interface SkillItem {
  id: string;
  name: string;
  level: SkillStage;
}

export interface SkillCategory {
  tag: ReactNode;
  code: string;
  title: string;
  skills: SkillItem[];
}

export interface CertificationItem {
  id?: string;
  title: string;
  issuer: string;
  year: string;
  certificateUrl?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  domain: 'Systems & CS' | 'Cybersecurity & Networking' | 'Databases' | 'Design & UI';
  status: string;
  summary: string;
  architectureNotes: string[];
  stack: string[];
  repoPlaceholder: string;
}

export interface InternshipItem {
  id: string;
  index?: string;
  title: string;
  organizations: string[];
  duration: string;
  description: string;
  highlights: string[];
  skills: string[];
  certificateUrl: string;
}

export interface ResearchPaper {
  heading: string;
  statusBadge: string;
  title: string;
  abstract: string;
  publicationName: string;
  publicationDate: string;
  authors: {
    primary: string;
    affiliation: string;
    coAuthors: string;
  };
  doi: string;
  publicationUrl: string;
  keywords: string[];
  methodologyNote: string;
  bibtexPlaceholder: string;
}

export const STAGE_LABELS: Record<SkillStage, string> = {
  1: 'Developing',
  2: 'Foundation',
  3: 'Practicing',
  4: 'Proficient',
  5: 'Core Focus',
};

export const PORTFOLIO_DATA = {
  identity: {
    name: 'Lakshya Chandak',
    handle: 'lakshya-chandak2',
    roleTitle: 'BCA UNDERGRADUATE',
    disciplines: 'Computer Application | Networking | Cyber Forensics | Visual Design',
    availability: 'Open to Internship Opportunities',
    location: 'Kolkata, West Bengal',
    email: 'lakshyachandak004@gmail.com',
    github: 'https://github.com/lakshya-chandak2',
    linkedin: 'https://linkedin.com/in/lakshya-chandak',
    x: 'https://x.com/Asynx_Soul',
    photoUrl: '/images/Profile.png', 
    photoLabel: 'profile_photo',
    intro:
      'BCA student with strong fundamentals in programming, databases, networking, and currently exploring digital forensics. Backed by hands-on experience in digital media tools, I bridge technical problem-solving with clean visual design. An adaptable, ethical learner actively seeking internship opportunities.',
    terminalLogs: [
      'initializing portfolio...',
      'loading details...',
      'system status: learning & building',
    ],
  },

  about: {
    professionalIntro:
      `I am a BCA undergraduate with a strong foundation in computer applications, programming, databases, and networking. Driven by curiosity about how systems operate and stay protected, I have also built foundational skills in cybersecurity along with hands-on exposure to Windows and digital forensics.
      \nAlongside my technical studies, I hold a background in digital media and visual design—working with tools across graphic design, 2D animation, and audio-video editing. Whether contributing to peer-reviewed AI healthcare research or exploring defensive security, I enjoy bridging analytical problem-solving with clean visual execution.`,
    education: {
      college: {
        degree: 'Bachelor of Computer Applications - BCA',
        institution: 'Techno International New Town / MAKAUT',
        period: '2024 - Present',
        focus: 'Programming, Software Development, DBMS, Networking',
      },
      school: {
        level: 'Higher Secondary (Class XII) - WBCHSE',
        institution: 'Shree Jain Vidyalaya',
        period: '2022 - 2024',
        stream: 'Commerce with Computer Applications • 70%',
      },
    },
    designAndVisualization: {
      source: 'Arena Animation',
      period: '2022 - 2023 • Distinction',
      description:
        'Completed foundational training in Design & Visualization, building practical skills in graphic design, 2D animation, and multimedia editing using Adobe Creative Suite.',
      highlights: [
        'Designed digital graphics, vector illustrations, and print layouts using Adobe Illustrator, Photoshop, and CorelDraw.',
        'Created 2D animations, edited video sequences, and refined audio tracks using Adobe Animate, Premiere Pro, and Audition.',
      ],
    },
    interests: [
      {
        label: 'Computer Applications & Programming',
        detail: 'Algorithmic problem solving, datastructures, databases and software architecture.',
      },
      {
        label: 'Defensive Cybersecurity & Forensics',
        detail: 'Security fundamentals, access control, forensics basics.',
      },
      {
        label: 'Networking & Protocols',
        detail: 'TCP/IP mechanics, packet inspection, routing fundamentals, and service diagnostics.',
      },
      {
        label: 'Visual & Digital Media',
        detail: 'Graphic Design, 2D-Motion, audio-video editing.',
      },
    ],
    // learningPhilosophy:
    //   'I approach technology as an active ethical learner: prioritizing first-principles understanding over surface-level shortcuts. Rather than claiming premature mastery, I document what I test, learn directly from specifications and RFCs, and stay adaptable as tools and environments evolve.',
    careerGoals: [
      'My main goal is to apply my foundational knowledge in programming, networking, and cybersecurity through a real-world internship and learn directly from experienced teams.',
      'Through hands-on work on live systems, defensive security, and digital forensics, I want to keep sharpening my technical and problem-solving skills.',
      'By combining my visual design background with core technical skills, I aim to build clean, reliable, and user-friendly solutions.',
    ],
  },

  skillCategories: [
    {
      // code: '01',
      tag: 'Engineering & AI',
      title: 'Development, AI & Media',
      skills: [
        { id: 'dev-1', name: 'Python & C / C++', level: 3 },
        { id: 'dev-2', name: 'JavaScript / TypeScript & React', level: 3 },
        { id: 'dev-3', name: 'PyTorch, OpenCV & FastAPI', level: 2 },
        { id: 'dev-4', name: 'UI / UX & Graphic Design', level: 4 },
        { id: 'dev-5', name: '2D Animation & Audio-Video Editing', level: 4 },
      ],
    },
    {
      // code: '02',
      tag: 'Cyber & Systems',
      title: 'Security, Databases & QA',
      skills: [
        { id: 'sec-1', name: 'Cybersecurity & Networking Basics', level: 3 },
        { id: 'sec-2', name: 'Windows & Digital Forensics', level: 1 },
        { id: 'sec-3', name: 'SQL & Relational Databases', level: 2 },
        { id: 'sec-4', name: 'App Testing & QA', level: 3 },
        { id: 'sec-5', name: 'Linux, Git & AWS EC2', level: 2 },
      ],
    },
  ] as unknown as SkillCategory[],

  certifications: [
    {
      // id: 'cert-4',
      title: 'Security & Privacy Compliance Training',
      issuer: 'Kawach.AI',
      year: 'Sep 2026',
      certificateUrl: 'https://drive.google.com/file/d/1l0AQnxI7dS9-wvbWKbozc0UHH2_KeUZN/view?usp=drive_link', 
    },
    {
      // id: 'cert-6',
      title: 'Certified Online Fraud Prevention Specialist',
      issuer: 'Hack & Fix',
      year: 'Aug 2026',
      certificateUrl: 'https://drive.google.com/file/d/1zTBw27AX7p9jzpWaPL8kP9aRDPps_Rb2/view?usp=sharing', 
    },
    {
      // id: 'cert-5',
      title: 'Bootcamp on Windows Forensic Analysis by CDAC, TVM',
      issuer: 'FutureSkillsPrime',
      year: 'May-June 2026',
      certificateUrl: 'https://drive.google.com/file/d/1nwNPgprpPfxP3FsP6gIBC7c6CYdFka2N/view?usp=sharing', 
    },
    {
      // id: 'cert-1',
      title: 'Short-Term Course on Next-Gen Cyber Security',
      issuer: 'SVNIT & NIT Goa',
      year: '23-27 Feb 2026',
      certificateUrl: 'https://drive.google.com/file/d/19O2m_0pvR2sg2wWoWFlEPHy0p8YIXU_W/view?usp=drive_link',
    },
    {
      // id: 'cert-2',
      title: 'Certified Threat Intelligence & Governance Analyst',
      issuer: 'Red Team Leaders',
      year: 'Feb 2026',
      certificateUrl: 'https://drive.google.com/file/d/1vonIh8WCVpL7c95bI_Y-wFiWNh2wzMLu/view?usp=drive_link',
    },
    {
      // id: 'cert-3',
      title: 'Participated in 9th International Conference on EAIT',
      issuer: 'CSI Kolkata Chapter',
      year: '30-31 Jan 2026',
      certificateUrl: 'https://drive.google.com/file/d/1WBxVJBl2zjLsz6Qa94AQv45LYsxawnIb/view?usp=drive_link',
    },
  ] as CertificationItem[],

  projects: [
    {
      id: 'proj-1',
      // index: '',
      title: 'WordPower Android App – Testing Project',
      domain: 'Software Testing & QA',
      status: 'Android Application Testing',
      summary: 'Tested the WordPower Android application as part of an internship assignment. Joined its Google Play closed testing program, installed the app, and checked its features, usability, and overall performance.',
      architectureNotes: [
        'Tested the app\'s onboarding, word learning, quizzes, and other available features.',
        'Checked navigation, buttons, layout, and app responsiveness.',
        'Prepared a testing report with observations, screenshots, and suggestions for improvement.',
      ],
      stack: ['Manual Testing', 'Bug Reporting', 'UI/UX Review'],
      // repoPlaceholder: '[Placeholder GitHub URL — /auth-log-analyzer]',
    },
    {
      id: 'proj-2',
      // index: '',
      title: 'NutriScan AI – Precision Malnutrition Detector',
      domain: 'Multimodal AI & Healthcare',
      status: 'IEEE Published',
      summary: 'Developed an AI-based system to detect anemia using eye images and clinical data like BMI, age, MUAC, etc.',
      architectureNotes: [
        'Built a mobile application and website with a simple 3-step process: login, data input, and image capture.',
        'Implemented a multimodal ensemble deep learning model for improved prediction accuracy.',
        'Collaborated in a team of three, contributing to development, integration, and presentation.',
      ],
      stack: ['React Native', 'Python', 'PyTorch 2.1', 'AES-256 Encryption'],
      // repoPlaceholder: '[Placeholder GitHub URL — /packet-inspector-lab]',
    },
    {
      id: 'proj-3',
      // index: '',
      title: 'Inter-College Innovative Project Poster Competition',
      domain: 'Event Volunteering',
      status: 'Management',
      summary: 'Volunteered in organizing an inter-college competition hosted by the Department of MCA, Techno International New Town.',
      architectureNotes: [
        'Assisted in event coordination, participant handling, and session management.',
        'Supported smooth execution of presentations and gained teamwork and communication experience.',
        // 'Documented index choices for common lookup queries',
      ],
      stack: ['Event Operations', 'Team Co-ordination', 'Teamwork'],
      repoPlaceholder: '[Placeholder GitHub URL — /lab-inventory-schema]',
    },
    {
      id: 'proj-4',
      // index: '04',
      title: 'IncubES 2025 – National Investor-Startup Summit',
      domain: 'Web Development',
      status: 'Deployed',
      summary: 'Designed and developed a responsive website for Incubes 2025, an innovation initiative by Techno International New Town.',
      architectureNotes: [
        'Implemented structured UI/UX and organized content to showcase program details, events, and updates.',
        'Ensured cross-device compatibility and smooth navigation to improve accessibility and user engagement.',
        'Added clear navigation links for event schedules, rules, and student registrations so visitors could easily find information.',
      ],
      stack: ['TypeScript', 'React', 'HTML Canvas', 'Responsive Design'],
      repoPlaceholder: '[Placeholder GitHub URL — /cyber-tech-portfolio]',
    },
  ] as unknown as ProjectItem[],

  internships: [
    {
      id: 'intern-1',
      // index: '',
      title: 'Global Cybersecurity Internship Training & Program',
      organizations: ['Cyber Secured India', 'SafeSkillz Ltd.', 'Cyber Security Africa'],
      duration: 'Sep 2026 – Nov 2026',
      description:
        'Successfully completed the Global Cybersecurity Internship Training & Program, gaining knowledge of Cybersecurity Fundamentals, Web & Network Security, Android Application Testing, and CTF & Practical Labs through hands-on practice with TryHackMe, HTB, Burp Suite, and Kali Linux.',
      highlights: [
        'Completed the assigned internship training activities.',
        'Worked on an individual cybersecurity research project.',
        'Completed an RPI assignment involving WordPower Android app testing.',
        'Received the internship completion certificate.',
      ],
      skills: ['Cybersecurity Training', 'Application Testing', 'CTF Labs'],
      certificateUrl: 'https://drive.google.com/file/d/1NW-BNzUd6ZS5w4WGULzfD1xNkjMVgdDM/view?usp=sharing', // Add Google Drive certificate link here
    },
    {
      id: 'intern-2',
      // index: '',
      title: 'Carbon Footprint Tracker with Gamified Sustainability',
      organizations: ['1M1B (1 Million for 1 Billion) '],
      duration: 'Sep 2025 – Oct 2025',
      description: 'Developed a web-based Carbon Footprint Tracker to help users understand their daily carbon emissions and adopt sustainable habits through activity tracking, personalized suggestions, challenges, and rewards.',
      highlights: [
        'Developed the project using front-end technologies and Node.js for backend functionality.',
        'Worked on activity tracking, CO₂ emission calculations, and gamified sustainability features.',
        'Completed the final project submission with supporting project documentation and code evidence.',
      ],
      skills: ['Web Development', 'Node.js', 'Tableau', 'Carbon Footprint Tracking'],
      certificateUrl: 'https://drive.google.com/file/d/1mEFzDvnJzL1XxoXNp9a2lId42ZQAqgmm/view?usp=sharing', // Add Google Drive certificate link here
    },
  ] as InternshipItem[],

  research: {
    heading: 'Research & Publications',
    statusBadge: 'PUBLISHED RESEARCH PAPER',
    title:
      'NutriScan AI: Multimodal Deep Learning for Non-Invasive Anemia and Conjunctivitis Screening via Conjunctival Imaging and Nutritional Priors',
    abstract:
      'To address the lack of accessible diagnostic tools in rural areas, this research introduces POSHAN (Personalized Ocular and Somatic Health Analysis Network), a multimodal AI framework for non-invasive anemia and conjunctivitis screening. By fusing palpebral conjunctiva imagery with clinical indicators and symptomatic descriptors via a CNN-MLP architecture, the system achieved 94.0% diagnostic accuracy (AUC 0.96). Deployed on a cloud-native mobile architecture, it delivers real-time screening reports in under 5 seconds for underserved communities.',
    publicationName: '2026 International Conference on Computing, Intelligence, and Applications (CIACON)',
    publicationDate: 'July 2026',
    authors: {
      primary: 'Lakshya Chandak et al.', 
      affiliation: 'BCA / Techno International New Town',
    },
    doi: '10.1109/CIACON70148.2026.11688328',
    publicationUrl: 'https://ieeexplore.ieee.org/document/11688328',
    keywords: [
      'Multimodal Deep Learning',
      'Medical AI',
      'Computer Vision',
      'Non-Invasive Diagnostics',
      'Cloud-Native Architecture',
    ],
    methodologyNote:
      'Tested on anonymized rural health camp records while strictly following patient privacy and ethical AI guidelines.',
  } as ResearchPaper,

  resume: {
    objective:
      'BCA undergraduate with strong fundamentals in programming, databases, networking, and foundational cybersecurity & digital forensics, backed by distinction-level training in visual design. Seeking an internship opportunity to contribute to software development, security, or research teams.',
  },
};
