const THEME_KEY = 'kn_start_theme_v4';
const LANG_KEY = 'kn_start_lang_v4';

const translations = {
    uk: {
        brand: 'Старт в IT • КН',
        nav_home: 'Головна',
        nav_tips: 'Поради і ресурси',
        nav_about: 'Про мене',
        hero_badge: "ВНТУ • ФІІТА • Кафедра комп'ютерних наук",
        hero_title: "Старт в IT на <span>кафедрі комп'ютерних наук</span>",
        hero_desc: "«Комп'ютерні науки» — це спеціальність для тих, хто хоче не просто користуватися готовими інструментами, а розуміти логіку коду, роботу систем, мереж і створювати власні проєкти. У ВНТУ на ФІІТА цей старт поєднує фундаментальну базу та практичні завдання.",
        btn_advantages: 'Переваги КН',
        btn_tips: 'Поради для старту →',
        adv_title: "Переваги навчання на кафедрі комп'ютерних наук",
        adv_sub: "Чому саме Комп'ютерні науки добре підходять для впевненого входу в ІТ-сферу.",
        adv1_t: 'Фундамент, який не застаріває',
        adv1_p: 'Розуміння алгоритмів, структур даних і логіки програм допомагає легше переходити між мовами та фреймворками, коли технології змінюються.',
        adv2_t: 'Практика з реальними задачами',
        adv2_p: 'Лабораторні роботи, вебсторінки, обробка даних і міні-проєкти вчать доводити код до робочого стану, а не зупинятися на теорії.',
        adv3_t: 'Свобода у виборі напряму',
        adv3_p: 'В ІТ багато ролей: веброзробка, бекенд, аналітика, мережі чи хмарні сервіси. Широка база допомагає знайти те, що справді подобається.',
        adv4_t: 'Командна робота та Git',
        adv4_p: 'Спільні навчальні проєкти вчать ділити задачі, працювати з репозиторіями та домовлятися про структуру коду в команді.',
        adv5_t: 'Розвиток мислення',
        adv5_p: 'Розбиття великої проблеми на дрібні кроки, пошук багів і читання документації прокачують навички, корисні далеко за межами однієї пари.',
        adv6_t: 'Портфоліо вже під час навчання',
        adv6_p: 'Навіть навчальні проєкти та лабораторні роботи можна акуратно оформлювати й зберігати — це перші цеглини твого майбутнього портфоліо.',
        term_title: 'Інтерактивний термінал kn-start',
        term_sub: 'Натисни на команду, щоб швидко подивитися суть напряму, навчання у ВНТУ та перші кроки.',
        btn_to_tips: 'Перейти до порад і ресурсів →',
        tips_badge: "Старт в IT на кафедрі комп'ютерних наук",
        tips_title: 'Поради для початку <span>вивчення IT</span>',
        tips_desc: 'Розбираємо типові міфи про вхід в ІТ, підбираємо практичну ідею для старту та ділимося корисними ресурсами і офіційними сайтами мов програмування.',
        myth_title: 'Міф vs Реальність (натисни на картку)',
        myth_sub: 'Клікни по будь-якій картці, щоб перевернути її та подивитися реальний погляд на речі.',
        myth_label: 'Міф',
        real_label: 'Реальність',
        flip_hint: 'Натисни, щоб перевернути →',
        flip_back: 'Натисни ще раз, щоб повернути',
        m1_front: '«Треба вже до вступу знати кілька мов програмування»',
        m1_back: 'Набагато важливіше мати інтерес, терпіння і готовність розбиратися. Базові конструкції, логіку та інструменти ти поступово засвоїш під час практики і навчання.',
        m2_front: '«Якщо одразу не виходить код — значить, це не моє»',
        m2_back: 'Помилки в коді — це нормальна щоденна частина роботи будь-якого розробника. Уміння прочитати помилку й перевірити гіпотезу приходить саме через практику.',
        m3_front: '«Достатньо просто дивитися відео й конспектувати»',
        m3_back: 'Перегляд без написання коду створює ілюзію розуміння. Справжній прогрес починається тоді, коли ти сам збираєш сторінку, скрипт або міні-проєкт і змінюєш логіку.',
        m4_front: '«Навчальні проєкти нікому не потрібні»',
        m4_back: 'Акуратні навчальні роботи на GitHub показують твою дисципліну, уміння доводити справи до результату і дають реальний досвід роботи з кодом.',
        gen_title: 'Генератор першого міні-проєкту',
        gen_sub: 'Потрібен швидкий поштовх для практики? Натисни кнопку і отримай невелику ідею для розминки.',
        gen_btn: '🎲 Підкинути ідею для практики',
        langs_title: 'Офіційні ресурси мов програмування',
        langs_sub: "Першоджерела та офіційна документація популярних мов, з якими перетинаються студенти-комп'ютерники.",
        cat_lang: 'Мова програмування',
        lang_py: 'Офіційний сайт мови Python: завантаження, релізи та документація.',
        lang_cpp: 'Офіційний портал спільноти та стандартів мови C++.',
        lang_cs: 'Офіційна документація та посібники з мови C# від Microsoft.',
        lang_java: 'Офіційний навчальний портал і документація з розробки на Java.',
        lang_js: 'Довідник і посібник з JavaScript для інтерактивних вебсторінок і додатків.',
        lang_rust: "Офіційний сайт мови Rust з фокусом на безпеку пам'яті та продуктивність.",
        link_site: 'Відкрити сайт →',
        links_title: 'Корисні посилання та ресурси',
        links_sub: 'Офіційні сторінки кафедри та факультету, документація, курси та майданчики для практики.',
        cat_uni: 'Університет',
        cat_docs: 'Документація',
        cat_tools: 'Інструменти',
        cat_courses: 'Навчальні курси',
        cat_practice: 'Практика коду',
        l1_t: "Кафедра комп'ютерних наук ВНТУ",
        l1_p: 'Офіційна сторінка кафедри: освітні програми, викладачі та актуальна інформація.',
        l2_t: 'Факультет ІІТА ВНТУ',
        l2_p: 'Інформація про факультет інтелектуальних інформаційних технологій та автоматизації.',
        l3_t: 'JetIQ • Кафедра КН',
        l3_p: "Сторінка кафедри комп'ютерних наук у системі ВНТУ з переліком викладачів.",
        l4_p: 'Зрозумілий довідник з HTML, CSS та вебтехнологій із прикладами й поясненнями.',
        l5_t: 'Документація Python',
        l5_p: 'Офіційний довідник із синтаксису, типів даних та стандартної бібліотеки Python.',
        l6_p: 'Зберігання коду, контроль версій, спільна робота над проєктами та хостинг сайтів.',
        l7_p: "Відомий вступний курс з основ комп'ютерних наук, алгоритмів та програмування.",
        l8_p: 'Наочні дорожні карти різних напрямів розробки, щоб бачити, куди рухатися далі.',
        l9_p: 'Короткі задачі на логіку та алгоритми для щоденної тренувальної практики.',
        link_go: 'Перейти на сайт →',
        link_portal: 'Перейти на портал →',
        link_open: 'Відкрити сторінку →',
        link_ref: 'Відкрити довідник →',
        link_docs: 'Відкрити документацію →',
        link_gh: 'Відкрити GitHub →',
        link_course: 'Переглянути курс →',
        link_roadmaps: 'Відкрити дорожні карти →',
        link_practice: 'Почати практику →',
        btn_to_about: 'Дізнатися інформацію про автора →',
        about_badge: 'Автор проєкту',
        about_title: 'Мельник <span>Кіріл</span>',
        about_sub: "Студент спеціальності «Комп'ютерні науки», група 2КН-26б, Факультет ІІТА, ВНТУ.",
        about_h3_1: 'Про мій шлях у навчанні',
        about_p1: "Цей проєкт створено в межах дисципліни «Вступ до фаху» на тему «Старт в IT на кафедрі комп'ютерних наук». Мені хотілося показати цей шлях живо й по суті: коли берешся за задачу, розбираєшся в логіці та доводиш її до робочого результату.",
        about_p2: 'Окрім занять, постійно практикуюся самостійно, експериментую з кодом і поступово формурую власну базу навичок.',
        about_h3_2: 'Інструменти та напрями',
        about_note: 'Те, з чим уже працюю в навчанні та самостійній практиці:',
        cases_title: 'Навчальні кейси та практика',
        cases_sub: 'Приклади практичних задач, з якими доводиться працювати під час навчання.',
        c1_t: 'Вебсторінки та серверні форми',
        c1_p: 'Верстка сторінок зі стилями, таблицями, списками та медіа, а також обробка даних форм на стороні сервера з використанням Python і Flask.',
        c2_t: 'Програмування, ООП та команда',
        c2_p: "Робота зі структурами даних, об'єктно-орієнтований підхід у Python та спільна розробка проєкту з використанням Git і GitHub.",
        c3_t: 'Мережеві конфігурації',
        c3_p: "Побудова, налаштування та перевірка мережевих топологій і зв'язності в середовищі Cisco Packet Tracer.",
        footer: "«Старт в IT на кафедрі комп'ютерних наук» • Виконав: Мельник Кіріл, група 2КН-26б, ФІІТА ВНТУ."
    },
    en: {
        brand: 'IT Start • CS',
        nav_home: 'Home',
        nav_tips: 'Tips & Resources',
        nav_about: 'About Me',
        hero_badge: 'VNTU • FIITA • Department of Computer Science',
        hero_title: 'Starting in IT at the <span>Computer Science Department</span>',
        hero_desc: 'Computer Science is for those who want not only to use existing tools, but to understand how code, systems, networks, and data work while building their own projects. At VNTU FIITA, this start combines core fundamentals with hands-on practice.',
        btn_advantages: 'CS Advantages',
        btn_tips: 'Starter Tips →',
        adv_title: 'Advantages of Studying Computer Science',
        adv_sub: 'Why Computer Science is a strong foundation for entering the IT field.',
        adv1_t: 'Fundamentals That Last',
        adv1_p: 'Understanding algorithms, data structures, and program logic makes it easier to switch between languages and frameworks as technologies evolve.',
        adv2_t: 'Hands-On Practical Tasks',
        adv2_p: 'Lab assignments, web pages, data handling, and mini-projects train you to bring code to a working result rather than stopping at theory.',
        adv3_t: 'Freedom to Choose a Track',
        adv3_p: 'IT spans web development, backend, analytics, networks, and cloud services. A broad foundation helps you find what fits you best.',
        adv4_t: 'Teamwork and Git',
        adv4_p: 'Collaborative study projects teach task splitting, working with repositories, and agreeing on clean code structure.',
        adv5_t: 'Problem-Solving Mindset',
        adv5_p: 'Breaking big problems into small steps, debugging, and reading documentation build skills useful far beyond a single class.',
        adv6_t: 'Portfolio During Studies',
        adv6_p: 'Even coursework and lab projects can be organized and saved cleanly as the first pieces of your portfolio.',
        term_title: 'Interactive kn-start Terminal',
        term_sub: 'Click a command to quickly check the essence of CS, studying at VNTU, and first steps.',
        btn_to_tips: 'Go to Tips & Resources →',
        tips_badge: 'Starting in IT at the CS Department',
        tips_title: 'Tips for Starting <span>in IT</span>',
        tips_desc: 'Breaking down common myths about entering IT, picking a practical starter idea, and sharing helpful resources along with official programming language sites.',
        myth_title: 'Myth vs Reality (click a card)',
        myth_sub: 'Click any card to flip it and see a realistic look at how things work.',
        myth_label: 'Myth',
        real_label: 'Reality',
        flip_hint: 'Click to flip →',
        flip_back: 'Click again to flip back',
        m1_front: '"You must already know several programming languages before enrolling"',
        m1_back: 'Curiosity, patience, and willingness to figure things out matter far more. Core syntax, logic, and tools come step by step through practice.',
        m2_front: '"If your code fails at first, IT is not for you"',
        m2_back: 'Errors are a normal daily part of every developer’s workflow. Reading error messages and testing hypotheses comes with practice.',
        m3_front: '"Watching videos and taking notes is enough"',
        m3_back: 'Watching without coding creates an illusion of progress. Real growth starts when you build a page, script, or mini-project yourself.',
        m4_front: '"Study projects do not matter"',
        m4_back: 'Clean coursework on GitHub shows discipline, the ability to finish tasks, and real hands-on coding experience.',
        gen_title: 'First Mini-Project Generator',
        gen_sub: 'Need a quick spark for practice? Click the button to get a compact warm-up idea.',
        gen_btn: '🎲 Generate Practice Idea',
        langs_title: 'Official Programming Language Resources',
        langs_sub: 'Primary sources and official documentation for popular languages CS students encounter.',
        cat_lang: 'Programming Language',
        lang_py: 'Official Python website: downloads, releases, and documentation.',
        lang_cpp: 'Official portal for the C++ community and language standards.',
        lang_cs: 'Official C# documentation and guides from Microsoft.',
        lang_java: 'Official learning portal and documentation for Java development.',
        lang_js: 'Reference and guide for JavaScript in interactive web pages and apps.',
        lang_rust: 'Official Rust language website focused on memory safety and performance.',
        link_site: 'Open website →',
        links_title: 'Useful Links and Resources',
        links_sub: 'Official department and faculty pages, documentation, courses, and practice platforms.',
        cat_uni: 'University',
        cat_docs: 'Documentation',
        cat_tools: 'Tools',
        cat_courses: 'Learning Courses',
        cat_practice: 'Code Practice',
        l1_t: 'Department of Computer Science, VNTU',
        l1_p: 'Official department page with study programs, faculty staff, and updates.',
        l2_t: 'Faculty of FIITA, VNTU',
        l2_p: 'Information about the Faculty for Information Technologies and Computer Engineering.',
        l3_t: 'JetIQ • CS Department',
        l3_p: 'Computer Science department page in VNTU’s JetIQ system with instructors list.',
        l4_p: 'Clear reference for HTML, CSS, and web technologies with examples and guides.',
        l5_t: 'Python Documentation',
        l5_p: 'Official guide to Python syntax, data types, and standard library modules.',
        l6_p: 'Code hosting, version control, team collaboration, and static site publishing.',
        l7_p: 'Well-known introductory course on computer science fundamentals, algorithms, and programming.',
        l8_p: 'Visual roadmaps across development tracks to see clear next steps.',
        l9_p: 'Short logic and algorithm challenges for regular practice.',
        link_go: 'Visit website →',
        link_portal: 'Open portal →',
        link_open: 'Open page →',
        link_ref: 'Open reference →',
        link_docs: 'Open docs →',
        link_gh: 'Open GitHub →',
        link_course: 'View course →',
        link_roadmaps: 'Open roadmaps →',
        link_practice: 'Start practicing →',
        btn_to_about: 'Learn more about the author →',
        about_badge: 'Project Author',
        about_title: 'Melnyk <span>Kiril</span>',
        about_sub: 'Computer Science student, group 2KN-26b, FIITA Faculty, VNTU.',
        about_h3_1: 'My Learning Journey',
        about_p1: 'This project was built for the Introduction to the Profession course on the topic "Starting in IT at the Computer Science Department". I wanted to keep it grounded and practical—showing how taking a task, understanding its logic, and shipping a working result feels in real life.',
        about_p2: 'Alongside classes, I practice on my own, experiment with code, and steadily build a solid technical base.',
        about_h3_2: 'Tools and Focus Areas',
        about_note: 'Technologies and topics I already work with in study and self-practice:',
        cases_title: 'Study Cases and Practice',
        cases_sub: 'Examples of practical tasks I work on during my studies.',
        c1_t: 'Web Pages and Server Forms',
        c1_p: 'Building styled pages with lists, tables, and media, plus server-side form handling with Python and Flask.',
        c2_t: 'Programming, OOP and Teamwork',
        c2_p: 'Working with data structures, object-oriented programming in Python, and collaborative development using Git and GitHub.',
        c3_t: 'Network Topologies',
        c3_p: 'Designing, configuring, and verifying network setups and connectivity in Cisco Packet Tracer.',
        footer: '«Starting in IT at the Computer Science Department» • By Melnyk Kiril, group 2KN-26b, FIITA VNTU.'
    }
};

