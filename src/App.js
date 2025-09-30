import React, { useState, useEffect, useRef } from 'react';

// --- Theme and Data Constants ---
const PRIMARY_COLOR = '#6366f1'; // Indigo-500
const SECONDARY_COLOR = '#4f46e5'; // Indigo-600
const BG_COLOR = '#05070c'; // Near Black
const TEXT_COLOR = '#d1d5db'; // Gray-300
const TEXT_LIGHT = '#ffffff'; // White

const resumeData = {
    personal: {
        name: "ADIREDDY MADHU VARSHINI",
        title: "AI & ML Specialist | Computer Science Engineer",
        tagline: "Building the future of smart systems through data and intelligence.",
        email: "adireddymadhuvarshini@gmail.com",
        phone: "9030850648",
        linkedin: "https://www.linkedin.com/in/adireddy-madhuvarshini-4b6925340",
        github: "https://github.com/your-github-profile",
        photoPlaceholder: "/profile.jpg",
    },
    summary: "A results-driven Computer Science student specializing in **Artificial Intelligence and Machine Learning**. I possess strong foundations in programming, complex data structures, and real-world problem solving. My expertise lies in blending code with creative data solutions to design and deploy intelligent systems that drive quantifiable results and innovation.",
    metrics: [
        { value: "8.7", label: "CGPA (AI & ML)" },
        { value: "5+", label: "Major Projects Delivered" },
        { value: "Python, Java", label: "Core Language Expertise" },
        { value: "AI & ML", label: "Primary Domain Focus" },
    ],
    skills: {
        CORE_DOMAINS: ["Data Analytics", "Machine Learning", "Artificial Intelligence", "Deep Learning"],
        LANGUAGES_AND_FRAMEWORKS: ["Python", "Java", "SQL", "Data Structures", "Algorithms", "TensorFlow", "Keras"],
        TOOLS_AND_PLATFORMS: ["MySQL", "MS Excel", "VS Code", "Jupyter Notebook", "Streamlit", "OpenCV"],
        SOFT_SKILLS: ["Project Management", "Teamwork", "Time Management", "Communication"],
    },
    projects: [
        {
            id: 1,
            name: "ML Prediction Model for Healthcare Sector",
            description: "Developed a smart health prediction system utilizing advanced ML techniques to forecast diseases based on symptom analysis, achieving a high prediction accuracy.",
            tech: ["Python", "pandas", "NumPy", "scikit-learn"],
            image: "/project1.png",
            link: "#",
        },
        {
            id: 2,
            name: "Maxillofacial Fracture Detection using Transfer Learning",
            description: "Engineered an AI system for precise fracture detection in CT scans. The solution utilizes the ResNet50 Convolutional Neural Network (CNN) architecture via transfer learning.",
            tech: ["Python", "TensorFlow", "Keras", "OpenCV", "Matplotlib"],
            image: "/project2.png",
            link: "#",
        },
        {
            id: 3,
            name: "Learning Assistant - GEM Program",
            description: "Contributed to the development of a learning assistant program, leveraging the Gemini AI Gem to facilitate group learning, clarify complex course concepts, and promote collaborative problem solving among students.",
            tech: ["Gemini AI Gem", "Collaboration Tools"],
            image: "/project3.png",
            link: "#",
        },
        {
            id: 4,
            name: "Smart Irrigation Dashboard",
            description: "Built a real-time, data-driven dashboard that processes sensor data to predict water flow needs and automate irrigation systems, optimizing resource usage and efficiency.",
            tech: ["Python", "Streamlit", "Excel", "Sensor API"],
            image: "/project4.png",
            link: "#",
        },
    ],
    experience: [
        {
            title: "Java Programming Intern",
            company: "NelTech Edu, Hyderabad",
            date: "Dec 2024 - Jan 2025",
            description: [
                "**Developed 5+ Java applications** to deeply demonstrate Object-Oriented Programming (OOPs) concepts.",
                "Gained crucial hands-on experience with Java collections, exceptional handling, and file input/output systems, solidifying core development principles.",
            ],
        },
    ],
    education: [
        {
            degree: "B.Tech in Computer Science and Engineering (AI & ML)",
            institution: "St. Martin's Engineering College - Hyderabad, Telangana",
            years: "2022 - 2026",
            cgpa: "8.7 CGPA",
        },
        {
            degree: "Intermediate",
            institution: "St. Martin's Engineering College - Hyderabad, Telangana",
            years: "2020 - 2022",
        },
    ],
    certificates: [
        { name: "Artificial Intelligence and Data Analytics Internship Completion", issuer: "Edunet", date: "07/2025" },
        { name: "Process Data", issuer: "Coursera", date: "07/2025" },
        { name: "Prepare Data For Exploration", issuer: "Coursera", date: "07/2025" },
        { name: "Ask Questions to Make Data Driven Decisions", issuer: "Coursera", date: "07/2025" },
        { name: "Gen Al Agents & Workflow Automation", issuer: "NPTEL + IIT Bombay", date: "06/2025" },
        { name: "Data Analytics Foundation", issuer: "Coursera", date: "05/2025" },
    ],
};

