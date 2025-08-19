import React, { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  Code,
  Database,
  Cloud,
  Brain,
  Award,
  Calendar,
  MapPin,
  ChevronDown,
  Star,
  GitBranch,
  Users,
  Zap,
  Download,
  ArrowRight,
  Send,
  BookOpen,
  Trophy,
  Target,
  Rocket,
  Hand,
} from "lucide-react";

const GradientText = ({
  children,
  className = "",
  gradient = "from-cyan-400 via-purple-500 to-pink-500",
}) => (
  <span
    className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent ${className}`}
  >
    {children}
  </span>
);

const AnimatedCard = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [ref, setRef] = useState(null);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  return (
    <div
      ref={setRef}
      className={`transform transition-all duration-1000 ${
        isVisible
          ? "translate-y-0 opacity-100 scale-100"
          : "translate-y-20 opacity-0 scale-95"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Navigation = ({ scrollY }) => {
  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Experience",
    "Contact",
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrollY > 50
          ? "bg-black/30 backdrop-blur-xl border-b border-white/20"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold tracking-wider">
            <GradientText className="font-mono">{"<Mahi/>"}</GradientText>
          </div>
          <div className="hidden md:flex space-x-8">
            {navItems.map((item, i) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative group py-2 px-1 hover:text-cyan-400 transition-all duration-300"
                style={{ animationDelay: `${i * 10}ms` }}
              >
                <span className="relative z-10">{item}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300" />
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
// Hero Section Component
const HeroSection = ({ isLoaded, typedText }) => {
  const socialLinks = [
    { icon: Mail, href: "mailto:mahikachhadiya17@gmail.com", label: "Email" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Phone, href: "tel:+918141966998", label: "Phone" },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-pulse" />

      <div className="container mx-auto px-6 text-center relative z-10">
        <div
          className={`transition-all duration-2000 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {/* Heading */}
          <div className="mb-12">
            <h2 className="text-xl md:text-2xl text-cyan-300 flex items-center justify-center gap-2 mb-2">
              Hello <span>👋🏻</span>
            </h2>

            <h1 className="text-5xl md:text-8xl font-black leading-none tracking-wide flex justify-center gap-4">
              <span>I'm</span>
              <GradientText className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
                Mahi
              </GradientText>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            An ICT Undergraduate specializing in
            <br className="hidden sm:block" />
            full-stack development and building AI-powered applications.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <a
              href="#projects"
              className="group relative overflow-hidden bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25"
            >
              <span className="relative z-10 flex items-center justify-center">
                View My Work{" "}
                <ArrowRight
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>

            <a
              href="/ResumeMahiFinal.pdf"
              download
              className="group border-2 border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-white/10 hover:border-cyan-400 backdrop-blur-sm"
            >
              <span className="flex items-center justify-center">
                <Download
                  className="mr-2 group-hover:animate-bounce"
                  size={20}
                />
                Download CV
              </span>
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center space-x-6 mb-16">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group p-4 bg-white/5 backdrop-blur-lg rounded-full border border-white/10 hover:bg-white/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110 hover:rotate-12"
              >
                <Icon
                  size={24}
                  className="group-hover:text-cyan-400 transition-colors"
                />
              </a>
            ))}
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
        >
          <ChevronDown
            size={32}
            className="text-gray-400 hover:text-cyan-300 transition-colors"
          />
        </a>
      </div>
    </section>
  );
};

// About Section Component
const AboutSection = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <AnimatedCard delay={100}>
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black mb-8">
              ABOUT <GradientText>ME</GradientText>
            </h2>
          </div>
        </AnimatedCard>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          <AnimatedCard delay={100}>
            <div className="space-y-8">
              <div className="text-2xl font-light leading-relaxed text-gray-300 text-justify">
                I’m an ICT Undergraduate with a{" "}
                <GradientText className="font-bold">9.95 CGPA</GradientText> and
                a strong passion for both{" "}
                <GradientText className="font-bold">
                  AI and full-stack development
                </GradientText>
                .
              </div>

              <div className="text-lg text-gray-400 leading-relaxed space-y-4 text-justify">
                <p>
                  I'm committed to building real-world solutions that blend
                  smart engineering with thoughtful design and I'm excited to
                  keep pushing boundaries in tech.
                </p>
                <p>
                  I’ve worked on transformer-based deep learning models for
                  satellite image analysis, built production-ready web
                  applications, and participated in national hackathons.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-8">
                <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl border border-white/10">
                  <Target className="text-cyan-400" size={24} />
                  <div>
                    <div className="font-semibold">Focus</div>
                    <div className="text-sm text-gray-400">AI & Full-Stack</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl border border-white/10">
                  <MapPin className="text-purple-400" size={24} />
                  <div>
                    <div className="font-semibold">Location</div>
                    <div className="text-sm text-gray-400">Gujarat, India</div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard delay={100}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl blur-xl" />
              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8 space-y-6">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-2xl flex items-center justify-center">
                    <BookOpen className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Education</h3>
                  </div>
                </div>

                <div>
                  <div className="text-xl font-semibold">
                    B.Tech in Information and Communication Technology
                  </div>
                  <div className="text-purple-400 font-medium">
                    Pandit Deendayal Energy University
                  </div>
                  <div className="text-gray-400 flex items-center space-x-4 mt-2">
                    <span>Oct 2022 - Present</span>
                    <span className="px-3 py-1 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full text-yellow-400 text-sm">
                      CGPA: 9.95
                    </span>
                  </div>
                  <div className="text-sm text-white-500 mt-2">
                    Minor in Computational Data Science
                  </div>
                </div>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
};

// Experience Section Component
const ExperienceSection = () => {
  const experiences = [
    {
      role: "React Developer Intern (Remote)",
      company: "WALD Solutions",
      duration: "26 May 2025 – 18 July 2025",
      points: [
        "Developed responsive, accessible user interfaces using React.js and Tailwind CSS for client projects.",
        "Collaborated in an agile development team to build 5+ production-ready components with focus on UI/UX best practices.",
        "Gained hands-on experience in component reusability, code reviews, and cross-browser compatibility testing.",
      ],
      gradient: "from-purple-400 to-pink-500",
    },
  ];

  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6">
        <AnimatedCard delay={100}>
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black mb-8">
              MY <GradientText>EXPERIENCE</GradientText>
            </h2>
          </div>
        </AnimatedCard>

        <div className="space-y-12 max-w-5xl mx-auto">
          {experiences.map((exp, i) => (
            <AnimatedCard key={exp.role} delay={i * 10}>
              <div className="relative p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 group">
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${exp.gradient} opacity-20 rounded-3xl blur-xl group-hover:opacity-30 transition-opacity duration-500`}
                />
                <div className="relative z-10 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <span className="text-gray-400 text-sm">
                      {exp.duration}
                    </span>
                  </div>
                  <div className="text-xl text-cyan-400">{exp.company}</div>
                  <ul className="text-gray-300 text-base leading-relaxed space-y-2 list-disc pl-5 text-justify">
                    {exp.points.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
};

// Skills Section Component
const SkillsSection = () => {
  const skills = {
    languages: {
      items: ["Python", "JavaScript", "C++", "HTML, CSS"],
      color: "from-blue-400 to-cyan-400",
      icon: Code,
    },
    frontend: {
      items: ["React.js", "Next.js", "Tailwind CSS", "Material UI"],
      color: "from-purple-400 to-pink-400",
      icon: Zap,
    },
    backend: {
      items: ["Node.js", "Express.js", "Flask", "REST APIs"],
      color: "from-green-400 to-teal-400",
      icon: Database,
    },
    cloud: {
      items: ["Vercel", "Railway", "AWS"],
      color: "from-orange-400 to-red-400",
      icon: Cloud,
    },
    databases: {
      items: ["MongoDB", "MySQL", "Firebase"],
      color: "from-yellow-400 to-orange-400",
      icon: Database,
    },
    tools: {
      items: ["Git, GitHub", "Postman", "VS Code"],
      color: "from-indigo-400 to-purple-400",
      icon: GitBranch,
    },
    aiml: {
      items: [
        "Machine Learning",
        "Deep Learning",
        "Transformers",
        "Computer Vision",
        "TensorFlow",
      ],
      color: "from-pink-400 to-rose-400",
      icon: Brain,
    },
  };

  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6">
        <AnimatedCard delay={100}>
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black mb-8">
              MY <GradientText>SKILLS</GradientText>
            </h2>
          </div>
        </AnimatedCard>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {Object.entries(skills).map(
            ([category, { items, color, icon: Icon }], i) => (
              <AnimatedCard key={category} delay={i * 10}>
                <div className="group relative">
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${color} opacity-10 rounded-3xl blur-xl group-hover:opacity-20 transition-opacity duration-300`}
                  />
                  <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 hover:border-white/30 transition-all duration-500 group-hover:scale-105">
                    <div className="flex items-center mb-6">
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${color} rounded-2xl flex items-center justify-center mr-4`}
                      >
                        <Icon className="text-white" size={24} />
                      </div>
                      <h3 className="text-2xl font-bold capitalize">
                        {category
                          .replace("aiml", "AI/ML")
                          .replace("frontend", "Frontend")
                          .replace("backend", "Backend")}
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {items.map((skill, j) => (
                        <div
                          key={skill}
                          className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300"
                        >
                          <div
                            className={`w-2 h-2 bg-gradient-to-r ${color} rounded-full`}
                          />
                          <span className="text-gray-300 group-hover:text-white transition-colors">
                            {skill}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            )
          )}
        </div>
      </div>
    </section>
  );
};

// Projects Section Component
const ProjectsSection = () => {
  const projects = [
    {
      title: "EcoWaste",
      subtitle: "AI-Powered Waste Management Platform",
      description:
        "A platform for NGOs with offline-first architecture, multilingual support, and real-time analytics built for low-connectivity areas.",
      tech: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
      features: [
        "Real-time Analytics",
        "Offline Architecture",
        "Role-based Auth",
        "Multilingual Support",
      ],
      github: "https://github.com/Maahhiii/EcoWaste",
      demo: "https://ecowaste.up.railway.app/",
      gradient: "from-green-400 to-blue-500",
      image: "/ecowasteimg.jpg",
    },
    {
      title: "PInfluence",
      subtitle: "AI-Powered Lifestyle Discovery",
      description:
        "Pinterest-inspired platform using BLIP AI model for automatic image tagging. Includes smart search and commerce integration.",
      tech: ["React.js", "Python", "Firebase", "Material UI"],
      features: [
        "AI Image Tagging",
        "Smart Search",
        "Social Sharing",
        "Shopping Integration",
      ],
      github: "https://github.com/Maahhiii/PInfluence",
      demo: "https://p-influence.vercel.app/",
      gradient: "from-purple-400 to-pink-500",
      image: "pinfluence.png",
    },
  ];

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        {/* Title */}
        <AnimatedCard delay={100}>
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black mb-8">
              MY <GradientText>PROJECTS</GradientText>
            </h2>
          </div>
        </AnimatedCard>

        {/* Projects List */}
        <div className="space-y-20 max-w-7xl mx-auto">
          {projects.map((project, i) => (
            <AnimatedCard key={project.title} delay={i * 10}>
              <div className="group relative">
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-10 rounded-3xl blur-2xl group-hover:opacity-20 transition-opacity duration-500`}
                />
                {/* Card */}
                <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden hover:border-white/30 transition-all duration-500 group-hover:scale-[1.02]">
                  <div className="p-12">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                      {/* Left side */}
                      <div className="space-y-8">
                        <div>
                          <div className="text-sm text-gray-400 uppercase tracking-widest mb-2">
                            {project.subtitle}
                          </div>
                          <h3 className="text-4xl md:text-5xl font-black mb-6 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-cyan-400 group-hover:to-purple-500 transition-all duration-300">
                            {project.title}
                          </h3>
                          <p className="text-xl text-gray-300 leading-relaxed mb-8 text-justify">
                            {project.description}
                          </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-bold text-cyan-400 mb-4 flex items-center">
                              <Star className="mr-2" size={18} />
                              Key Features
                            </h4>
                            <ul className="space-y-2">
                              {project.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-center text-gray-300"
                                >
                                  <div
                                    className={`w-2 h-2 bg-gradient-to-r ${project.gradient} rounded-full mr-3`}
                                  />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Tech + Buttons */}
                        <div className="flex flex-wrap gap-3 pt-6">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className={`px-4 py-2 bg-gradient-to-r ${project.gradient} bg-opacity-20 rounded-full text-sm border border-white/10 hover:border-white/30 transition-all duration-300`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right side preview box */}
                      <div className="relative">
                        <div className="flex space-x-4 pt-4 mb-8">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center space-x-2 px-6 py-3 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 group/btn"
                          >
                            <Github
                              size={20}
                              className="group-hover/btn:rotate-12 transition-transform"
                            />
                            <span>Code</span>
                          </a>
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className={`flex items-center space-x-2 px-6 py-3 bg-gradient-to-r ${project.gradient} rounded-full hover:scale-105 transition-all duration-300 group/btn`}
                          >
                            <ExternalLink
                              size={20}
                              className="group-hover/btn:rotate-12 transition-transform"
                            />
                            <span>Live Demo</span>
                          </a>
                        </div>
                        <div
                          className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl blur-2xl opacity-30`}
                        />
                        <div className="relative lg:col-span-2">
                          <div
                            className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl blur-2xl opacity-30`}
                          />
                          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/20 group/preview">
                            <img
                              src={project.image}
                              alt={`${project.title} preview`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover/preview:opacity-100 transition-opacity duration-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section Component
const ContactSection = () => {
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "mahikachhadiya17@gmail.com",
      href: "mailto:mahikachhadiya17@gmail.com",
      gradient: "from-red-400 to-pink-500",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-8141966998",
      href: "tel:+918141966998",
      gradient: "from-green-400 to-blue-500",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "Visit Profile",
      href: "https://github.com/Maahhiii",
      gradient: "from-gray-600 to-gray-800",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Visit Profile",
      href: "https://www.linkedin.com/in/mahikachhadiya23/",
      gradient: "from-blue-500 to-blue-700",
    },
  ];

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <AnimatedCard delay={100}>
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black mb-8">
              LET'S <GradientText>CONNECT</GradientText>
            </h2>
          </div>
        </AnimatedCard>

        <div className="max-w-6xl mx-auto">
          <AnimatedCard delay={100}>
            <div className="text-center mb-16">
              <p className="text-2xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
                I'm always excited to discuss new opportunities, innovative
                projects, and collaborations. Let's build the future together!
              </p>
            </div>
          </AnimatedCard>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contacts.map((contact, i) => (
              <AnimatedCard key={contact.label} delay={i * 10}>
                <a
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${contact.gradient} opacity-20 rounded-3xl blur-xl group-hover:opacity-30 transition-opacity duration-500`}
                  />
                  <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 px-8 py-12 hover:border-white/30 transition-all duration-500 group-hover:scale-105 text-center">
                    <div
                      className={`w-16 h-16 mb-6 rounded-full flex items-center justify-center mx-auto bg-gradient-to-r ${contact.gradient} shadow-md`}
                    >
                      <contact.icon className="text-white" size={28} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white">
                      {contact.label}
                    </h3>
                    <p className="text-gray-400 text-sm break-all">
                      {contact.value}
                    </p>
                  </div>
                </a>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="py-16 border-t border-white/10 relative">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-6">
          <p className="text-gray-400 text-lg">
            Crafted with love using React, Tailwind CSS, and a cup of ☕.
          </p>

          <div className="text-gray-500 text-sm">
            © 2025 Mahi Kachhadiya. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Portfolio Component
const Portfolio = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const texts = [
    "Full-Stack Developer",
    "AI/ML Enthusiast",
    "Research Scholar",
    "Problem Solver",
  ];
  const currentText = texts[currentTextIndex];

  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white 0overflow-x-hidden relative">
      <Navigation scrollY={scrollY} />
      <HeroSection isLoaded={isLoaded} typedText={typedText} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />

      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 z-50 origin-left transition-transform duration-300"
        style={{
          transform: `scaleX(${
            scrollY /
            (document.documentElement.scrollHeight - window.innerHeight)
          })`,
        }}
      />
    </div>
  );
};

export default Portfolio;