const terminalCommands = {
    uk: {
        why_kn: {
            cmd: 'why_kn',
            text: "Комп'ютерні науки дають не лише знання конкретних інструментів, а й розуміння того, як працюють програми, алгоритми, мережі та дані загалом. Це сильна база для входу в різні сфери ІТ."
        },
        vntu_fiita: {
            cmd: 'vntu_fiita',
            text: "Навчання у ВНТУ на ФІІТА (кафедра комп'ютерних наук) поєднує базову підготовку з практичними завданнями, лабораторними роботами та навчальними проєктами."
        },
        practice: {
            cmd: 'practice',
            text: 'Найкраще засвоюється те, що ти перевірив сам: написав код, зловив помилку, розібрався в причині й виправив.'
        },
        first_step: {
            cmd: 'first_step',
            text: 'Почни з простої задачі: зроби вебсторінку або невеликий скрипт, розклади файли по порядку й закріпи результат на практиці.'
        }
    },
    en: {
        why_kn: {
            cmd: 'why_kn',
            text: 'Computer Science builds not just familiarity with tools, but a real understanding of how programs, algorithms, networks, and data work together—giving a strong foundation for many IT roles.'
        },
        vntu_fiita: {
            cmd: 'vntu_fiita',
            text: 'Studying at VNTU FIITA (Computer Science Department) combines core foundations with practical assignments, lab work, and hands-on projects.'
        },
        practice: {
            cmd: 'practice',
            text: 'What you test yourself sticks best: write code, hit an error, trace why it happened, and fix it.'
        },
        first_step: {
            cmd: 'first_step',
            text: 'Start with a small task: build a web page or short script, keep your files tidy, and practice regularly.'
        }
    }
};

