"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink,
  GraduationCap,
  Award,
  Zap,
  Briefcase,
  FileText,
  Cpu,
  BrainCircuit,
  Home as HomeIcon,
  Star,
  Globe,
  Database,
  ChevronRight,
  Target,
  Layers,
  Sparkles,
  TrendingUp,
  Cpu as CpuIcon
} from "lucide-react";

// Page Transitions
const pageVariants = {
  initial: { opacity: 0, scale: 0.98, filter: "blur(10px)" },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, scale: 1.02, filter: "blur(10px)" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.5,
      staggerChildren: 0.02,
    },
  },
};

const letter = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Portfolio() {
  const [currentPage, setCurrentPage] = useState("home");

  const navigation = [
    { id: "home", label: "Home", icon: <HomeIcon size={16} /> },
    { id: "skills", label: "Skills", icon: <BrainCircuit size={16} /> },
    { id: "projects", label: "Projects", icon: <Cpu size={16} /> },
    { id: "internships", label: "Internships", icon: <Briefcase size={16} /> },
  ];

  return (
    <div className="custom-scrollbar overflow-y-auto h-screen selection:bg-blue-500/30">
      <div className="mesh-bg" />
      
      {/* Precision Fixed Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 text-white">
        <nav className="flex items-center gap-1 p-1.5 bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all duration-500 font-black uppercase text-[10px] tracking-widest ${
                currentPage === item.id 
                ? "bg-blue-600 text-white shadow-[0_0_25px_rgba(37,99,235,0.5)] scale-105" 
                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
              }`}
            >
              {item.icon}
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 min-h-screen text-white">
        <AnimatePresence mode="wait">
          {currentPage === "home" && (
            <motion.div key="home" {...pageVariants} className="space-y-24">
              {/* PAGE 1: HOME */}
              <section className="flex flex-col lg:flex-row items-center justify-between gap-16">
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 max-w-3xl order-2 lg:order-1">
                  <div className="space-y-4">
                     <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-gradient leading-none uppercase italic drop-shadow-2xl whitespace-nowrap">
                       Dhiraj Jadhav
                     </h1>
                     <div className="flex items-center justify-center lg:justify-start gap-3 text-blue-400 font-black tracking-[0.5em] text-xs md:text-sm uppercase bg-blue-500/5 px-6 py-3 rounded-full w-fit">
                        <Zap size={18} className="fill-blue-400 animate-pulse" /> AI & Data Science Engineer
                     </div>
                  </div>
                  
                  <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                    <SocialLink icon={<Linkedin size={24} />} href="https://www.linkedin.com/in/dhiraj-jadhav-920b04215" color="text-blue-400" />
                    <SocialLink icon={<Github size={24} />} href="https://github.com/Dhiraj-jadhav04" color="text-slate-100" />
                    <SocialLink icon={<Mail size={24} />} href="mailto:dhirajjadhav873@gmail.com" label="dhirajjadhav873@gmail.com" color="text-red-400" />
                  </div>
                </div>

                <motion.div 
                  initial={{ rotate: 5, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  className="w-64 h-64 md:w-96 md:h-96 rounded-full border-4 border-white/5 shadow-2xl overflow-hidden relative group order-1 lg:order-2 shadow-[0_0_50px_rgba(37,99,235,0.2)]"
                >
                  <img src="/profile.jpg" alt="Dhiraj Jadhav" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              </section>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                 <div className="space-y-8">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-500 flex items-center gap-4">
                      <div className="h-px w-12 bg-slate-800" /> Professional Summary
                    </h2>
                    <motion.p 
                      variants={sentence}
                      initial="hidden"
                      animate="visible"
                      className="text-3xl md:text-5xl text-slate-100 leading-[1.3] font-bold italic border-l-8 border-blue-600 pl-10 py-4 drop-shadow-xl"
                    >
                      {"\"Aspiring AI and Data enthusiast with fundamental knowledge of machine learning models, data visualization, and end-to-end ML pipelines.\"".split("").map((char, index) => (
                        <motion.span key={char + "-" + index} variants={letter}>
                          {char}
                        </motion.span>
                      ))}
                    </motion.p>
                 </div>
                 
                 <div className="space-y-8">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-500 flex items-center gap-4">
                      <div className="h-px w-12 bg-slate-800" /> Academic Foundation
                    </h2>
                    <div className="glow-card p-12 rounded-[3rem] space-y-6 relative overflow-hidden group">
                       <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                          <GraduationCap size={120} />
                       </div>
                       <div className="space-y-2">
                          <p className="text-blue-400 font-black uppercase tracking-widest text-[10px]">Bachelor of Engineering</p>
                          <h3 className="text-3xl md:text-4xl font-black text-slate-50 uppercase tracking-tighter italic leading-none text-white">Artificial Intelligence & <br/> Data Science</h3>
                       </div>
                       <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Datta Meghe College of Engineering</p>
                       <div className="pt-6 flex items-center justify-between border-t border-white/5">
                          <div className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black text-2xl shadow-lg shadow-blue-500/20">CGPA: 7.0</div>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {currentPage === "skills" && (
            <motion.div key="skills" {...pageVariants} className="space-y-24">
              {/* PAGE 2: SKILLS & ACHIEVEMENTS */}
              <header className="space-y-6">
                <h2 className="text-6xl md:text-9xl font-black text-gradient uppercase italic tracking-tighter leading-none text-white">Technical <br/> Arsenal</h2>
                <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-xs">Architecting intelligent systems with cutting-edge tech</p>
              </header>

              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                <SkillCategory title="Programming & DSA" items={[
                  { name: "Python", logo: "https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/python/python.png" },
                  { name: "MYSQL", logo: "https://www.mysql.com/common/logos/logo-mysql-170x115.png" }
                ]} />

                <SkillCategory title="Libraries & Frameworks" items={[
                  { name: "NumPy", logo: "https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/numpy/numpy.png" },
                  { name: "Pandas", logo: "https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/pandas/pandas.png" },
                  { name: "Matplotlib", icon: <TrendingUp size={18} className="text-blue-500"/> },
                  { name: "Seaborn", icon: <Layers size={18} className="text-blue-500"/> },
                  { name: "Scikit-Learn", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
                  { name: "Streamlit", logo: "https://streamlit.io/images/logo_icon.svg" }
                ]} />

                <SkillCategory title="ML Algorithms" items={[
                  { name: "Linear Reg", icon: <TrendingUp size={18} className="text-blue-500"/> },
                  { name: "Logistic Reg", icon: <Target size={18} className="text-blue-500"/> },
                  { name: "KNN", icon: <Target size={18} className="text-blue-500"/> },
                  { name: "Naïve Bayes", icon: <BrainCircuit size={18} className="text-blue-500"/> },
                  { name: "Decision Tree", icon: <Layers size={18} className="text-blue-500"/> },
                  { name: "SVM", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" }
                ]} />

                <SkillCategory title="Deep Learning" items={[
                  { name: "ANN", icon: <CpuIcon size={18} className="text-blue-500"/> },
                  { name: "CNN", icon: <Sparkles size={18} className="text-blue-500"/> },
                  { name: "TensorFlow", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Tensorflow_logo.svg" },
                  { name: "Keras", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Keras_logo.svg" }
                ]} />

                <SkillCategory title="NLP Masterset" items={[
                  { name: "Hugging Face", logo: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg" },
                  { name: "Tokenization", icon: <FileText /> },
                  { name: "Lemmatization", icon: <Target /> },
                  { name: "Vectorization", icon: <Layers /> },
                  { name: "Word Embeddings", icon: <Globe /> }
                ]} />

                <SkillCategory title="Specialized Tools" items={[
                  { name: "TMDB API", logo: "https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537afac16f717165463471412117188102b3cf59ef726056580f74952e47141.svg" },
                  { name: "FAISS", icon: <Database /> },
                  { name: "BeautifulSoup", logo: "https://www.crummy.com/software/BeautifulSoup/bs4/doc/_static/bs4_logo_200.png" }
                ]} />
              </section>

              <section className="pt-16 border-t border-white/5 space-y-12">
                <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-slate-500">Achievements & Recognition</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="glow-card p-10 rounded-[2.5rem] flex items-center gap-8 group">
                      <div className="w-24 h-24 rounded-3xl bg-blue-600/10 flex items-center justify-center text-blue-500 shrink-0 border border-blue-500/20 group-hover:scale-110 transition-transform">
                         <Star size={40} className="fill-blue-500" />
                      </div>
                      <div className="space-y-2">
                         <h3 className="text-2xl font-black text-slate-50 uppercase tracking-tighter italic text-white">NEC IIT Bombay Finalist</h3>
                         <p className="text-blue-400 font-bold uppercase tracking-widest text-[10px]">National Entrepreneurship Cell | Top 50 Rank</p>
                         <a href="https://drive.google.com/file/d/12YyTT4eH94hAbVMPo_JGwGZ6JEQWudrX/view?usp=sharing" target="_blank" className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest pt-2">
                            <ExternalLink size={14} /> View Certificate
                         </a>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4 text-white">
                      <CertBadge name="Azure AI-900" logo="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/azure/azure.png" />
                      <CertBadge name="Power BI" icon={<TrendingUp size={18} className="text-blue-500"/>} />
                      <CertBadge name="Python Elite" logo="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/python/python.png" />
                      <CertBadge name="MySQL Expert" logo="https://www.mysql.com/common/logos/logo-mysql-170x115.png" />
                   </div>
                </div>
              </section>
            </motion.div>
          )}

          {currentPage === "projects" && (
            <motion.div key="projects" {...pageVariants} className="space-y-24">
               {/* PAGE 3: PROJECTS */}
               <header className="space-y-6 flex flex-col md:flex-row justify-between items-end gap-8">
                <div className="space-y-6">
                  <h2 className="text-6xl md:text-9xl font-black text-gradient uppercase italic tracking-tighter leading-none">Innovative <br/> Works</h2>
                  <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-xs">Transforming data into intelligent actionable solutions</p>
                </div>
                <a 
                  href="https://drive.google.com/file/d/12ZIykNMKUoB9Dh0yEm1A_IabggCxeBbb/view?usp=sharing" 
                  target="_blank"
                  className="px-10 py-5 rounded-2xl bg-blue-600 text-white font-black uppercase text-xs tracking-[0.3em] shadow-2xl shadow-blue-500/30 flex items-center gap-3 hover:bg-blue-700 transition-all scale-105"
                >
                   <FileText size={18} /> Resume
                </a>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pb-16">
                 <ProjectCard 
                    title="CreditWise" 
                    subtitle="Loan Approval System"
                    description="An end-to-end supervised machine learning pipeline developed to automate loan eligibility prediction. Involved extensive EDA and evaluation of algorithms."
                    link="https://credit-wise---loan-approval-system-cbknewr7sgnz9qohbp7jsk.streamlit.app/" 
                    tags={["ML", "Python", "Streamlit"]}
                 />
                 <ProjectCard 
                    title="InsightFlow" 
                    subtitle="AI Data Explorer"
                    description="Automated EDA and preprocessing tool architectured to streamline data preparation with IQR outlier capping and StandardScaler normalization."
                    link="https://datascrubpro.streamlit.app/" 
                    tags={["Data Science", "EDA", "Automation"]}
                 />
                 <ProjectCard 
                    title="CineMatch" 
                    subtitle="AI Movie Advisor"
                    description="AI-powered content-based recommendation system built using NLP and Cosine Similarity, integrating TMDB API for real-time poster fetching."
                    link="https://github.com/Dhiraj-jadhav04/CineMatch-AI-Movie-Advisor" 
                    tags={["NLP", "Recommendation", "API"]}
                    className="lg:col-span-2"
                 />
              </div>
            </motion.div>
          )}

          {currentPage === "internships" && (
            <motion.div key="internships" {...pageVariants} className="space-y-24">
               {/* PAGE 4: INTERNSHIPS */}
               <header className="space-y-6">
                <h2 className="text-6xl md:text-9xl font-black text-gradient uppercase italic tracking-tighter leading-none">Professional <br/> Journey</h2>
                <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-xs">Industry experience at global organizations</p>
              </header>

              <div className="space-y-12">
                 <InternCard 
                    company="Deloitte" 
                    role="Virtual Data Analysis Intern" 
                    description="Spearheaded data cleaning and strategic visualization tasks to uncover business-critical insights in complex datasets." 
                    link="https://drive.google.com/file/d/1krr6ktpJYfWeIIDQc6czNQhV3MKbkR5I/view?usp=sharing"
                 />
                 <InternCard 
                    company="Prodigy InfoTech" 
                    role="Machine Learning Intern" 
                    description="Developed and deployed predictive models using advanced ML frameworks to solve real-world industry problems." 
                    link="https://drive.google.com/file/d/1xldIhMniPBwdYkMOpdUI9mF-vvupNhEo/view?usp=sharing"
                 />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function SocialLink({ icon, href, label, color }) {
  return (
    <motion.a
      whileHover={{ y: -5, scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href={href}
      target="_blank"
      className={`p-5 rounded-3xl bg-slate-900/60 border border-slate-700/50 transition-all ${color} flex items-center gap-4 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-black/50 overflow-hidden`}
    >
      <div className="shrink-0">{icon}</div>
      {label && <span className="max-w-[150px] truncate text-white">{label}</span>}
    </motion.a>
  );
}

function SkillCategory({ title, items }) {
  return (
    <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }} className="glow-card p-10 rounded-[3rem] space-y-8 flex flex-col border border-white/5">
       <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 border-l-4 border-blue-600 pl-6 shrink-0">{title}</h3>
       <div className="grid grid-cols-2 gap-4 grow">
          {items.map(item => (
            <div key={item.name} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-blue-500/30 transition-all group overflow-hidden">
               {item.logo ? (
                 <img src={item.logo} alt={item.name} className="w-6 h-6 object-contain grayscale group-hover:grayscale-0 transition-all shrink-0" />
               ) : (
                 <span className="text-slate-500 group-hover:text-blue-500 transition-colors shrink-0">{item.icon}</span>
               )}
               <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest group-hover:text-slate-100 transition-colors leading-tight truncate">{item.name}</span>
            </div>
          ))}
       </div>
    </motion.div>
  );
}

function CertBadge({ name, logo, icon }) {
  return (
    <div className="flex items-center gap-3 p-5 rounded-3xl bg-slate-900/60 border border-white/5 hover:border-blue-500/20 transition-all group overflow-hidden">
       {logo ? <img src={logo} alt={name} className="w-6 h-6 object-contain shrink-0" /> : <div className="shrink-0">{icon || <Award className="text-blue-500" size={18} />}</div>}
       <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest truncate">{name}</span>
    </div>
  );
}

function ProjectCard({ title, subtitle, description, link, tags, className = "" }) {
  return (
    <motion.a 
      href={link} 
      target="_blank"
      whileHover={{ scale: 1.02, y: -5 }} 
      className={`glow-card p-12 rounded-[3.5rem] flex flex-col justify-between group h-full relative overflow-hidden ${className}`}
    >
       <div className="absolute top-0 right-0 p-12 text-slate-800 opacity-20 group-hover:text-blue-500 group-hover:opacity-40 transition-all scale-150 rotate-12">
          <ChevronRight size={100} strokeWidth={4} />
       </div>
       <div className="space-y-8 relative z-10">
          <div className="space-y-2">
             <h3 className="text-5xl font-black text-slate-100 uppercase italic tracking-tighter group-hover:text-gradient transition-all leading-none">{title}</h3>
             <p className="text-blue-500/70 font-black uppercase tracking-[0.4em] text-[10px]">{subtitle}</p>
          </div>
          <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-lg">{description}</p>
       </div>
       <div className="flex flex-wrap gap-3 pt-10 relative z-10">
          {tags.map(t => (
            <span key={t} className="px-6 py-2.5 rounded-full bg-slate-950/60 text-slate-500 font-black uppercase text-[10px] tracking-widest border border-white/5 group-hover:border-blue-500/30 transition-all">{t}</span>
          ))}
       </div>
    </motion.a>
  );
}

function InternCard({ company, role, description, link }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.01 }}
      className="glow-card p-12 rounded-[3.5rem] flex flex-col lg:flex-row justify-between items-center gap-12 group relative overflow-hidden"
    >
      <div className="space-y-6 text-center lg:text-left relative z-10">
        <h3 className="text-6xl font-black text-slate-50 uppercase italic tracking-tighter leading-none text-white">{company}</h3>
        <p className="text-blue-500 font-black tracking-[0.6em] text-xs uppercase">{role}</p>
        <p className="text-slate-400 text-xl font-medium max-w-3xl leading-relaxed">{description}</p>
      </div>
      <a 
        href={link} 
        target="_blank" 
        className="px-12 py-5 rounded-2xl bg-blue-600 text-white font-black uppercase text-xs tracking-widest shadow-2xl shadow-blue-500/20 hover:bg-blue-700 transition-all relative z-10 scale-110"
      >
        View Certificate
      </a>
    </motion.div>
  );
}