// --- Helper Components (SVG Icons) ---
const IconLinkedin = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
    </svg>
);

const IconGithub = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.21c2.8.34 5.8 1.43 5.8 6.27a6 6 0 0 1-6 6v0" /><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5a.5.5 0 0 0 .54.14.5.5 0 0 0 .32-.24c.2-.38.25-.8.15-1.2l-.3-1.45a.5.5 0 0 0-.27-.37c-1.3-.87-1.57-2.1-1.57-2.1-.22-.57-.54-.72-.54-.72-.45-.3-.02-.28.34-.28.37 0 .56.34.56.34.35.59.93.42 1.25.32.03-.25.13-.5.25-.62-1.3-.15-2.67-.65-2.67-2.92a2.37 2.37 0 0 1 .65-1.76c-.06-.15-.28-.83.06-1.74 0 0 .53-.17 1.74.67.5-.15 1.05-.23 1.6-.23s1.1.08 1.6.23c1.2-.84 1.73-.67 1.73-.67.34.91.12 1.59.06 1.74a2.37 2.37 0 0 1 .65 1.76c0 2.27-1.37 2.77-2.68 2.92.11.1.2.22.28.36.08.13.12.3.12.48l-.01 1.05a.5.5 0 0 0 .15.35c.1.1.2.14.3.14h0a.5.5 0 0 0 .4-.22c.2-.38.25-.8.15-1.2l-.3-1.45a.5.5 0 0 0-.27-.37c-1.3-.87-1.57-2.1-1.57-2.1z" />
    </svg>
);

const IconMail = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6L12 13L2 6" />
    </svg>
);

const IconPhone = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92L18.8 19.86a2 2 0 0 1-2.83 0L13.14 16.8a2 2 0 0 1 0-2.83L16.08 10.1a2 2 0 0 1 2.83 0L21.8 13.92a2 2 0 0 1 0 2.83z" /><path d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10" />
    </svg>
);

const IconLink = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3.52-3.52a5 5 0 0 0-7.07-7.07L10 6.46" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3.52 3.52a5 5 0 0 0 7.07 7.07L14 17.54" />
    </svg>
);

const IconCode = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 18l4-4-4-4" /><path d="M8 6l-4 4 4 4" /><path d="M12 2v20" />
    </svg>
);

const IconTarget = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
);

const IconGraduationCap = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21.5 10.5V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h15.5" /><path d="M14 7l-5 5" /><path d="M19 12l2 2" /><path d="M14 17l2 2" />
    </svg>
);

const IconBriefcase = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
);

