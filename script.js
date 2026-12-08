// =====================================
// HEADER ELEVATION ON SCROLL
// =====================================
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });


// =====================================
// MOBILE NAVIGATION
// =====================================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navigationLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

document.addEventListener("click", event => {
    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);
    if (!clickedInsideMenu && !clickedToggle) {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});


// =====================================
// WARM PAPER (DEFAULT) & ESPRESSO THEME
// =====================================
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-theme", isDark);
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeToggle.setAttribute("aria-label",
        isDark ? "Switch to warm light mode" : "Switch to espresso dark mode");
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("dark-theme");
    const newTheme = isCurrentlyDark ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
});


// =====================================
// BILINGUAL CONTENT
// =====================================
const translations = {
    en: {
        "nav": ["Home", "About", "Skills", "Projects", "Certificates", "Contact"],
        "hero-tag": "HELLO, I'M",
        "hero-role": "Aspiring Front-End Developer",
        "hero-description": "I create modern, responsive and interactive websites using HTML, CSS and JavaScript.",
        "hero-projects": "Explore My Work",
        "hero-contact": "Contact Me",
        "open-opportunities": "Open to opportunities",
        "about-tag": "GET TO KNOW ME",
        "about-title": 'About <span>Me</span>',
        "about-subtitle": "A little about my journey and goals.",
        "about-heading": "Building my journey in web development.",
        "about-p1": "I am a Software Development student and aspiring Front-End Developer with knowledge of HTML5, CSS3 and JavaScript.",
        "about-p2": "I enjoy creating modern, responsive and functional websites. Through personal projects, I am continuously developing my skills and gaining practical experience in web development.",
        "about-p3": "I use Git and GitHub to organize my projects, manage changes and showcase my work.",
        "about-p4": "My goal is to create high-quality websites, learn new technologies and grow as a developer.",
        "about-link": "Let's work together <span>→</span>",
        "stats": ["Personal Projects", "Core Technologies", "Learning Mindset"],
        "skills-tag": "WHAT I WORK WITH",
        "skills-title": 'My <span>Skills</span>',
        "skills-subtitle": "Technologies and tools I use in my projects.",
        "skill-desc": ["Semantic structure and accessible web pages.", "Responsive layouts, animations and styling.", "Interactive elements and dynamic functionality.", "Version control and project management.", "Code hosting and project collaboration.", "Building complete and responsive websites."],
        "projects-tag": "MY WORK",
        "projects-title": 'Featured <span>Projects</span>',
        "projects-subtitle": "Some of the projects I have developed.",
        "project-types": ["WEB APPLICATION", "INFORMATIONAL WEBSITE", "WEB APPLICATION", "ENTERTAINMENT WEBSITE", "PHOTO GALLERY"],
        "project-desc": [
            "A task management application designed to help users organize their daily activities and improve productivity.",
            "A website dedicated to Artificial Intelligence, featuring informative content and an engaging experience.",
            "A web application designed to organize and manage receipt information through a practical interface.",
            "A movie and TV show catalog featuring a modern interface and interactive navigation.",
            "A responsive photo gallery featuring categorized images and interactive navigation."
        ],
        "live-demo": "Live Demo",
        "source-code": "Source Code",
        "cert-tag": "MY EDUCATION",
        "cert-title": 'Courses & <span>Certificates</span>',
        "cert-subtitle": "Courses and learning experiences that contribute to my development.",
        "completed": "Completed",
        "in-progress": "In Progress",
        "contact-tag": "GET IN TOUCH",
        "contact-title": "Let's Build Something <span>Together</span>",
        "contact-description": "Have a project in mind or want to get in touch? Feel free to contact me.",
        "email": "Send Me an Email",
        "github": "Visit My GitHub",
        "footer": "All rights reserved.",
        "back-top": "Back to top",
        "language-button": "Language",
        "language-title": "Choose your language",
        "language-subtitle": "Select the language you want to use on this portfolio."
    },
    pt: {
        "nav": ["Início", "Sobre", "Habilidades", "Projetos", "Certificados", "Contato"],
        "hero-tag": "OLÁ, EU SOU",
        "hero-role": "Desenvolvedor Front-End em formação",
        "hero-description": "Crio sites modernos, responsivos e interativos utilizando HTML, CSS e JavaScript.",
        "hero-projects": "Ver meus projetos",
        "hero-contact": "Entre em contato",
        "open-opportunities": "Aberto a oportunidades",
        "about-tag": "CONHEÇA-ME",
        "about-title": 'Sobre <span>Mim</span>',
        "about-subtitle": "Um pouco sobre minha trajetória e meus objetivos.",
        "about-heading": "Construindo minha trajetória no desenvolvimento web.",
        "about-p1": "Sou estudante de Desenvolvimento de Software e desenvolvedor Front-End em formação, com conhecimentos em HTML5, CSS3 e JavaScript.",
        "about-p2": "Gosto de criar sites modernos, responsivos e funcionais. Por meio de projetos pessoais, estou continuamente desenvolvendo minhas habilidades e adquirindo experiência prática em desenvolvimento web.",
        "about-p3": "Utilizo Git e GitHub para organizar meus projetos, gerenciar alterações e apresentar meu trabalho.",
        "about-p4": "Meu objetivo é criar sites de qualidade, aprender novas tecnologias e crescer como desenvolvedor.",
        "about-link": "Vamos trabalhar juntos <span>→</span>",
        "stats": ["Projetos pessoais", "Tecnologias principais", "Foco no aprendizado"],
        "skills-tag": "O QUE EU UTILIZO",
        "skills-title": 'Minhas <span>Habilidades</span>',
        "skills-subtitle": "Tecnologias e ferramentas que utilizo nos meus projetos.",
        "skill-desc": ["Estrutura semântica e páginas web acessíveis.", "Layouts responsivos, animações e estilização.", "Elementos interativos e funcionalidades dinâmicas.", "Controle de versão e gerenciamento de projetos.", "Hospedagem de código e colaboração em projetos.", "Criação de sites completos e responsivos."],
        "projects-tag": "MEU TRABALHO",
        "projects-title": 'Projetos <span>em Destaque</span>',
        "projects-subtitle": "Alguns dos projetos que desenvolvi.",
        "project-types": ["APLICAÇÃO WEB", "SITE INFORMATIVO", "APLICAÇÃO WEB", "SITE DE ENTRETENIMENTO", "GALERIA DE FOTOS"],
        "project-desc": [
            "Aplicação de gerenciamento de tarefas criada para ajudar os usuários a organizar suas atividades diárias e melhorar a produtividade.",
            "Site dedicado à Inteligência Artificial, com conteúdo informativo e uma experiência envolvente.",
            "Aplicação web criada para organizar e gerenciar informações de recibos por meio de uma interface prática.",
            "Catálogo de filmes e séries com interface moderna e navegação interativa.",
            "Galeria de fotos responsiva com imagens categorizadas e navegação interativa."
        ],
        "live-demo": "Ver site",
        "source-code": "Código-fonte",
        "cert-tag": "MINHA FORMAÇÃO",
        "cert-title": 'Cursos e <span>Certificados</span>',
        "cert-subtitle": "Cursos e experiências de aprendizado que contribuem para meu desenvolvimento.",
        "completed": "Concluído",
        "in-progress": "Em andamento",
        "contact-tag": "ENTRE EM CONTATO",
        "contact-title": "Vamos Construir Algo <span>Juntos</span>",
        "contact-description": "Tem um projeto em mente ou deseja conversar? Fique à vontade para entrar em contato.",
        "email": "Enviar e-mail",
        "github": "Visitar meu GitHub",
        "footer": "Todos os direitos reservados.",
        "back-top": "Voltar ao topo",
        "language-button": "Idioma",
        "language-title": "Escolha seu idioma",
        "language-subtitle": "Selecione o idioma que deseja utilizar neste portfólio."
    }
};

