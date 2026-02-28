'use client'

import { useState, useEffect, useRef } from 'react'

// Types
interface Skill {
  name: string
  level: number
  category: string
}

interface Experience {
  title: string
  company: string
  location: string
  period: string
  highlights: string[]
  current?: boolean
}

interface Project {
  title: string
  description: string
  technologies: string[]
  features: string[]
}

interface Education {
  degree: string
  institution: string
  year: string
  score: string
}

// Data
const skills: Skill[] = [
  { name: 'Selenium WebDriver', level: 95, category: 'Automation' },
  { name: 'Java', level: 90, category: 'Programming' },
  { name: 'C#', level: 88, category: 'Programming' },
  { name: 'BDD (Cucumber/Reqnroll)', level: 92, category: 'Testing' },
  { name: '.NET 8', level: 85, category: 'Framework' },
  { name: 'Test Automation Architecture', level: 95, category: 'Architecture' },
  { name: 'CI/CD (Azure DevOps)', level: 85, category: 'DevOps' },
  { name: 'SQL', level: 80, category: 'Database' },
  { name: 'API Testing', level: 82, category: 'Testing' },
  { name: 'JavaScript', level: 75, category: 'Programming' },
  { name: 'Python', level: 70, category: 'Programming' },
  { name: 'Agile/Scrum', level: 90, category: 'Process' },
]

const experiences: Experience[] = [
  {
    title: 'Senior QA Automation Engineer',
    company: 'Radix Software Services Pvt. Ltd.',
    location: 'India',
    period: 'Jan 2025 – Present',
    current: true,
    highlights: [
      'Designed and developed complete automation framework from scratch using C#, Selenium, .NET 8, SpecFlow, and Reqnroll',
      'Built advanced reporting solutions including ExtentReports and custom PDF reports with screenshots and execution metrics',
      'Automated end-to-end workflows for USA-based enterprise client, significantly improving regression coverage',
      'Created reusable framework components (driver factory, configuration manager, wrapper utilities, custom waits)',
      'Worked directly with US stakeholders on requirements, demos, daily syncs, and automation reporting',
    ],
  },
  {
    title: 'Quality Analyst',
    company: 'Ace Infoway Pvt. Ltd.',
    location: 'Ahmedabad, India',
    period: 'Nov 2022 – Dec 2024',
    highlights: [
      'Managed QA for three concurrent projects across e-commerce, tax systems, e-publishing, and US enrollment platforms',
      'Built automation frameworks using Selenium with Java and C#',
      'Designed and executed functional and regression test suites aligned with ISTQB standards',
      'Collaborated with USA and UK clients ensuring transparency and timely delivery',
      'Used Jira, Redmine, Azure DevOps, and Zoho for defect tracking',
    ],
  },
  {
    title: 'Senior Recruitment Consultant – UK Healthcare',
    company: 'Interactive Manpower Solutions Pvt. Ltd.',
    location: 'India',
    period: 'Mar 2019 – Nov 2022',
    highlights: [
      'Managed end-to-end recruitment for UK NHS hospitals (St Thomas\', Royal Brompton, Warwick)',
      'Oversaw compliance aligned with NHS Professionals (NHSP) guidelines',
      'Acted as Out-of-Hours Representative handling urgent staffing escalations',
      'Maintained accurate CRM documentation and handovers',
    ],
  },
]

const projects: Project[] = [
  {
    title: 'Java Selenium Cucumber Framework',
    description: 'BDD framework using Java, Selenium, Cucumber, and JUnit 5',
    technologies: ['Java', 'Selenium', 'Cucumber', 'JUnit 5', 'Apache POI'],
    features: [
      'POM architecture with Excel-driven testing',
      'Custom HTML & PDF reports with Mailtrap email notifications',
      'Parallel execution and cross-browser support',
    ],
  },
  {
    title: '.NET Selenium Reqnroll Framework',
    description: 'BDD framework using C#, Selenium, Reqnroll, and xUnit',
    technologies: ['C#', 'Selenium', 'Reqnroll', 'xUnit', 'EPPlus'],
    features: [
      'Excel-driven testing using EPPlus',
      'Custom HTML & PDF reporting modules',
      'Configurable parallel execution and cross-browser support',
    ],
  },
]

