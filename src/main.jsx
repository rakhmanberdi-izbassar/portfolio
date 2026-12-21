import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownToLine, ArrowUpRight, BriefcaseBusiness, Code2, Download,
  Github, Linkedin, Mail, MapPin, Menu, Moon, Pencil, Phone, Plus,
  Save, Settings2, Sun, Trash2, X
} from "lucide-react";
import "./styles.css";

const initialData = {
  name: "Рахманберди Избасар",
  role: "IT Engineer · Junior Go Backend Developer",
  location: "Алматы, Казахстан",
  email: "rakhmanberdi2003@gmail.com",
  phone: "8 777 157 0165",
  github: "https://github.com/rakhmanberdi-izbassar",
  linkedin: "https://www.linkedin.com/in/rakhmanberdi-izbassar-6a5295257",
  intro: "Инженер-программист с опытом работы в IT-сфере и специалист, развивающийся в направлении Backend Development. Владею языком программирования Go, разрабатываю REST API, работаю с PostgreSQL, контейнеризирую приложения с помощью Docker и управляю проектами через Git.",
  about: "Окончил Университет Нархоз (Narxoz University) по направлению «Информационные технологии (IT)» в 2025 году. Имею опыт технического обслуживания компьютерной техники, поддержки сетевой инфраструктуры, установки и настройки ПО. Продолжаю профессиональное развитие в Backend Development (окончил курсы по Go и React).",
  skills: [
    "Go (Golang)", "REST API", "PostgreSQL", "SQL", "JavaScript",
    "React.js", "HTML5", "CSS3", "Tailwind CSS", "Docker",
    "Docker Compose", "Git", "GitHub", "Linux / Ubuntu", "Firebase",
    "TCP/IP", "DHCP / DNS", "LAN / WAN", "MikroTik",
    "Network Troubleshooting", "Windows Administration", "Hikvision"
  ],
  experience: [
    {
      company: "Городская поликлиника №10",
      position: "Инженер-программист",
      period: "Апрель 2026 – настоящее время",
      details: "Обеспечение бесперебойной работы IT-инфраструктуры поликлиники; техническое обслуживание компьютеров, принтеров и периферийных устройств; установка и настройка ОС, драйверов и ПО; диагностика и устранение неполадок в локальной сети и интернете; техническая поддержка медицинского персонала и системы электронной очереди. Результаты: техническая готовность рабочих мест, оперативное устранение IT-неполадок, стабильность ежедневных процессов."
    },
    {
      company: "Школа-гимназия №73, Бостандыкский район",
      position: "Инженер-программист / IT Engineer",
      period: "Сентябрь 2026 – настоящее время",
      details: "Администрирование локальной сети и сетевой инфраструктуры школы; настройка маршрутизаторов MikroTik и PoE-коммутаторов; контроль работы видеокамер и устройств NVR; настройка и сопровождение турникета с системой распознавания лиц. Результаты: поддержка сети и видеонаблюдения, участие в настройке СКУД, сопровождение компьютерных классов."
    },
    {
      company: "Bilim App",
      position: "Frontend Developer",
      period: "2023 – 2026",
      details: "Участие в разработке frontend-части; разработка и улучшение интерфейса веб-приложения; реализация функциональности пользовательского интерфейса; развитие программного продукта в команде."
    }
  ],
  projects: [
    {
      name: "MedDesk — система HelpDesk",
      stack: "Go · React · PostgreSQL · Docker",
      description: "Разработка системы управления IT-заявками для медицинских учреждений. Создание backend-логики и REST API на Go, работа с PostgreSQL, интерфейс на React, контейнеризация через Docker и Docker Compose.",
      link: ""
    },
    {
      name: "Finance Tracker",
      stack: "React Native · Expo · Firebase",
      description: "Разработка мобильного приложения для управления личными финансами: учет доходов и расходов, финансовая статистика, управление категориями и работа с Firebase Firestore.",
      link: ""
    },
    {
      name: "Instagram Story Bot",
      stack: "Go · Telegram Bot API",
      description: "Разработка Telegram-бота и интеграция с внешним API; обработка запросов и организация бизнес-логики на языке Go.",
      link: ""
    }
  ],
  education: "Университет Нархоз (Narxoz University)",
  degree: "Информационные технологии (IT)",
  graduation: "2025",
  languages: "Казахский — C1 · Английский — Elementary (стремление к A2)"
};