function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.innerHTML = value;
}

function applyLanguage(language) {
    const t = translations[language] || translations.en;
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";

    const nav = document.querySelectorAll(".nav-link");
    t.nav.forEach((label, index) => { if (nav[index]) nav[index].textContent = label; });

    const simple = {
        ".hero-tag": t["hero-tag"],
        ".hero-content h1 span": t["hero-role"],
        ".hero-description": t["hero-description"],
        ".hero-buttons .btn-primary": t["hero-projects"],
        ".hero-buttons .btn-outline": t["hero-contact"],
        ".hero-floating-card": '<span class="status-dot"></span>' + t["open-opportunities"],
        ".about-section .section-tag": t["about-tag"],
        ".about-section .section-heading h2": t["about-title"],
        ".about-section .section-heading p": t["about-subtitle"],
        ".about-text h3": t["about-heading"],
        ".about-text p:nth-of-type(1)": t["about-p1"],
        ".about-text p:nth-of-type(2)": t["about-p2"],
        ".about-text p:nth-of-type(3)": t["about-p3"],
        ".about-text p:nth-of-type(4)": t["about-p4"],
        ".about-text .text-link": t["about-link"],
        ".skills-section .section-tag": t["skills-tag"],
        ".skills-section .section-heading h2": t["skills-title"],
        ".skills-section .section-heading p": t["skills-subtitle"],
        ".projects-section .section-tag": t["projects-tag"],
        ".projects-section .section-heading h2": t["projects-title"],
        ".projects-section .section-heading p": t["projects-subtitle"],
        ".certificates-section .section-tag": t["cert-tag"],
        ".certificates-section .section-heading h2": t["cert-title"],
        ".certificates-section .section-heading p": t["cert-subtitle"],
        ".contact-content .section-tag": t["contact-tag"],
        ".contact-content h2": t["contact-title"],
        ".contact-content > p": t["contact-description"],
        ".contact-buttons .btn-primary": t["email"],
        ".contact-buttons .btn-outline": t["github"],
        ".footer p": '© <span id="current-year">' + new Date().getFullYear() + '</span> Luiz Henrique. ' + t["footer"],
        ".back-top": "↑"
    };
    Object.entries(simple).forEach(([selector, value]) => setText(selector, value));

    document.querySelectorAll(".stat-label").forEach((el, i) => el.textContent = t.stats[i] || "");
    document.querySelectorAll(".skill-card p").forEach((el, i) => el.textContent = t["skill-desc"][i] || "");
    document.querySelectorAll(".project-image-label").forEach((el, i) => el.textContent = t["project-types"][i] || "");
    document.querySelectorAll(".project-content p").forEach((el, i) => el.textContent = t["project-desc"][i] || "");
    document.querySelectorAll(".project-btn").forEach(el => {
        el.textContent = el.classList.contains("project-btn-outline") ? t["source-code"] : t["live-demo"];
    });
    document.querySelectorAll(".certificate-status").forEach(el => {
        el.textContent = el.classList.contains("in-progress") ? t["in-progress"] : t["completed"];
    });

    document.getElementById("language-toggle-label").textContent = t["language-button"];
    document.getElementById("language-title").textContent = t["language-title"];
    document.getElementById("language-subtitle").textContent = t["language-subtitle"];
    document.getElementById("language-toggle").setAttribute("aria-label", t["language-button"]);
    localStorage.setItem("portfolio-language", language);
}