const practiceIdeas = {
    uk: [
        {
            title: 'Картка улюблених інструментів або хобі',
            desc: 'Зроби одну акуратну вебсторінку про тему, яка тобі цікава: додай заголовок, список причин, дві колонки з картками та стилізуй усе в темній або світлій гамі.',
            stack: 'Фокус: HTML • CSS • Структура та візуал'
        },
        {
            title: 'Консольний помічник для підрахунків',
            desc: 'Напиши невеликий скрипт на Python, який приймає кілька чисел або оцінок, перевіряє введення, рахує середнє значення й виводить зрозумілий звіт.',
            stack: 'Фокус: Python • Умови, цикли та функції'
        },
        {
            title: 'Міні-довідник коротких команд або тегів',
            desc: 'Збери власну шпаргалку з 8–10 корисних речей, які найчастіше забуваєш, оформи картками й зроби зручну навігацію по сторінці.',
            stack: 'Фокус: Практика верстки та організація інформації'
        },
        {
            title: 'Сторінка з інтерактивним перемикачем режиму',
            desc: 'Додай на сторінку кнопку, яка змінює акцентний блок або показує підказку по кліку, і подивись, як HTML, CSS і JS працюють разом.',
            stack: 'Фокус: HTML • CSS • Базовий JavaScript'
        }
    ],
    en: [
        {
            title: 'Favorite Tools or Hobby Showcase Page',
            desc: 'Build a clean web page on a topic you enjoy: add a heading, a list of reasons, two card columns, and style it in dark or light mode.',
            stack: 'Focus: HTML • CSS • Layout & Visuals'
        },
        {
            title: 'Console Helper for Calculations',
            desc: 'Write a short Python script that takes a few numbers or scores, validates input, calculates the average, and prints a clear summary.',
            stack: 'Focus: Python • Conditions, Loops & Functions'
        },
        {
            title: 'Personal Cheat-Sheet of Commands or Tags',
            desc: 'Collect 8–10 handy items you often look up, format them as cards, and make page sections easy to scan.',
            stack: 'Focus: Markup Practice & Information Structure'
        },
        {
            title: 'Interactive Mode Switcher Widget',
            desc: 'Add a button on a page that toggles a highlight block or reveals a hint on click, and see how HTML, CSS, and JS connect.',
            stack: 'Focus: HTML • CSS • Basic JavaScript'
        }
    ]
};