// --- Component for Scroll-Based Fade-In Animation ---
const AnimatedSection = ({ id, children, className = "", delay = 0 }) => {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            });
        }, {
            rootMargin: '0px 0px -15% 0px',
        });

        const currentRef = domRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    const visibilityClasses = isVisible
        ? 'opacity-100 translate-y-0 scale-100'
        : 'opacity-0 translate-y-12 scale-98';

    return (
        <section
            id={id}
            ref={domRef}
            style={{ transitionDelay: `${delay}ms` }}
            className={`py-20 px-4 md:px-12 transition-all duration-1000 ease-out ${visibilityClasses} ${className}`}
        >
            {children}
        </section>
    );
};

// --- Custom Components for Visual Flair ---
const BackgroundCanvas = () => (
    <div className="absolute inset-0 z-0 overflow-hidden opacity-50">
        <div className="absolute inset-0 bg-repeat bg-center animate-dataFlow" style={{
            backgroundImage: `linear-gradient(to right, ${BG_COLOR} 1px, transparent 1px), linear-gradient(to bottom, ${BG_COLOR} 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
            opacity: 0.1,
        }}></div>
        <div className="absolute inset-0 bg-repeat bg-center animate-dataFlowFast" style={{
            backgroundImage: `linear-gradient(to right, ${BG_COLOR} 1px, transparent 1px), linear-gradient(to bottom, ${BG_COLOR} 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            opacity: 0.15,
        }}></div>
        <div className="absolute top-0 left-1/2 w-96 h-96 -translate-x-1/2 bg-indigo-500 rounded-full blur-[100px] opacity-10"></div>
    </div>
);

const TypingEffect = ({ text, speed = 30 }) => {
    const [displayedText, setDisplayedText] = useState("");
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + text[index]);
                setIndex((prev) => prev + 1);
            }, speed);

            return () => clearTimeout(timeout);
        }
    }, [index, text, speed]);

    return (
        <span className="min-h-[3rem] inline-block">
            {displayedText}
            <span className="animate-cursor bg-indigo-400 w-1 inline-block h-6 ml-1"></span>
        </span>
    );
};

// NEW: Image Modal Component
const ImageModal = ({ image, onClose }) => {
    if (!image) return null;

    return (
        <div 
            className="fixed inset-0 z-50 bg-black bg-opacity-80 flex justify-center items-center p-4"
            onClick={onClose}
        >
            <div className="relative p-2 bg-gray-900 rounded-lg shadow-xl max-w-5xl max-h-full overflow-auto" onClick={e => e.stopPropagation()}>
                <button
                    className="absolute top-2 right-2 text-white text-3xl font-bold p-2"
                    onClick={onClose}
                >
                    &times;
                </button>
                <img src={image} alt="Enlarged Project" className="w-full h-auto rounded-lg" />
            </div>
        </div>
    );
};


// MODIFIED: ProjectCard Component
const ProjectCard = ({ project, onImageClick }) => (
    <div className="group bg-[#0f172a] rounded-xl overflow-hidden shadow-2xl transition-all duration-500 transform hover:scale-[1.03] border border-gray-800 hover:border-indigo-500/50 relative">
        <div className="absolute inset-0 border-4 rounded-xl border-transparent group-hover:border-indigo-500/70 transition-all duration-500 opacity-0 group-hover:opacity-100 animate-borderGlow pointer-events-none"></div>

        {/* This div is now the clickable image area */}
        <div className="relative overflow-hidden cursor-pointer" onClick={() => onImageClick(project.image)}>
            <img
                src={project.image}
                alt={`Visual for ${project.name}`}
                className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-indigo-600/10 group-hover:bg-indigo-600/30 transition-all duration-500"></div>
        </div>
        <div className="p-6 space-y-4 border-t border-gray-800">
            <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:text-indigo-400">{project.name}</h3>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-white transition-colors duration-300 transform group-hover:scale-125">
                    <IconLink className="w-6 h-6" />
                </a>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-800 pt-4">
                {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-mono px-2 py-0.5 rounded bg-gray-700/50 text-indigo-300 border border-indigo-500/50">
                        {tech}
                    </span>
                ))}
            </div>
        </div>
    </div>
);