const education: Education[] = [
  {
    degree: 'Bachelor of Engineering – Electronics & Communication',
    institution: 'LJ Institute of Engineering and Technology, GTU',
    year: '2017',
    score: 'CGPA: 8.5',
  },
  {
    degree: 'Diploma – Electronics & Communication Engineering',
    institution: 'Nirma Institute of Technology, Ahmedabad',
    year: '2014',
    score: 'Grade: 8.5 / 10',
  },
]

const certifications = [
  'ISTQB Certified Tester – Foundation Level (CTFL)',
  'ISTQB Advanced Level – Test Automation Engineer (TAE)',
  'Internship Certification – TATA Chemicals Ltd.',
]

const impactHighlights = [
  { metric: '40-60%', description: 'Reduced manual regression effort through end-to-end automation' },
  { metric: '4+', description: 'Years of experience delivering enterprise-grade automation solutions' },
  { metric: 'USA/UK/EU', description: 'Clients across multiple continents' },
]

// Components
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      const sections = ['about', 'skills', 'experience', 'projects', 'education', 'contact']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => scrollTo('about')}
            className="text-xl font-bold text-slate-800 hover:text-blue-600 transition-colors"
          >
            VL
          </button>
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`text-sm font-medium transition-colors relative ${
                  activeSection === item.toLowerCase()
                    ? 'text-blue-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="about" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Status Badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Open to Opportunities in Canada
            </span>
          </div>

          {/* Name & Title */}
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-4 tracking-tight">
              Vishal Lodhiya
            </h1>
            <p className="text-xl md:text-2xl text-blue-600 font-semibold mb-2">
              QA Automation Engineer / SDET
            </p>
            <p className="text-lg text-slate-500 font-mono">
              Selenium · Java · C# · BDD · Automation Architecture
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <a href="mailto:vishal.lodhia987@gmail.com" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              vishal.lodhia987@gmail.com
            </a>
            <a href="https://linkedin.com/in/vishal-lodhiya-2b014a246" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
            <a href="https://github.com/VishalLodhiya95" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>

          </div>

          {/* Impact Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {impactHighlights.map((item, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-shadow duration-300 hover:border-blue-100"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{item.metric}</div>
                <div className="text-slate-600 text-sm">{item.description}</div>
              </div>
            ))}
          </div>

          {/* Profile Summary */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-slate-100 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">About Me</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              QA Automation Engineer / SDET with <strong>4+ years of experience</strong> delivering scalable, 
              enterprise-grade automation solutions for USA, UK, and European clients. Proven expertise in 
              designing automation frameworks from scratch, leading automation initiatives, and improving 
              release confidence through robust quality strategies.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg mt-4">
              Specialized in Selenium automation using Java and C#, BDD (Cucumber / Reqnroll / SpecFlow), 
              and data-driven testing with custom reporting. <strong>ISTQB Certified (CTFL & Advanced TAE)</strong> with 
              strong theoretical and practical automation expertise. Strong collaborator in Agile/Scrum 
              environments with excellent stakeholder communication skills.
            </p>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center mt-12 animate-bounce">
            <button onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })} className="text-slate-400 hover:text-blue-600 transition-colors">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const [width, setWidth] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isVisible) {
      setTimeout(() => setWidth(skill.level), delay * 100)
    }
  }, [isVisible, skill.level, delay])

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between mb-2">
        <span className="text-slate-700 font-medium group-hover:text-blue-600 transition-colors">{skill.name}</span>
        <span className="text-slate-500 text-sm">{skill.level}%</span>
      </div>
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}

function SkillsSection() {
  const categories = [...new Set(skills.map(s => s.category))]
  
  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Technical Skills</h2>
          <p className="text-slate-600 text-lg">Technologies and tools I work with</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Skill Bars */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <h3 className="text-xl font-semibold text-slate-800 mb-6">Proficiency</h3>
            <div className="space-y-5">
              {skills.slice(0, 8).map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={index} />
              ))}
            </div>
          </div>

          {/* Category Cards */}
          <div className="space-y-4">
            {categories.map((category, index) => (
              <div 
                key={category}
                className="bg-white rounded-xl p-6 shadow-md border border-slate-100 hover:shadow-lg transition-all duration-300 hover:border-blue-100"
              >
                <h4 className="text-lg font-semibold text-blue-600 mb-3">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.filter(s => s.category === category).map(skill => (
                    <span 
                      key={skill.name}
                      className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors cursor-default"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-slate-800 text-center mb-8">Tools & Technologies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {['Selenium', 'Java', 'C#', '.NET 8', 'Cucumber', 'Reqnroll', 'SpecFlow', 'JUnit 5', 'NUnit', 'xUnit', 'TestNG', 'Git', 'Azure DevOps', 'Jira', 'ExtentReports', 'SQL'].map((tool, index) => (
              <div 
                key={tool}
                className="bg-white rounded-lg p-4 text-center shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 cursor-default"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="text-slate-700 font-medium">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ experience, index }: { experience: Experience; index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div 
      ref={ref}
      className={`relative pl-8 transform transition-all duration-700 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg" />
      
      {/* Timeline line */}
      {index < experiences.length - 1 && (
        <div className="absolute left-[7px] top-6 bottom-0 w-0.5 bg-slate-200" />
      )}

      <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 hover:border-blue-100 ml-4">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{experience.title}</h3>
            <p className="text-blue-600 font-semibold">{experience.company}</p>
            <p className="text-slate-500 text-sm">{experience.location}</p>
          </div>
          <div className="text-right">
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
              experience.current 
                ? 'bg-green-100 text-green-700' 
                : 'bg-slate-100 text-slate-600'
            }`}>
              {experience.period}
            </span>
          </div>
        </div>
        
        <ul className="space-y-3">
          {experience.highlights.map((highlight, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Professional Experience</h2>
          <p className="text-slate-600 text-lg">My journey in QA automation and software testing</p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className={`bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden transition-all duration-500 ${
        isHovered ? 'shadow-2xl -translate-y-2' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="p-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
            <p className="text-slate-500 mt-1">{project.description}</p>
          </div>
          <div className={`w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center transition-transform duration-300 ${
            isHovered ? 'scale-110' : ''
          }`}>
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map(tech => (
            <span 
              key={tech}
              className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Key Features</h4>
          <ul className="space-y-2">
            {project.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
          <p className="text-slate-600 text-lg">Automation frameworks I've designed and built</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section id="education" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Education & Certifications</h2>
          <p className="text-slate-600 text-lg">Academic background and professional credentials</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </span>
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md border border-slate-100 hover:shadow-lg transition-shadow duration-300"
                >
                  <h4 className="font-semibold text-slate-900">{edu.degree}</h4>
                  <p className="text-blue-600">{edu.institution}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                    <span>{edu.year}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                    <span className="font-medium text-green-600">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </span>
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="font-medium text-slate-700">{cert}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('vishal.lodhia987@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
        <p className="text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
          I'm currently open to new opportunities in Canada and would love to discuss how I can contribute to your team.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
          <button 
            onClick={copyEmail}
            className="flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{copied ? 'Email Copied!' : 'vishal.lodhia987@gmail.com'}</span>
          </button>

          <a 
            href="https://linkedin.com/in/vishal-lodhiya-2b014a246" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-500 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            <span>Connect on LinkedIn</span>
          </a>
        </div>

        <div className="flex justify-center gap-6">
          <a 
            href="https://github.com/VishalLodhiya95" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Vishal Lodhiya. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </main>
  )
}
