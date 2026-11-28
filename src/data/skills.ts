export type SkillCategory = {
  name: string
  skills: string[]
}

export const skills: SkillCategory[] = [
  {
    name: 'Languages',
    skills: ['Python', 'TypeScript'],
  },
  {
    name: 'AI / ML Frameworks',
    skills: ['PyTorch', 'OpenCV', 'NumPy', 'Pandas', 'Scikit-learn'],
  },
  {
    name: 'Agentic Systems',
    skills: ['Coding Agents', 'Structured Outputs', 'Custom Agent Skills'],
  },
  {
    name: 'Robotics & Systems',
    skills: ['ROS 2', 'Linux', 'Docker', 'Git'],
  },
  {
    name: 'Backend & Web',
    skills: [
      'FastAPI',
      'Spring Boot',
      'ReactJS',
      'RESTful APIs',
      'Postman',
      'PostgreSQL',
    ],
  },
]

export const experience = [
  {
    role: 'AI Research Intern',
    company: 'EyeCode Tech · Remote',
    period: 'Oct 2026 – Present',
    highlights: [
      'Hyperbolic Policy Optimization: Integrated hyperbolic manifold policies into autonomous navigation agents using PPO within ROS 2 (ARENA framework), accelerating training convergence by 3x compared to Euclidean-distance baselines.',
      'Benchmarking Suite Design: Engineered a comprehensive evaluation framework from scratch for unstandardized tasks, establishing quantitative metric tracking for success rate, navigation time, and memory overhead.',
      'Dynamic Scenario Stress-Testing: Formulated multi-variable simulation test suites modeling varying obstacle densities, pedestrian movement patterns, and scaled goal distances to validate policy robustness.',
    ],
  },
  {
    role: 'Research Assistant',
    company: 'Visual Systems and Computer Graphics (VSGS) · Hybrid',
    period: 'Jan 2026 – Present',
    highlights: [
      'Computational Fluid Dynamics (CFD): Collaborated with lab researchers to co-develop core numerical simulation algorithms for dynamic fluid computation, modeling fluid flow interactions and boundary conditions.',
      'Human-in-the-Loop Verification: Designed automated validation harnesses and test suites to evaluate numerical convergence and flow stability, specifically catching simulation anomalies, boundary condition failures, and edge cases.',
      'Tooling Improvement: Engineered reproducible regression tests and automated validation scripts whenever algorithms or pipelines produced invalid outputs, preventing recurring defects across experimental iterations.',
    ],
  },
]

export const education = [
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'International University – VNU-HCMC',
    period: 'Expected April 2027',
    gpa: 'GPA: 3.71 / 4.0',
    highlights: [
      'Teaching Assistant: Mentored 100+ undergraduate students over 1 semester; designed OOP assignments and grading rubrics; facilitated Software Engineering review sessions covering SDLC methodologies, use-case modeling, and UML sequence diagrams.',
      'Honors: Academic Merit Scholarship (Semesters 1 & 2, 2023–2024).',
      'Relevant Coursework: Data Structures & Algorithms (A+), Artificial Intelligence (A+), Linear Algebra & Calculus (A+).',
    ],
  },
]