const languageScreen = document.getElementById("language-screen");
const savedLanguage = localStorage.getItem("portfolio-language");
if (savedLanguage === "pt" || savedLanguage === "en") {
    applyLanguage(savedLanguage);
} else {
    applyLanguage("pt");
}
languageScreen.classList.remove("hidden");

document.querySelectorAll("[data-language-choice]").forEach(button => {
    button.addEventListener("click", () => {
        applyLanguage(button.dataset.languageChoice);
        languageScreen.classList.add("hidden");
    });
});

document.getElementById("language-toggle").addEventListener("click", () => {
    languageScreen.classList.remove("hidden");
});


// =====================================
// ORGANIC STAGGERED SCROLL REVEAL
// =====================================
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries, observer) => {
    let batchIndex = 0;
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${batchIndex * 0.08}s`;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
            batchIndex++;
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

revealElements.forEach(element => revealObserver.observe(element));


// =====================================
// ACTIVE NAVIGATION ON SCROLL
// =====================================
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const currentId = entry.target.getAttribute("id");
        navigationLinks.forEach(link => {
            const linkId = link.getAttribute("href").replace("#", "");
            link.classList.toggle("active", linkId === currentId);
        });
    });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));


// =====================================
// BACK TO TOP
// =====================================
const backTop = document.querySelector(".back-top");
backTop.addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// =====================================
// AUTOMATIC FOOTER YEAR
// =====================================
document.getElementById("current-year").textContent = new Date().getFullYear();


// =====================================
// TACTILE CURSOR GLOW & MAGNETIC HOVER
// =====================================
const interactiveCards = document.querySelectorAll(".skill-card, .project-card, .certificate-card, .stat-card");
interactiveCards.forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    });
});
