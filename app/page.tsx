'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Code2, 
  Briefcase, 
  Wrench, 
  Mail, 
  Github, 
  ExternalLink, 
  ChevronRight,
  Terminal,
  Database,
  Cpu,
  Globe,
  FileText,
  BookOpen
} from 'lucide-react';

type Tab = 'home' | 'about' | 'projects' | 'skills' | 'experience' | 'contact';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const tabs = [
    { id: 'home', label: 'Home', icon: <Globe size={18} /> },
    { id: 'about', label: 'About', icon: <User size={18} /> },
    { id: 'projects', label: 'Projects', icon: <Code2 size={18} /> },
    { id: 'skills', label: 'Skills', icon: <Wrench size={18} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={18} /> },
    { id: 'contact', label: 'Contact', icon: <Mail size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#1a1a1a] font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={() => setActiveTab('home')}
            className="font-mono font-bold text-lg tracking-tighter hover:text-blue-600 transition-colors"
          >
            PARK.DEV
          </button>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  activeTab === tab.id 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Mobile Nav Toggle (Simplified for this version) */}
          <div className="md:hidden flex items-center gap-2">
            <select 
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value as Tab)}
              className="bg-gray-100 border-none rounded-lg px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-blue-500"
            >
              {tabs.map(tab => (
                <option key={tab.id} value={tab.id}>{tab.label}</option>
              ))}
            </select>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-20 px-6 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {activeTab === 'home' && <HomeSection onNavigate={setActiveTab} />}
            {activeTab === 'about' && <AboutSection />}
            {activeTab === 'projects' && <ProjectsSection />}
            {activeTab === 'skills' && <SkillsSection />}
            {activeTab === 'experience' && <ExperienceSection />}
            {activeTab === 'contact' && <ContactSection />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200 text-center">
        <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">
          © 2026 In-yong Park. Built with Precision.
        </p>
      </footer>
    </div>
  );
}

/* --- Sub-sections --- */

function HomeSection({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8 p-4 bg-blue-50 rounded-3xl"
      >
        <Terminal className="text-blue-600" size={48} />
      </motion.div>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
        박인용
      </h1>
      <h2 className="text-xl md:text-2xl font-medium text-blue-600 mb-8 font-mono">
        Backend Developer
      </h2>
      <p className="text-lg md:text-xl text-gray-500 max-w-2xl font-light leading-relaxed mb-12">
        성능 병목과 장애 대응을 구조적으로 해결하는 백엔드 개발자
      </p>
      <div className="flex gap-4">
        <button 
          onClick={() => onNavigate('projects')}
          className="px-8 py-4 bg-[#1a1a1a] text-white rounded-2xl font-medium hover:bg-blue-600 transition-all hover:scale-105"
        >
          View Projects
        </button>
        <button 
          onClick={() => onNavigate('contact')}
          className="px-8 py-4 border border-gray-200 rounded-2xl font-medium hover:bg-gray-50 transition-all"
        >
          Contact Me
        </button>
      </div>
    </div>
  );
}