function App() {
  const [data, setData] = useState(() => {
    try { return { ...initialData, ...JSON.parse(localStorage.getItem("cv-data") || "{}") }; }
    catch { return initialData; }
  });
  const [theme, setTheme] = useState(() => localStorage.getItem("cv-theme") || "dark");
  const [admin, setAdmin] = useState(false);
  const [logged, setLogged] = useState(false);
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => { localStorage.setItem("cv-data", JSON.stringify(data)); }, [data]);
  useEffect(() => { localStorage.setItem("cv-theme", theme); }, [theme]);
  const update = (key, value) => setData(prev => ({ ...prev, [key]: value }));
  const notify = (msg) => { setNotice(msg); setTimeout(() => setNotice(""), 2600); };
  const downloadCV = () => window.print();

  const login = (e) => {
    e.preventDefault();
    // Change this demo password before publishing the site.
    if (password === "1573") { setLogged(true); setPassword(""); }
  };
  const logout = () => { setLogged(false); setAdmin(false); };

  return (
    <div className={`app ${theme}`}>
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">R.</span><span>PORTFOLIO<span className="brand-dot">.</span></span></a>
        <nav className={mobileMenu ? "nav open" : "nav"}>
          <a href="#about" onClick={() => setMobileMenu(false)}>About</a>
          <a href="#experience" onClick={() => setMobileMenu(false)}>Experience</a>
          <a href="#skills" onClick={() => setMobileMenu(false)}>Skills</a>
          <a href="#projects" onClick={() => setMobileMenu(false)}>Projects</a>
          <a href="#contact" onClick={() => setMobileMenu(false)}>Contact</a>
        </nav>
        <div className="top-actions">
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button className="btn btn-primary download-btn" onClick={downloadCV}><Download size={16}/> Download CV</button>
          <button className="icon-btn mobile-toggle" aria-label="Menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> OPEN TO OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>{data.name.split(" ")[0]}<br/><span>{data.name.split(" ").slice(1).join(" ")}</span></h1>
            <h2>{data.role}</h2>
            <p className="hero-intro">{data.intro}</p>
            <div className="hero-buttons">
              <a className="btn btn-primary" href="#projects">View projects <ArrowUpRight size={17}/></a>
              <button className="btn btn-outline" onClick={downloadCV}><ArrowDownToLine size={17}/> Download CV</button>
            </div>
            <div className="hero-meta"><span><MapPin size={15}/>{data.location}</span><span><Mail size={15}/>{data.email}</span></div>
          </div>
          <div className="hero-visual">
            <div className="orb orb-one"/><div className="orb orb-two"/>
            <div className="profile-card">
              <div className="profile-top"><span>PROFILE / 2026</span><span className="profile-live">● AVAILABLE</span></div>
              <div className="avatar">{(data.name.split(" ")[0][0] || "R")}{(data.name.split(" ")[1]?.[0] || "I")}</div>
              <div className="profile-name">{data.name}</div><div className="profile-role">{data.role}</div>
              <div className="profile-divider"/>
              <div className="profile-stat"><span>FOCUS</span><b>Backend · Infrastructure</b></div>
              <div className="profile-stat"><span>EDUCATION</span><b>{data.education}</b></div>
              <div className="profile-stat"><span>BASED IN</span><b>{data.location}</b></div>
              <div className="profile-code"><Code2 size={15}/> building reliable solutions<span>_</span></div>
            </div>
            <div className="float-chip chip-go"><span>GO</span> Backend</div>
            <div className="float-chip chip-db"><span>DB</span> PostgreSQL</div>
          </div>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHead number="01" title="About me" subtitle="A little introduction"/>
          <div className="about-grid"><p className="about-lead">Технологияны түсініп қана қоймай, оны нақты мәселелерді шешуге қолданамын.</p><div className="about-text"><p>{data.about}</p><div className="quick-facts"><div><b>2025</b><span>Graduated</span></div><div><b>Go</b><span>Backend focus</span></div><div><b>Almaty</b><span>Location</span></div></div></div></div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHead number="02" title="Experience" subtitle="Where I've worked"/>
          <div className="timeline">{data.experience.map((item, i) => <article className="timeline-item" key={i}><div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><h3>{item.position}</h3><h4>{item.company}</h4></div><span className="period">{item.period}</span></div><p>{item.details}</p></div></article>)}</div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHead number="03" title="Skills & tools" subtitle="My technical toolkit"/>
          <div className="skills-grid">{data.skills.map((skill, i) => <div className="skill" key={i}><span className="skill-index">{String(i+1).padStart(2,"0")}</span><span>{skill}</span><ArrowUpRight size={15}/></div>)}</div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionHead number="04" title="Selected projects" subtitle="Things I've built"/>
          <div className="projects-grid">{data.projects.map((project, i) => <article className="project-card" key={i}><div className="project-top"><span>0{i+1} / PROJECT</span><Code2 size={20}/></div><h3>{project.name}</h3><div className="project-stack">{project.stack}</div><p>{project.description}</p>{project.link && <a href={project.link} target="_blank" rel="noreferrer" className="project-link">Explore project <ArrowUpRight size={16}/></a>}</article>)}</div>
        </section>

        <section className="section-wrap section-block education-block">
          <SectionHead number="05" title="Education" subtitle="Academic background"/>
          <div className="education-card"><div className="edu-icon">N</div><div><h3>{data.education}</h3><p>{data.degree}</p></div><span>{data.graduation}</span></div>
          <p className="languages">{data.languages}</p>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div><div className="eyebrow">LET'S CONNECT</div><h2>Have a project<br/>in mind?</h2><p>Жаңа мүмкіндіктер мен кәсіби байланыстарға ашықпын.</p></div>
          <div className="contact-links"><a href={`mailto:${data.email}`}><Mail size={18}/>{data.email}<ArrowUpRight size={16}/></a><a href={`tel:${data.phone.replace(/[^\d+]/g,"")}`}><Phone size={18}/>{data.phone}<ArrowUpRight size={16}/></a>{data.github && <a href={data.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub<ArrowUpRight size={16}/></a>}{data.linkedin && <a href={data.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/>LinkedIn<ArrowUpRight size={16}/></a>}</div>
        </section>
      </main>

      <footer className="footer section-wrap"><span>© {new Date().getFullYear()} {data.name}. All rights reserved.</span><button className="admin-link" onClick={() => {setAdmin(true); setLogged(false);}}> <Settings2 size={15}/> Admin panel</button><button className="back-top" onClick={() => window.scrollTo({top:0,behavior:"smooth"})}>Back to top ↑</button></footer>

      {admin && <div className="modal-backdrop" onMouseDown={(e) => {if(e.target === e.currentTarget) setAdmin(false);}}><div className="admin-modal">
        <div className="admin-header"><div><span className="eyebrow">SITE MANAGEMENT</span><h2>Admin panel</h2></div><button className="icon-btn" onClick={() => setAdmin(false)}><X/></button></div>
        {!logged ? <form className="login-form" onSubmit={login}><p>Сайт мазмұнын өзгерту үшін кіріңіз.</p><label>Admin password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Құпиясөз" autoFocus/></label><button className="btn btn-primary" type="submit">Кіру <ArrowUpRight size={16}/></button></form> :
        <div className="admin-body">
          <div className="admin-toolbar"><span>Өзгерістер автоматты түрде осы браузерде сақталады.</span><button className="btn btn-outline small" onClick={logout}>Шығу</button></div>
          <Editor title="Негізгі ақпарат">
            <Field label="Аты-жөні" value={data.name} onChange={v=>update("name",v)}/><Field label="Мамандық" value={data.role} onChange={v=>update("role",v)}/><Field label="Орналасқан жері" value={data.location} onChange={v=>update("location",v)}/><Field label="Email" value={data.email} onChange={v=>update("email",v)}/><Field label="Телефон" value={data.phone} onChange={v=>update("phone",v)}/><Field label="GitHub URL" value={data.github} onChange={v=>update("github",v)}/><Field label="LinkedIn URL" value={data.linkedin} onChange={v=>update("linkedin",v)}/><Field label="Қысқаша таныстыру" value={data.intro} onChange={v=>update("intro",v)} area/><Field label="Өзім туралы" value={data.about} onChange={v=>update("about",v)} area/>
          </Editor>
          <Editor title="Дағдылар"><Field label="Дағдылар (үтір арқылы бөліңіз)" value={data.skills.join(", ")} onChange={v=>update("skills",v.split(",").map(x=>x.trim()).filter(Boolean))} area/></Editor>
          <Editor title="Жұмыс тәжірибесі">{data.experience.map((x,i)=><div className="edit-item" key={i}><div className="edit-item-head"><b>Жұмыс орны {i+1}</b><button className="delete-btn" onClick={()=>update("experience",data.experience.filter((_,j)=>j!==i))}><Trash2 size={15}/></button></div><Field label="Компания" value={x.company} onChange={v=>update("experience",data.experience.map((a,j)=>j===i?{...a,company:v}:a))}/><Field label="Лауазым" value={x.position} onChange={v=>update("experience",data.experience.map((a,j)=>j===i?{...a,position:v}:a))}/><Field label="Кезеңі" value={x.period} onChange={v=>update("experience",data.experience.map((a,j)=>j===i?{...a,period:v}:a))}/><Field label="Міндеттері мен нәтижелері" value={x.details} area onChange={v=>update("experience",data.experience.map((a,j)=>j===i?{...a,details:v}:a))}/></div>)}<button className="add-btn" onClick={()=>update("experience",[...data.experience,{company:"Жаңа компания",position:"Лауазым",period:"",details:""}])}><Plus size={16}/> Жұмыс орнын қосу</button></Editor>
          <Editor title="Жобалар">{data.projects.map((x,i)=><div className="edit-item" key={i}><div className="edit-item-head"><b>Жоба {i+1}</b><button className="delete-btn" onClick={()=>update("projects",data.projects.filter((_,j)=>j!==i))}><Trash2 size={15}/></button></div><Field label="Жоба атауы" value={x.name} onChange={v=>update("projects",data.projects.map((a,j)=>j===i?{...a,name:v}:a))}/><Field label="Технологиялар" value={x.stack} onChange={v=>update("projects",data.projects.map((a,j)=>j===i?{...a,stack:v}:a))}/><Field label="Сипаттамасы" value={x.description} area onChange={v=>update("projects",data.projects.map((a,j)=>j===i?{...a,description:v}:a))}/><Field label="Сілтеме" value={x.link} onChange={v=>update("projects",data.projects.map((a,j)=>j===i?{...a,link:v}:a))}/></div>)}<button className="add-btn" onClick={()=>update("projects",[...data.projects,{name:"Жаңа жоба",stack:"",description:"",link:""}])}><Plus size={16}/> Жоба қосу</button></Editor>
          <Editor title="Білім және тілдер"><Field label="Оқу орны" value={data.education} onChange={v=>update("education",v)}/><Field label="Мамандығы" value={data.degree} onChange={v=>update("degree",v)}/><Field label="Бітірген жылы" value={data.graduation} onChange={v=>update("graduation",v)}/><Field label="Тілдер" value={data.languages} onChange={v=>update("languages",v)}/></Editor>
          <div className="admin-footer"><button className="btn btn-outline" onClick={()=>{if(confirm("Барлық өзгерісті бастапқы нұсқаға қайтару керек пе?")){setData(initialData);notify("Бастапқы деректер қалпына келтірілді.");}}}>Reset</button><button className="btn btn-primary" onClick={()=>{localStorage.setItem("cv-data",JSON.stringify(data));notify("Өзгерістер сақталды.");}}><Save size={16}/> Сақтау</button></div>
        </div>}
      </div></div>}
      {notice && <div className="toast">{notice}</div>}
    </div>
  );
}

function SectionHead({number,title,subtitle}) { return <div className="section-head"><span>{number}</span><div><h2>{title}</h2><p>{subtitle}</p></div></div>; }
function Field({label,value,onChange,area=false}) { return <label className="field">{label}{area?<textarea value={value} onChange={e=>onChange(e.target.value)} rows="3"/>:<input value={value} onChange={e=>onChange(e.target.value)}/>}</label>; }
function Editor({title,children}) { return <section className="editor-section"><h3>{title}</h3>{children}</section>; }

createRoot(document.getElementById("root")).render(<App/>);