let currentLang = 'uk';
let currentCmdKey = 'why_kn';
let currentIdeaIndex = 0;

const themeBtn = document.getElementById('theme-toggle');
const langBtn = document.getElementById('lang-toggle');
const terminalOutput = document.getElementById('terminal-output');
const cmdButtons = document.querySelectorAll('.cmd-btn');
const mythCards = document.querySelectorAll('.myth-card');
const generateIdeaBtn = document.getElementById('generate-idea-btn');
const ideaBox = document.getElementById('idea-box');

function updateControlLabels() {
    const isLight = document.body.classList.contains('light-theme');
    if (themeBtn) {
        if (currentLang === 'en') {
            themeBtn.textContent = isLight ? '🌙 Dark' : '☀️ Light';
        } else {
            themeBtn.textContent = isLight ? '🌙 Темна' : '☀️ Світла';
        }
    }
    if (langBtn) {
        langBtn.textContent = currentLang === 'uk' ? '🌐 EN' : '🌐 УК';
    }
}

function renderTerminal() {
    if (!terminalOutput) return;
    const dict = terminalCommands[currentLang] || terminalCommands.uk;
    const item = dict[currentCmdKey] || dict.why_kn;
    terminalOutput.innerHTML = `<div class="term-prompt">$ ${item.cmd}</div><div class="term-text">${item.text}</div>`;
}