// --- Dynamic Skill Filtering Component ---
const SkillsSection = () => {
    const [activeDomain, setActiveDomain] = useState('ALL');

    const handleDomainClick = (domain) => {
        setActiveDomain(domain === activeDomain ? 'ALL' : domain);
    };

    const isSkillActive = (skill) => {
        if (activeDomain === 'ALL') return true;
        const skillsInActiveDomain = resumeData.skills[activeDomain] || [];
        return skillsInActiveDomain.includes(skill);
    };

    const allSkills = Object.values(resumeData.skills).flat();
    const uniqueSkills = [...new Set(allSkills)];
    const domains = Object.keys(resumeData.skills);

    return (
        <AnimatedSection id="skills" className="bg-[#05070c] text-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-extrabold text-white mb-12 text-center border-b-2 border-indigo-500/50 pb-4">
                    TECHNICAL STACK & COMPETENCIES
                </h2>
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <button
                        onClick={() => setActiveDomain('ALL')}
                        className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-[1.05] ${activeDomain === 'ALL'
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/50'
                                : 'bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700'
                            }`}
                    >
                        ALL SKILLS
                    </button>
                    {domains.map((domain) => (
                        <button
                            key={domain}
                            onClick={() => handleDomainClick(domain)}
                            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-[1.05] ${activeDomain === domain
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/50'
                                    : 'bg-gray-800 text-gray-300 border border-gray-700 hover:bg-gray-700'
                                }`}
                        >
                            {domain.replace('_', ' ')}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                    {uniqueSkills.map((skill, index) => (
                        <div
                            key={index}
                            className={`p-4 rounded-xl text-center transition-all duration-500 border-2 ${isSkillActive(skill)
                                    ? 'bg-indigo-900/40 border-indigo-500/70 shadow-indigo-500/30 shadow-md transform hover:scale-[1.05]'
                                    : 'bg-gray-800/20 border-gray-700/50 text-gray-500 filter grayscale opacity-50'
                                }`}
                        >
                            <span className="text-lg font-medium">{skill}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-16 pt-10 border-t border-gray-800 grid grid-cols-1 md:grid-cols-4 gap-8">
                    {domains.map((domain, index) => (
                        <div key={index} className="space-y-3 p-4 border-l-4 border-indigo-500 bg-gray-900/30 rounded-lg">
                            <h4 className="text-xl font-semibold text-indigo-400">{domain.replace('_', ' ')}</h4>
                            <p className="text-sm text-gray-400">{resumeData.skills[domain].join(', ')}</p>
                        </div>
                    ))}
                </div>
            </div>
        </AnimatedSection>
    );
};

// --- Timeline Components for Education & Experience ---
const TimelineEntry = ({ item, isExperience, isOdd }) => (
    <div className={`mb-8 flex justify-between items-center w-full ${isOdd ? 'md:flex-row-reverse' : 'md:flex-row'} group`}>
        <div className="order-1 w-5/12 hidden md:block"></div>
        <div className="z-10 flex items-center order-1 bg-indigo-600 shadow-xl w-8 h-8 rounded-full transition-transform duration-500 transform group-hover:scale-125">
            <h1 className="mx-auto text-white font-semibold text-lg">{isExperience ? <IconBriefcase className="w-4 h-4" /> : <IconGraduationCap className="w-4 h-4" />}</h1>
        </div>
        <div className="order-1 bg-[#1f2833] rounded-lg shadow-xl w-full md:w-5/12 px-6 py-4 border border-indigo-700/50 transition-transform duration-500 transform group-hover:scale-[1.02] relative before:content-[''] before:absolute before:w-4 before:h-4 before:bg-indigo-500 before:rotate-45 before:top-4 before:z-0 before:opacity-0 group-hover:before:opacity-100 transition-opacity">
            <p className="text-sm font-semibold text-indigo-400 mb-1">{item.years || item.date}</p>
            <h3 className="text-xl font-bold text-white">{item.degree || item.title}</h3>
            <p className="text-lg text-gray-400">{item.institution || item.company}</p>
            {item.cgpa && <p className="text-md text-indigo-300 mt-1">{item.cgpa}</p>}
            {item.description && (
                <ul className="list-disc list-outside space-y-1 text-gray-500 text-sm pl-5 pt-2">
                    {item.description.map((point, i) => <li key={i}>{point}</li>)}
                </ul>
            )}
        </div>
    </div>
);

const EducationSection = () => (
    <AnimatedSection id="education" className="bg-[#111827] text-gray-300">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-extrabold text-white mb-12 text-center">
                ACADEMIC & PROFESSIONAL TIMELINE
            </h2>
            <div className="relative wrap overflow-hidden p-10 h-full">
                <div className="border-2-2 border-opacity-20 border-indigo-500 h-full border absolute left-1/2 hidden md:block animate-pulseLine"></div>
                {[...resumeData.education, ...resumeData.experience].map((item, index) => (
                    <TimelineEntry 
                        key={index} 
                        item={item} 
                        isExperience={!!item.company} 
                        isOdd={index % 2 !== 0} 
                    />
                ))}
            </div>
        </div>
    </AnimatedSection>
);

const CertificationsBlock = () => (
    <div className="max-w-4xl mx-auto mt-16 p-8 bg-[#0f172a] rounded-xl shadow-2xl border border-indigo-700/50">
        <h3 className="text-3xl font-bold text-white mb-6 flex items-center border-b border-gray-800 pb-3">
            <IconGraduationCap className="w-8 h-8 mr-3 text-indigo-400" />
            CERTIFICATIONS & ADVANCED LEARNING
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
            {resumeData.certificates.map((cert, index) => (
                <li key={index} className="flex items-start p-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors duration-200 border-l-4 border-indigo-500">
                    <IconTarget className="w-5 h-5 mt-1 mr-3 text-indigo-400 flex-shrink-0" />
                    <div>
                        <p className="font-semibold text-white">{cert.name}</p>
                        <p className="text-sm text-gray-400">{cert.issuer} ({cert.date})</p>
                    </div>
                </li>
            ))}
        </ul>
    </div>
);

// --- Section Rendering ---
const Header = () => (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#05070c]/90 backdrop-blur-md shadow-xl border-b border-gray-800">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <a href="#home" className="text-3xl font-extrabold tracking-widest text-indigo-400 hover:text-indigo-300 transition-colors duration-300">
                Madhu Varshini
            </a>
            <ul className="hidden md:flex space-x-8 text-lg font-medium">
                <li><a href="#about" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 relative group"><span className="absolute left-0 bottom-0 h-0.5 w-0 bg-indigo-500 group-hover:w-full transition-all duration-300"></span>ABOUT</a></li>
                <li><a href="#skills" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 relative group"><span className="absolute left-0 bottom-0 h-0.5 w-0 bg-indigo-500 group-hover:w-full transition-all duration-300"></span>SKILLS</a></li>
                <li><a href="#projects" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 relative group"><span className="absolute left-0 bottom-0 h-0.5 w-0 bg-indigo-500 group-hover:w-full transition-all duration-300"></span>PROJECTS</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 relative group"><span className="absolute left-0 bottom-0 h-0.5 w-0 bg-indigo-500 group-hover:w-full transition-all duration-300"></span>CONTACT</a></li>
            </ul>
        </nav>
    </header>
);

const HeroSection = () => (
    <section id="home" className="relative min-h-screen flex items-center pt-20 pb-12 px-4 md:px-12 text-white overflow-hidden">
        <BackgroundCanvas />
        <div className="max-w-7xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
                <p className="text-xl text-indigo-400 font-semibold tracking-wider uppercase opacity-0 animate-fadeInUp delay-100">
                    {resumeData.personal.title}
                </p>
                <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tighter leading-none text-white opacity-0 animate-fadeInUp delay-200">
                    {resumeData.personal.name}
                </h1>
                <div className="text-2xl font-light text-gray-300 max-w-3xl mx-auto lg:mx-0 opacity-0 animate-fadeInUp delay-400">
                    <TypingEffect text={resumeData.personal.tagline} />
                </div>
                <div className="pt-8 flex flex-wrap justify-center lg:justify-start gap-4 opacity-0 animate-fadeInUp delay-500">
                    <a href="#projects" className="inline-flex items-center px-8 py-3 text-lg font-medium rounded-lg shadow-xl bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 transform hover:scale-[1.05] ring-4 ring-indigo-500/30">
                        View Research & Projects
                    </a>
                    <a href={resumeData.personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-8 py-3 text-lg font-medium rounded-lg shadow-lg border border-gray-700 text-indigo-300 hover:text-white hover:bg-gray-800 transition-colors duration-300 transform hover:scale-[1.05]">
                        <IconGithub className="w-5 h-5 mr-3" /> EXPLORE CODE
                    </a>
                </div>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <div className="w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-indigo-700/50 ring-4 ring-indigo-500/20 transform rotate-3 hover:rotate-0 transition-all duration-500 animate-pulseGlow delay-500">
                    <img src={resumeData.personal.photoPlaceholder} alt="Professional Photo Placeholder" className="w-full h-full object-cover transition-opacity duration-500 hover:opacity-80" />
                </div>
            </div>
        </div>
    </section>
);

const AboutSection = () => (
    <AnimatedSection id="about" className="bg-[#05070c] text-white">
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                <div className="lg:col-span-1 border-l-4 border-indigo-500 pl-4">
                    <h2 className="text-4xl font-extrabold mb-2 text-white">EXECUTIVE SUMMARY</h2>
                    <p className="text-lg text-indigo-400">The core of my technical commitment.</p>
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <div className="text-xl leading-relaxed text-gray-300">
                        <TypingEffect text={resumeData.summary} speed={20} />
                    </div>
                    <p className="text-lg leading-relaxed text-gray-400 pt-4 border-t border-gray-800">
                        My philosophy is to approach every challenge with an analytical mindset, ensuring the solutions I build are not just functional, but also **scalable, maintainable, and highly performant**.
                    </p>
                </div>
            </div>
        </div>
    </AnimatedSection>
);

const AchievementsSection = () => (
    <AnimatedSection id="metrics" className="bg-[#111827] text-gray-300">
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold text-indigo-400 mb-10 border-b-2 border-indigo-500/50 pb-4">
                PROJECT METRICS & ACHIEVEMENTS
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {resumeData.metrics.map((metric, index) => (
                    <div key={index} className="bg-gray-800/50 p-6 rounded-lg shadow-xl border border-indigo-700/50 transition-transform duration-500 transform hover:scale-105 hover:bg-gray-800/80">
                        <p className="text-5xl font-extrabold text-indigo-400 mb-2">{metric.value}</p>
                        <p className="text-sm uppercase tracking-widest text-gray-300">{metric.label}</p>
                    </div>
                ))}
            </div>
        </div>
    </AnimatedSection>
);

const ProjectsSection = ({ onImageClick }) => (
    <AnimatedSection id="projects" className="bg-[#05070c] text-white relative">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-extrabold text-white mb-16 text-center">
                INNOVATION PORTFOLIO
                <p className="text-xl font-light text-gray-400 mt-2">Data-Driven Solutions, Engineered for Scale</p>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {resumeData.projects.map((project) => (
                    <ProjectCard key={project.id} project={project} onImageClick={onImageClick} />
                ))}
            </div>
        </div>
    </AnimatedSection>
);

const ContactSection = () => (
    <AnimatedSection id="contact" className="bg-[#111827] text-gray-300">
        <div className="max-w-4xl mx-auto text-center border-t border-b border-gray-800 pt-10 pb-10">
            <h2 className="text-5xl font-extrabold text-white mb-4">INITIATE CONNECTION</h2>
            <p className="text-xl text-gray-400 mb-10">
                Let's discuss how my AI/ML expertise can drive innovation in your organization.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
                <a href={`mailto:${resumeData.personal.email}`} className="flex items-center px-8 py-3 text-lg font-medium rounded-lg bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-xl ring-4 ring-indigo-500/30">
                    <IconMail className="w-5 h-5 mr-3" /> SECURE EMAIL
                </a>
                <a href={`tel:${resumeData.personal.phone}`} className="flex items-center px-8 py-3 text-lg font-medium rounded-lg border border-indigo-700 text-indigo-300 hover:text-white hover:bg-gray-800 transition-colors duration-300 transform hover:scale-105">
                    <IconPhone className="w-5 h-5 mr-3" /> DIRECT LINE
                </a>
                <a href={resumeData.personal.github} target="_blank" rel="noopener noreferrer" className="flex items-center px-8 py-3 text-lg font-medium rounded-lg border border-indigo-700 text-indigo-300 hover:text-white hover:bg-gray-800 transition-colors duration-300 transform hover:scale-105">
                    <IconGithub className="w-5 h-5 mr-3" /> EXPLORE CODE
                </a>
            </div>
        </div>
    </AnimatedSection>
);

const Footer = () => (
    <footer className="bg-[#05070c] py-6 text-center text-gray-600 border-t border-gray-800">
        <div className="container mx-auto px-4">
            <p className="text-sm">
                ADIREDDY MADHU VARSHINI &copy; {new Date().getFullYear()} | Engineered for Excellence.
            </p>
        </div>
    </footer>
);

// --- Main App Component ---
function App() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = (image) => {
        setSelectedImage(image);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedImage(null);
    };

    return (
        <div className="font-sans antialiased bg-[#05070c] text-white">
            <style>
                {`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.6s ease-out forwards;
                    opacity: 0;
                }
                @keyframes cursor {
                    50% { opacity: 0; }
                }
                .animate-cursor {
                    animation: cursor 1s infinite step-end;
                }
                @keyframes pulseGlow {
                    0%, 100% { box-shadow: 0 0 10px rgba(99, 102, 241, 0.4); }
                    50% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.8), 0 0 40px rgba(99, 102, 241, 0.4); }
                }
                .animate-pulseGlow {
                    animation: pulseGlow 4s infinite ease-in-out;
                }
                @keyframes dataFlow {
                    0% { background-position: 0 0; }
                    100% { background-position: -60px -60px; }
                }
                .animate-dataFlow {
                    animation: dataFlow 120s linear infinite;
                }
                @keyframes dataFlowFast {
                    0% { background-position: 0 0; }
                    100% { background-position: 120px 120px; }
                }
                .animate-dataFlowFast {
                    animation: dataFlowFast 80s linear infinite;
                }
                @keyframes borderGlow {
                    0% { opacity: 0; transform: scale(0.98); }
                    50% { opacity: 1; transform: scale(1.02); }
                    100% { opacity: 0; transform: scale(0.98); }
                }
                .animate-borderGlow {
                    animation: borderGlow 2s linear infinite;
                }
                `}
            </style>
            
            <Header />
            <main>
                <HeroSection />
                <AchievementsSection />
                <AboutSection />
                <SkillsSection />
                <ProjectsSection onImageClick={openModal} />
                <EducationSection />
                <CertificationsBlock />
                <ContactSection />
            </main>
            <Footer />
            {isModalOpen && <ImageModal image={selectedImage} onClose={closeModal} />}
        </div>
    );
}

export default App;