function AboutSection() {
  const keywords = ["백엔드", "Spring Boot", "Java", "MySQL", "Redis", "성능 최적화", "장애 대응", "API 설계", "추천 시스템"];
  
  return (
    <div className="max-w-3xl mx-auto">
      <SectionHeader title="About Me" subtitle="Who I am and what I value" />
      <div className="bg-white p-8 md:p-12 rounded-[32px] border border-gray-100 shadow-sm mb-12">
        <p className="text-lg leading-relaxed text-gray-600 mb-8 whitespace-pre-wrap">
          안녕하세요 👋 사용자 경험 저하로 이어지는 성능 문제와 장애 상황을 구조적으로 해결하는 백엔드 개발자 박인용입니다. {"\n\n"}
          Spring Boot와 MySQL, Redis를 기반으로 API 설계와 데이터 처리 구조를 개선해왔고, 대용량 조회 성능 최적화, 외부 API 장애 대응, 추천 시스템 설계 경험을 프로젝트에 녹여냈습니다. {"\n\n"}
          단순 구현을 넘어서 왜 느려지는지, 왜 장애가 나는지 분석하고 안정적인 구조로 바꾸는 과정을 중요하게 생각합니다.
        </p>
        <div className="flex flex-wrap gap-2">
          {keywords.map(word => (
            <span key={word} className="px-3 py-1.5 bg-gray-50 text-gray-500 text-xs font-medium rounded-lg border border-gray-100">
              #{word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsSection() {
  const projects = [
    {
      type: "Backend Project",
      name: "FInNS",
      desc: "금융상품 추천·비교와 커뮤니티 기능을 제공하는 금융 SNS 플랫폼 백엔드",
      stack: ["Java", "Spring Boot", "MySQL", "Redis", "Swagger", "Gradle"],
      link: "https://github.com/dydrltk1379/KB_project_Back"
    },
    {
      type: "Troubleshooting Project",
      name: "FreshAuctionApp",
      desc: "외부 API 응답 검증과 Fallback 구조를 통해 서비스 가용성을 높인 앱 프로젝트",
      stack: ["Android", "Kotlin", "OkHttp", "Gson"],
      link: "https://github.com/dydrltk1379/FreshAuctionApp"
    },
    {
      type: "AI Recommendation Project",
      name: "MVTI",
      desc: "Cold-start 문제를 줄이기 위한 하이브리드 추천 시스템 프로젝트",
      stack: ["Python", "Flask", "Pandas", "SQLite"],
      link: "#"
    },
    {
      type: "Portfolio Focus",
      name: "Problem Solving Portfolio",
      desc: "성능, 가용성, 추천 시스템 관점에서 핵심 문제 해결 경험을 정리한 포트폴리오",
      stack: ["Backend Engineering", "Architecture", "Troubleshooting"],
      link: "#"
    }
  ];

  return (
    <div>
      <SectionHeader title="Projects" subtitle="Selected works focused on backend engineering" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div 
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded">
                {p.type}
              </span>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition-colors">
                <ExternalLink size={18} />
              </a>
            </div>
            <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{p.name}</h3>
            <p className="text-sm text-gray-500 mb-6 flex-grow leading-relaxed">{p.desc}</p>
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {p.stack.map(s => (
                <span key={s} className="text-[10px] font-mono bg-gray-50 text-gray-400 px-2 py-1 rounded border border-gray-100">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SkillsSection() {
  const categories = [
    {
      title: "Backend",
      skills: [
        { name: "Java", slug: "java" },
        { name: "Spring Boot", slug: "springboot" },
        { name: "Spring Security", slug: "springsecurity" },
        { name: "JPA", slug: "hibernate" },
        { name: "MyBatis", slug: "mybatis" }
      ]
    },
    {
      title: "Database & Cache",
      skills: [
        { name: "MySQL", slug: "mysql" },
        { name: "Redis", slug: "redis" },
        { name: "SQLite", slug: "sqlite" }
      ]
    },
    {
      title: "Infrastructure & Tools",
      skills: [
        { name: "GitHub", slug: "github" },
        { name: "Gradle", slug: "gradle" },
        { name: "Swagger", slug: "swagger" },
        { name: "Postman", slug: "postman" }
      ]
    },
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", slug: "html5" },
        { name: "CSS3", slug: "css3" },
        { name: "JavaScript", slug: "javascript" }
      ]
    },
    {
      title: "AI / Data",
      skills: [
        { name: "Python", slug: "python" },
        { name: "Pandas", slug: "pandas" },
        { name: "Flask", slug: "flask" }
      ]
    },
    {
      title: "Mobile / Other",
      skills: [
        { name: "Android", slug: "android" },
        { name: "Kotlin", slug: "kotlin" }
      ]
    }
  ];

  return (
    <div>
      <SectionHeader title="Technical Skills" subtitle="My toolbox for building robust systems" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <div key={cat.title} className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-6 border-b border-gray-50 pb-2">
              {cat.title}
            </h3>
            <div className="space-y-4">
              {cat.skills.map(skill => (
                <div key={skill.name} className="flex items-center justify-between group">
                  <span className="text-sm font-medium text-gray-600 group-hover:text-blue-600 transition-colors">
                    {skill.name}
                  </span>
                  <img 
                    src={`https://cdn.simpleicons.org/${skill.slug}`} 
                    alt={skill.name}
                    className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all opacity-40 group-hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceSection() {
  const experiences = [
    {
      year: "2025 - 현재",
      title: "백엔드 중심 프로젝트 수행",
      desc: "성능 최적화, 장애 대응, 추천 시스템 설계를 중심으로 포트폴리오 프로젝트 고도화"
    },
    {
      year: "2024 - 2025",
      title: "KB국민은행 It's Your Life 5기 부트캠프",
      desc: "FInNS 프로젝트 백엔드 개발, 금융 데이터 처리 및 API 설계, 최우수상 수상"
    },
    {
      year: "2024 - 현재",
      title: "개인/팀 프로젝트 경험",
      desc: "백엔드 구조 설계, 외부 API 연동, 데이터 처리 및 서비스 안정성 개선"
    },
    {
      year: "2020 - 2024",
      title: "컴퓨터공학 기반 학습 및 실무 역량 강화",
      desc: "Java, Spring, DB, 네트워크, 운영체제 등 백엔드 기반 역량 축적"
    }
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <SectionHeader title="Experience" subtitle="My journey and milestones" />
      <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
        {experiences.map((exp, i) => (
          <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-gray-100 group-[.is-active]:bg-blue-600 text-gray-400 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors duration-500">
              <ChevronRight size={16} className={i % 2 === 0 ? 'md:rotate-180' : ''} />
            </div>
            {/* Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-gray-900">{exp.title}</div>
                <time className="font-mono text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">{exp.year}</time>
              </div>
              <div className="text-gray-500 text-sm font-light leading-relaxed">{exp.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactSection() {
  const contacts = [
    { label: "Email", value: "dydrltk1379@gmail.com", icon: <Mail size={20} />, link: "mailto:dydrltk1379@gmail.com" },
    { label: "GitHub", value: "github.com/dydrltk1379", icon: <Github size={20} />, link: "https://github.com/dydrltk1379" },
    { label: "Blog / Profile", value: "Technical Blog", icon: <BookOpen size={20} />, link: "#" },
    { label: "Portfolio (PDF)", value: "Download Portfolio", icon: <FileText size={20} />, link: "#" }
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <SectionHeader title="Contact" subtitle="Let's build something great together" />
      <div className="grid grid-cols-1 gap-4">
        {contacts.map((c) => (
          <a 
            key={c.label}
            href={c.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-6 bg-white rounded-[24px] border border-gray-100 shadow-sm hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-50 text-gray-400 rounded-xl group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                {c.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-0.5">{c.label}</p>
                <p className="font-medium text-gray-700">{c.value}</p>
              </div>
            </div>
            <ChevronRight className="text-gray-300 group-hover:text-blue-600 transition-colors" size={20} />
          </a>
        ))}
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <div className="mb-12 text-center md:text-left">
      <h2 className="text-4xl font-bold tracking-tighter mb-2">{title}</h2>
      <p className="text-gray-400 font-light">{subtitle}</p>
    </div>
  );
}