function renderIdea() {
    if (!ideaBox) return;
    const list = practiceIdeas[currentLang] || practiceIdeas.uk;
    const idea = list[currentIdeaIndex % list.length];
    ideaBox.innerHTML = `<h3>${idea.title}</h3><p>${idea.desc}</p><div class="idea-stack">${idea.stack}</div>`;
}

function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'uk';
    document.documentElement.lang = currentLang;

    const dict = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    try {
        localStorage.setItem(LANG_KEY, currentLang);
    } catch (e) {
        // Ігноруємо помилки доступу до localStorage
    }

    updateControlLabels();
    renderTerminal();
    renderIdea();
}

function applyTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
    }
    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
        // Ігноруємо помилки доступу до localStorage
    }
    updateControlLabels();
}

// Ініціалізація збереженої теми та мови
try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
        applyTheme(savedTheme);
    }
} catch (e) {
    // Ігноруємо помилки доступу до localStorage
}

try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === 'en' || savedLang === 'uk') {
        currentLang = savedLang;
    }
} catch (e) {
    // Ігноруємо помилки доступу до localStorage
}

applyLanguage(currentLang);

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
        applyTheme(nextTheme);
    });
}

if (langBtn) {
    langBtn.addEventListener('click', () => {
        const nextLang = currentLang === 'uk' ? 'en' : 'uk';
        applyLanguage(nextLang);
    });
}

// Команди термінала на головній
cmdButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        currentCmdKey = btn.dataset.cmd;
        cmdButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderTerminal();
    });
});

// Переворот 3D-карток Міф vs Реальність (мишкою та клавіатурою)
mythCards.forEach((card) => {
    const toggleCard = () => {
        const isFlipped = card.classList.toggle('flipped');
        card.setAttribute('aria-pressed', String(isFlipped));
    };

    card.addEventListener('click', toggleCard);
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleCard();
        }
    });
});

// Генератор міні-ідей для практики
if (generateIdeaBtn) {
    generateIdeaBtn.addEventListener('click', () => {
        const list = practiceIdeas[currentLang] || practiceIdeas.uk;
        let nextIndex = Math.floor(Math.random() * list.length);
        if (nextIndex === currentIdeaIndex && list.length > 1) {
            nextIndex = (currentIdeaIndex + 1) % list.length;
        }
        currentIdeaIndex = nextIndex;
        renderIdea();
    });
}