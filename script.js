"use strict";

const translations = {
  en: {
    languageLabel: "Language",
    primaryNavigation: "Primary navigation",
    mobileNavigation: "Mobile navigation",
    brandHome: "AM Developers home",
    brandLogo: "AM Developers logo",
    gmailOpen: "Open Gmail and write to AM Developers",
    eyebrow: "yes!WeAreDevelopers",
    openProject7: "Open Pareto Group logistics website demo",
    previewProject7: "Pareto Group logistics website demo — project preview",
    openProject6: "Open Aura Finance Group demo",
    previewProject6: "Aura Finance Group demo — project preview",
    openProject5: "Open Günay Amirli website",
    previewProject5: "Günay Amirli website — project preview",
    openProject4: "Open Gold Dental website demo",
    previewProject4: "Gold Dental website demo — project preview",
    openProject1: "Open Fibonacci Generator project",
    previewProject1: "Fibonacci Generator project — project preview",
    openProject2: "Open Rock Paper Scissors project",
    previewProject2: "Rock Paper Scissors project — project preview",
    openProject3: "Open Matrix Calculator project",
    previewProject3: "Matrix Calculator project — project preview",
    formRateLimit: "Too many requests. Please wait a minute or send your completed request through Gmail below.",
    project7Title: "Pareto Group — Logistics Website",
    project7Copy: "A multilingual logistics website for international freight, customs clearance and warehouse services. Available in AZ, EN and RU, with service details and an interactive demo request form.",
    project6Title: "Aura Finance Group",
    project6Copy: "A responsive business website for accounting, legal services and tax consulting. Five pages, service details, pricing and consultation forms.",
    viewDemo: "View Live Demo",
    project5Title: "Günay Amirli — Medical Website",
    project5Copy: "A multilingual website for a clinical geneticist, with online appointment booking and Google Calendar integration. Available in AZ, RU and EN.",
    formFallback: "Open your request in Gmail",
    formUnavailable: "Online submission is temporarily unavailable. You can send your completed request through Gmail below.",
    formLocal: "Automatic submission requires a hosted website. Open your completed request in Gmail below.",
    formTimeout: "Sending took too long. Delivery could not be confirmed. You can send your request through Gmail below.",

    metaTitle: "AM Developers — Web Developer Collective",
    metaDescription: "AM Developers creates fast, modern and responsive websites with clean code, polished interfaces and seamless CMS integration.",
    skip: "Skip to content",
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navExperiments: "Experiments",
    navContact: "Contact",
    heroIntro: "Hello, we are",
    heroSubtitle: "Web Developer Collective",
    heroCopy: "We design and build websites from scratch so your customers can explore your services, request a quote, or book an appointment.",
    viewProjects: "View Our Projects",
    contactUs: "Contact Us",
    aboutTitle: "About Us",
    aboutLead: "We build modern websites where aesthetics meet flawless code. Our priority is user experience and fast loading.",
    aboutCopy: "Transparent development process: you always know what stage your project is at. Our team works in sync, guaranteeing results that exceed expectations.",
    timeManagement: "Time Management",
    adaptability: "Adaptability",
    problemSolving: "Problem Solving",
    creativity: "Creativity",
    projectsTitle: "Our Projects",
    projectsHint: "Business and professional websites.",
    experimentsTitle: "Experiments",
    experimentsHint: "Interactive apps, games and tools.",
    project1Title: "Fibonacci Generator",
    project1Copy: "A tool for generating Fibonacci sequences and performing fast mathematical calculations.",
    project2Title: "Rock-Paper-Scissors",
    project2Copy: "A simple game where the user competes against the computer by choosing rock, paper, or scissors.",
    project3Title: "Matrix Calculator",
    project3Copy: "A tool for matrix operations including addition, multiplication, and transformations.",
    project4Title: "Gold Dental",
    project4Copy: "A bilingual dental website with service details, pricing and an interactive demo appointment form.",
    addProjectImage: "Add project image",
    viewProject: "View Project",
    contactTitle: "Contact Us",
    emailLabel: "Email:",
    sendEmail: "Write in Gmail",
    formTitle: "Tell us about your project",
    formIntro: "Fill in the form and your request will be sent to our Gmail inbox.",
    firstNameLabel: "First name",
    lastNameLabel: "Last name",
    phoneLabel: "Phone number",
    clientEmailLabel: "Email",
    reasonLabel: "Reason for contacting us",
    questionLabel: "Question or project details",
    firstNamePlaceholder: "Your first name",
    lastNamePlaceholder: "Your last name",
    phonePlaceholder: "+994 00 000 00 00",
    emailPlaceholder: "name@example.com",
    reasonPlaceholder: "Choose a reason",
    reasonWebsite: "Website development",
    reasonRedesign: "Website redesign",
    reasonSupport: "Technical support",
    reasonPartnership: "Partnership",
    reasonOther: "Other",
    questionPlaceholder: "Tell us what you would like to create or ask",
    cancel: "Cancel",
    submitRequest: "Send request",
    sending: "Sending…",
    formSuccess: "Your request has been accepted. We will contact you soon.",
    formError: "The request could not be sent. Please try again or write to us in Gmail.",
    formInvalid: "Please fill in all required fields correctly.",
    rights: "All rights reserved.",
    backTop: "Back to top",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    formOpen: "Open contact form",
    formClose: "Close contact form",
    languageChanged: "Language changed"
  },
  ru: {
    formRateLimit: "Слишком много запросов. Подождите минуту или отправьте заполненную заявку через Gmail по ссылке ниже.",
    project7Title: "Pareto Group — логистический сайт",
    project7Copy: "Многоязычный сайт логистической компании: международные перевозки, таможенное оформление и складские услуги. Версии на AZ, EN и RU, описания услуг и демонстрационная форма заявки.",
    project6Title: "Aura Finance Group",
    project6Copy: "Адаптивный сайт компании с бухгалтерскими, юридическими и налоговыми услугами. Пять страниц, описания услуг, тарифы и формы консультации.",
    viewDemo: "Открыть демоверсию",
    project5Title: "Гюнай Амирли — медицинский сайт",
    project5Copy: "Многоязычный сайт врача-генетика с онлайн-записью на консультацию и интеграцией Google Calendar. Доступен на AZ, RU и EN.",
    formFallback: "Открыть вашу заявку в Gmail",
    formUnavailable: "Онлайн-отправка временно недоступна. Отправьте заполненную заявку через Gmail по ссылке ниже.",
    formLocal: "Для автоматической отправки сайт должен быть опубликован. Откройте заполненную заявку в Gmail по ссылке ниже.",
    formTimeout: "Время ожидания истекло. Доставка не подтверждена. Можно отправить заявку через Gmail по ссылке ниже.",

    metaTitle: "AM Developers — команда веб-разработчиков",
    metaDescription: "AM Developers создаёт быстрые, современные и адаптивные сайты с чистым кодом, продуманными интерфейсами и интеграцией CMS.",
    skip: "Перейти к содержимому",
    navHome: "Главная",
    navAbout: "О нас",
    navProjects: "Проекты",
    navExperiments: "Эксперименты",
    navContact: "Контакты",
    heroIntro: "Здравствуйте, мы —",
    heroSubtitle: "Команда веб-разработчиков",
    heroCopy: "Мы разрабатываем и создаём сайты с нуля, чтобы ваши клиенты могли ознакомиться с услугами, запросить расчёт стоимости или записаться на приём.",
    viewProjects: "Посмотреть проекты",
    contactUs: "Связаться с нами",
    aboutTitle: "О нас",
    aboutLead: "Мы создаём современные сайты, в которых эстетика сочетается с безупречным кодом. Наш приоритет — удобство пользователя и быстрая загрузка.",
    aboutCopy: "Прозрачный процесс разработки: вы всегда знаете, на каком этапе находится ваш проект. Наша команда работает слаженно и гарантирует результат, превосходящий ожидания.",
    timeManagement: "Управление временем",
    adaptability: "Адаптивность",
    problemSolving: "Решение задач",
    creativity: "Креативность",
    projectsTitle: "Наши проекты",
    projectsHint: "Сайты компаний и специалистов.",
    experimentsTitle: "Эксперименты",
    experimentsHint: "Интерактивные приложения, игры и инструменты.",
    project1Title: "Генератор Фибоначчи",
    project1Copy: "Инструмент для генерации последовательностей Фибоначчи и быстрых математических вычислений.",
    project2Title: "Камень, ножницы, бумага",
    project2Copy: "Простая игра, в которой пользователь соревнуется с компьютером, выбирая камень, ножницы или бумагу.",
    project3Title: "Матричный калькулятор",
    project3Copy: "Инструмент для операций с матрицами, включая сложение, умножение и преобразования.",
    project4Title: "Gold Dental",
    project4Copy: "Двуязычный стоматологический сайт с услугами, ценами и демонстрационной формой записи на приём.",
    addProjectImage: "Добавьте изображение проекта",
    viewProject: "Открыть проект",
    contactTitle: "Свяжитесь с нами",
    emailLabel: "Почта:",
    sendEmail: "Написать в Gmail",
    formTitle: "Расскажите о вашем проекте",
    formIntro: "Заполните форму — заявка будет отправлена на нашу почту Gmail.",
    firstNameLabel: "Имя",
    lastNameLabel: "Фамилия",
    phoneLabel: "Номер телефона",
    clientEmailLabel: "Электронная почта",
    reasonLabel: "Причина обращения",
    questionLabel: "Вопрос или описание проекта",
    firstNamePlaceholder: "Ваше имя",
    lastNamePlaceholder: "Ваша фамилия",
    phonePlaceholder: "+994 00 000 00 00",
    emailPlaceholder: "name@example.com",
    reasonPlaceholder: "Выберите причину",
    reasonWebsite: "Разработка сайта",
    reasonRedesign: "Редизайн сайта",
    reasonSupport: "Техническая поддержка",
    reasonPartnership: "Сотрудничество",
    reasonOther: "Другое",
    questionPlaceholder: "Опишите, что вы хотите создать, или задайте вопрос",
    cancel: "Отмена",
    submitRequest: "Отправить заявку",
    sending: "Отправка…",
    formSuccess: "Заявка принята. Мы скоро свяжемся с вами.",
    formError: "Не удалось отправить заявку. Попробуйте ещё раз или напишите нам через Gmail.",
    formInvalid: "Правильно заполните все обязательные поля.",
    rights: "Все права защищены.",
    backTop: "Наверх",
    themeLight: "Включить светлую тему",
    themeDark: "Включить тёмную тему",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    formOpen: "Открыть форму связи",
    formClose: "Закрыть форму связи",
    languageChanged: "Язык изменён"
  },
  zh: {
    formRateLimit: "请求过于频繁。请稍等一分钟，或使用下面的 Gmail 链接发送已填写的请求。",
    project7Title: "Pareto Group — 物流网站",
    project7Copy: "提供国际货运、清关和仓储服务的多语言网站，支持阿塞拜疆语、英语和俄语，包含服务介绍及交互式演示咨询表单。",
    project6Title: "Aura Finance Group",
    project6Copy: "面向会计、法律服务及税务咨询公司的响应式网站，包含五个页面、服务详情、价格及咨询表单。",
    viewDemo: "查看在线演示",
    project5Title: "Günay Amirli — 医疗网站",
    project5Copy: "临床遗传医生的多语言网站，支持在线预约和 Google Calendar 集成，提供阿塞拜疆语、俄语和英语版本。",
    formFallback: "在 Gmail 中打开您的请求",
    formUnavailable: "在线发送暂时不可用。您可以使用下面的 Gmail 链接发送已填写的请求。",
    formLocal: "自动发送需要已发布的网站。请使用下面的 Gmail 链接打开已填写的请求。",
    formTimeout: "发送超时，无法确认是否送达。您可以使用下面的 Gmail 链接发送请求。",

    metaTitle: "AM Developers — 网页开发团队",
    metaDescription: "AM Developers 专注于打造快速、现代、响应式的网站，提供简洁代码、精致界面与无缝 CMS 集成。",
    skip: "跳到主要内容",
    navHome: "首页",
    navAbout: "关于我们",
    navProjects: "项目",
    navExperiments: "实验项目",
    navContact: "联系方式",
    heroIntro: "你好，我们是",
    heroSubtitle: "网页开发团队",
    heroCopy: "我们从零开始设计和搭建网站，让您的客户能够了解服务、获取报价或预约服务。",
    viewProjects: "查看我们的项目",
    contactUs: "联系我们",
    aboutTitle: "关于我们",
    aboutLead: "我们打造现代网站，让美学与严谨代码完美融合。我们优先关注用户体验与快速加载。",
    aboutCopy: "透明的开发流程：您始终清楚项目所处的阶段。我们的团队高效协作，确保成果超越预期。",
    timeManagement: "时间管理",
    adaptability: "适应能力",
    problemSolving: "问题解决",
    creativity: "创造力",
    projectsTitle: "我们的项目",
    projectsHint: "面向企业和专业人士的网站。",
    experimentsTitle: "实验项目",
    experimentsHint: "交互应用、游戏和实用工具。",
    project1Title: "斐波那契生成器",
    project1Copy: "用于生成斐波那契数列并进行快速数学计算的工具。",
    project2Title: "石头剪刀布",
    project2Copy: "一款简单游戏，用户通过选择石头、剪刀或布与电脑对战。",
    project3Title: "矩阵计算器",
    project3Copy: "用于矩阵加法、乘法和变换等操作的工具。",
    project4Title: "Gold Dental",
    project4Copy: "双语牙科网站，包含服务介绍、价格和预约演示表单。",
    addProjectImage: "添加项目图片",
    viewProject: "查看项目",
    contactTitle: "联系我们",
    emailLabel: "邮箱：",
    sendEmail: "在 Gmail 中写信",
    formTitle: "介绍您的项目",
    formIntro: "填写表单后，您的请求将发送到我们的 Gmail 邮箱。",
    firstNameLabel: "名字",
    lastNameLabel: "姓氏",
    phoneLabel: "电话号码",
    clientEmailLabel: "电子邮箱",
    reasonLabel: "联系原因",
    questionLabel: "问题或项目详情",
    firstNamePlaceholder: "您的名字",
    lastNamePlaceholder: "您的姓氏",
    phonePlaceholder: "+994 00 000 00 00",
    emailPlaceholder: "name@example.com",
    reasonPlaceholder: "选择原因",
    reasonWebsite: "网站开发",
    reasonRedesign: "网站改版",
    reasonSupport: "技术支持",
    reasonPartnership: "合作",
    reasonOther: "其他",
    questionPlaceholder: "请描述您想创建的内容或提出问题",
    cancel: "取消",
    submitRequest: "发送请求",
    sending: "正在发送…",
    formSuccess: "您的请求已发送。我们会尽快与您联系。",
    formError: "发送失败。请重试或通过 Gmail 联系我们。",
    formInvalid: "请正确填写所有必填字段。",
    rights: "保留所有权利。",
    backTop: "返回顶部",
    themeLight: "切换到浅色主题",
    themeDark: "切换到深色主题",
    menuOpen: "打开菜单",
    menuClose: "关闭菜单",
    formOpen: "打开联系表单",
    formClose: "关闭联系表单",
    languageChanged: "语言已切换"
  },
  ar: {
    "formRateLimit": "تم إرسال عدد كبير من الطلبات. يُرجى الانتظار دقيقة، أو إرسال طلبكم المكتمل عبر رابط Gmail أدناه.",
    "project7Title": "Pareto Group — موقع للخدمات اللوجستية",
    "project7Copy": "موقع متعدد اللغات لخدمات الشحن الدولي والتخليص الجمركي والتخزين. متاح بالأذربيجانية والإنجليزية والروسية، ويتضمّن تفاصيل الخدمات ونموذجًا تفاعليًا تجريبيًا لطلب الخدمة.",
    "project6Title": "Aura Finance Group",
    "project6Copy": "موقع متجاوب لشركة تقدّم خدمات المحاسبة والخدمات القانونية والاستشارات الضريبية. يتكوّن من خمس صفحات، ويشمل تفاصيل الخدمات والأسعار ونماذج طلب الاستشارة.",
    "viewDemo": "عرض النسخة التجريبية",
    "project5Title": "Günay Amirli — موقع طبي",
    "project5Copy": "موقع متعدد اللغات لطبيبة متخصّصة في الوراثة السريرية، يتيح حجز المواعيد عبر الإنترنت ويتكامل مع تقويم Google. متاح بالأذربيجانية والروسية والإنجليزية.",
    "formFallback": "فتح طلبكم في Gmail",
    "formUnavailable": "إرسال الطلبات عبر الموقع غير متاح مؤقتًا. يمكنكم إرسال طلبكم المكتمل عبر رابط Gmail أدناه.",
    "formLocal": "يتطلّب الإرسال التلقائي نشر الموقع على الإنترنت. افتحوا طلبكم المكتمل في Gmail عبر الرابط أدناه.",
    "formTimeout": "استغرق الإرسال وقتًا أطول من المتوقع، وتعذّر تأكيد وصول الطلب. يمكنكم إرساله عبر رابط Gmail أدناه.",
    "metaTitle": "AM Developers — فريق تطوير المواقع الإلكترونية",
    "metaDescription": "يقدّم فريق AM Developers مواقع إلكترونية سريعة وعصرية ومتجاوبة، بشيفرة برمجية منظّمة وواجهات متقنة وتكامل سلس مع أنظمة إدارة المحتوى.",
    "skip": "الانتقال إلى المحتوى",
    "navHome": "الرئيسية",
    "navAbout": "من نحن",
    "navProjects": "مشاريعنا",
    "navExperiments": "تجاربنا",
    "navContact": "تواصلوا معنا",
    "heroIntro": "مرحبًا، نحن",
    "heroSubtitle": "فريق تطوير المواقع الإلكترونية",
    "heroCopy": "نصمّم ونطوّر مواقع إلكترونية من الصفر، ليتمكّن عملاؤكم من الاطّلاع على خدماتكم، أو طلب عرض سعر، أو حجز موعد.",
    "viewProjects": "استعرضوا مشاريعنا",
    "contactUs": "تواصلوا معنا",
    "aboutTitle": "من نحن",
    "aboutLead": "ننشئ مواقع إلكترونية عصرية تجمع بين التصميم الجذّاب والشيفرة البرمجية المتقنة. نضع تجربة المستخدم وسرعة التحميل في مقدّمة أولوياتنا.",
    "aboutCopy": "نعمل وفق آلية تطوير واضحة، لتكونوا على اطّلاع دائم بمراحل مشروعكم. ويتعاون فريقنا بانسجام لتقديم نتائج تتجاوز توقّعاتكم.",
    "timeManagement": "إدارة الوقت",
    "adaptability": "القدرة على التكيّف",
    "problemSolving": "حلّ المشكلات",
    "creativity": "الإبداع",
    "projectsTitle": "مشاريعنا",
    "projectsHint": "مواقع إلكترونية للشركات وأصحاب المهن.",
    "experimentsTitle": "تجاربنا",
    "experimentsHint": "تطبيقات وألعاب وأدوات تفاعلية.",
    "project1Title": "مولّد متتالية فيبوناتشي",
    "project1Copy": "أداة لتوليد متتالية فيبوناتشي وإجراء حسابات رياضية سريعة.",
    "project2Title": "حجر، ورقة، مقص",
    "project2Copy": "لعبة بسيطة يتنافس فيها المستخدم مع الحاسوب باختيار الحجر أو الورقة أو المقص.",
    "project3Title": "حاسبة المصفوفات",
    "project3Copy": "أداة لإجراء العمليات على المصفوفات، بما فيها الجمع والضرب والتحويلات.",
    "project4Title": "Gold Dental",
    "project4Copy": "موقع لعيادة أسنان بلغتين، يتضمّن تفاصيل الخدمات والأسعار ونموذجًا تفاعليًا تجريبيًا لحجز المواعيد.",
    "addProjectImage": "إضافة صورة للمشروع",
    "viewProject": "عرض المشروع",
    "contactTitle": "تواصلوا معنا",
    "emailLabel": "البريد الإلكتروني:",
    "sendEmail": "مراسلتنا عبر Gmail",
    "formTitle": "أخبرونا عن مشروعكم",
    "formIntro": "املؤوا النموذج، وسيُرسَل طلبكم إلى بريدنا على Gmail.",
    "firstNameLabel": "الاسم الأول",
    "lastNameLabel": "اسم العائلة",
    "phoneLabel": "رقم الهاتف",
    "clientEmailLabel": "البريد الإلكتروني",
    "reasonLabel": "سبب التواصل",
    "questionLabel": "السؤال أو تفاصيل المشروع",
    "firstNamePlaceholder": "الاسم الأول",
    "lastNamePlaceholder": "اسم العائلة",
    "phonePlaceholder": "+994 00 000 00 00",
    "emailPlaceholder": "name@example.com",
    "reasonPlaceholder": "اختاروا سبب التواصل",
    "reasonWebsite": "تطوير موقع إلكتروني",
    "reasonRedesign": "إعادة تصميم موقع إلكتروني",
    "reasonSupport": "الدعم التقني",
    "reasonPartnership": "الشراكة",
    "reasonOther": "سبب آخر",
    "questionPlaceholder": "أخبرونا عمّا ترغبون في إنشائه، أو اطرحوا سؤالكم",
    "cancel": "إلغاء",
    "submitRequest": "إرسال الطلب",
    "sending": "جارٍ الإرسال…",
    "formSuccess": "تم استلام طلبكم. سنتواصل معكم قريبًا.",
    "formError": "تعذّر إرسال الطلب. يُرجى المحاولة مجددًا أو مراسلتنا عبر Gmail.",
    "formInvalid": "يُرجى تعبئة جميع الحقول المطلوبة بصورة صحيحة.",
    "rights": "جميع الحقوق محفوظة.",
    "backTop": "العودة إلى أعلى الصفحة",
    "themeLight": "التبديل إلى المظهر الفاتح",
    "themeDark": "التبديل إلى المظهر الداكن",
    "menuOpen": "فتح القائمة",
    "menuClose": "إغلاق القائمة",
    "formOpen": "فتح نموذج التواصل",
    "formClose": "إغلاق نموذج التواصل",
    "languageChanged": "تم تغيير اللغة",
    "languageLabel": "اللغة",
    "primaryNavigation": "التنقّل الرئيسي",
    "mobileNavigation": "التنقّل عبر الهاتف",
    "brandHome": "AM Developers — الصفحة الرئيسية",
    "brandLogo": "شعار AM Developers",
    "gmailOpen": "فتح Gmail لمراسلة فريق AM Developers",
    "eyebrow": "نعم، نحن مطوّرون",
    "openProject7": "فتح النسخة التجريبية لموقع Pareto Group — موقع للخدمات اللوجستية",
    "previewProject7": "معاينة مشروع Pareto Group — موقع للخدمات اللوجستية",
    "openProject6": "فتح النسخة التجريبية لموقع Aura Finance Group",
    "previewProject6": "معاينة مشروع Aura Finance Group",
    "openProject5": "فتح مشروع Günay Amirli — موقع طبي",
    "previewProject5": "معاينة مشروع Günay Amirli — موقع طبي",
    "openProject4": "فتح النسخة التجريبية لموقع Gold Dental",
    "previewProject4": "معاينة مشروع Gold Dental",
    "openProject1": "فتح مشروع مولّد متتالية فيبوناتشي",
    "previewProject1": "معاينة مشروع مولّد متتالية فيبوناتشي",
    "openProject2": "فتح مشروع حجر، ورقة، مقص",
    "previewProject2": "معاينة مشروع حجر، ورقة، مقص",
    "openProject3": "فتح مشروع حاسبة المصفوفات",
    "previewProject3": "معاينة مشروع حاسبة المصفوفات"
  }
};

const html = document.documentElement;
const header = document.querySelector(".site-header");
const themeToggle = document.getElementById("themeToggle");
const languagePicker = document.getElementById("languagePicker");
const languageButton = document.getElementById("languageButton");
const languageCurrent = document.getElementById("languageCurrent");
const languageMenu = document.getElementById("languageMenu");
const languageOptions = [...document.querySelectorAll(".language-option")];
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");
const toast = document.getElementById("toast");
const year = document.getElementById("year");
const metaDescription = document.querySelector('meta[name="description"]');
const contactDialog = document.getElementById("contactDialog");
const contactDialogClose = document.getElementById("contactDialogClose");
const contactCancel = document.getElementById("contactCancel");
const contactForm = document.getElementById("contactForm");
const formSubmit = document.getElementById("formSubmit");
const formStatus = document.getElementById("formStatus");
const formFallback = document.getElementById("formFallback");
const formFallbackLink = document.getElementById("formFallbackLink");
let formPending = false;
let toastTimer;
let lastFocusedElement = null;

function safeStorageGet(key, fallback = null) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch (_) {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (_) {}
}

const getLanguage = () => safeStorageGet("am-language", "en");
const getDictionary = () => translations[getLanguage()] || translations.en;

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 1800);
}

function applyLanguage(language, announce = false) {
  const lang = translations[language] ? language : "en";
  const dictionary = translations[lang];

  html.lang = lang === "zh" ? "zh-CN" : lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = dictionary.metaTitle;
  metaDescription?.setAttribute("content", dictionary.metaDescription);
  languageCurrent.textContent = lang === "zh" ? "中文" : lang === "ar" ? "عربي" : lang.toUpperCase();
  languageOptions.forEach((option) => {
    const active = option.dataset.language === lang;
    option.classList.toggle("is-active", active);
    option.setAttribute("aria-checked", String(active));
  });

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const value = dictionary[key] ?? translations.en[key];
    if (value) node.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (dictionary[key]) node.setAttribute("placeholder", dictionary[key]);
  });

  ["aria-label", "alt"].forEach((attribute) => {
    document.querySelectorAll(`[data-i18n-${attribute}]`).forEach((node) => {
      const key = node.getAttribute(`data-i18n-${attribute}`);
      const value = dictionary[key] ?? translations.en[key];
      if (value) node.setAttribute(attribute, value);
    });
  });

  safeStorageSet("am-language", lang);
  updateControlLabels();
  if (announce) showToast(dictionary.languageChanged);
}

function updateControlLabels() {
  const dictionary = getDictionary();
  const isDark = html.dataset.theme === "dark";
  themeToggle.setAttribute("aria-label", isDark ? dictionary.themeLight : dictionary.themeDark);
  themeToggle.title = isDark ? dictionary.themeLight : dictionary.themeDark;
  menuButton.setAttribute("aria-label", menuButton.getAttribute("aria-expanded") === "true" ? dictionary.menuClose : dictionary.menuOpen);
  contactDialogClose.setAttribute("aria-label", dictionary.formClose);
  document.querySelectorAll("[data-open-contact]").forEach((button) => button.setAttribute("aria-label", dictionary.formOpen));
  languageButton.setAttribute("aria-label", `${dictionary.languageLabel ?? translations.en.languageLabel}: ${languageCurrent.textContent}`);
}

function setTheme(theme) {
  const nextTheme = theme === "light" ? "light" : "dark";
  html.dataset.theme = nextTheme;
  safeStorageSet("am-theme", nextTheme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", nextTheme === "dark" ? "#070807" : "#f4f5f2");
  updateControlLabels();
}

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  mobileMenu.hidden = true;
  document.body.classList.remove("menu-open");
  updateControlLabels();
}

function openMenu() {
  menuButton.setAttribute("aria-expanded", "true");
  mobileMenu.hidden = false;
  document.body.classList.add("menu-open");
  updateControlLabels();
}

function closeLanguageMenu({ restoreFocus = false } = {}) {
  languageButton.setAttribute("aria-expanded", "false");
  languageMenu.hidden = true;
  if (restoreFocus) languageButton.focus();
}

function openLanguageMenu() {
  closeMenu();
  languageButton.setAttribute("aria-expanded", "true");
  languageMenu.hidden = false;
  const activeOption = languageOptions.find((option) => option.classList.contains("is-active"));
  requestAnimationFrame(() => activeOption?.focus());
}

function toggleLanguageMenu() {
  const isOpen = languageButton.getAttribute("aria-expanded") === "true";
  isOpen ? closeLanguageMenu() : openLanguageMenu();
}

function openContactDialog(trigger) {
  lastFocusedElement = trigger || document.activeElement;
  if (!formPending) {
    formStatus.textContent = "";
    formStatus.className = "form-status";
    formFallback.hidden = true;
  }
  document.body.classList.add("dialog-open");

  if (typeof contactDialog.showModal === "function") {
    contactDialog.showModal();
  } else {
    contactDialog.setAttribute("open", "");
  }

  requestAnimationFrame(() => contactForm.querySelector("input[required]")?.focus());
}

function closeContactDialog() {
  if (typeof contactDialog.close === "function" && contactDialog.open) {
    contactDialog.close();
  } else {
    contactDialog.removeAttribute("open");
  }
  document.body.classList.remove("dialog-open");
  lastFocusedElement?.focus?.();
}

function setFormStatus(message, type = "") {
  formStatus.textContent = message;
  formStatus.className = `form-status${type ? ` is-${type}` : ""}`;
}

function validateForm() {
  const fields = [...contactForm.querySelectorAll("input[required], select[required], textarea[required]")];
  fields.forEach((field) => field.setAttribute("aria-invalid", field.validity.valid ? "false" : "true"));
  return contactForm.checkValidity();
}

themeToggle.addEventListener("click", () => {
  closeLanguageMenu();
  setTheme(html.dataset.theme === "dark" ? "light" : "dark");
});

languageButton.addEventListener("click", toggleLanguageMenu);

languageOptions.forEach((option) => {
  option.addEventListener("click", () => {
    applyLanguage(option.dataset.language, true);
    closeLanguageMenu({ restoreFocus: true });
  });
});

languageMenu.addEventListener("keydown", (event) => {
  const currentIndex = languageOptions.indexOf(document.activeElement);
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (currentIndex + direction + languageOptions.length) % languageOptions.length;
    languageOptions[nextIndex].focus();
  }
  if (event.key === "Home") {
    event.preventDefault();
    languageOptions[0].focus();
  }
  if (event.key === "End") {
    event.preventDefault();
    languageOptions.at(-1).focus();
  }
  if (event.key === "Escape") {
    event.preventDefault();
    closeLanguageMenu({ restoreFocus: true });
  }
});

menuButton.addEventListener("click", () => {
  closeLanguageMenu();
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  expanded ? closeMenu() : openMenu();
});

mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

document.querySelectorAll("[data-open-contact]").forEach((button) => {
  button.addEventListener("click", () => openContactDialog(button));
});

contactDialogClose.addEventListener("click", closeContactDialog);
contactCancel.addEventListener("click", closeContactDialog);
contactDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeContactDialog();
});
contactDialog.addEventListener("click", (event) => {
  if (event.target === contactDialog) closeContactDialog();
});
contactDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
});

contactForm.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
  field.addEventListener("change", () => field.removeAttribute("aria-invalid"));
});

function prepareGmailFallback(payload) {
  const body = [
    `First name: ${payload.first_name}`,
    `Last name: ${payload.last_name}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Reason: ${payload.reason}`,
    "", payload.message
  ].join("\n");
  const params = new URLSearchParams({
    view: "cm", fs: "1", to: "amdevelopersgroup@gmail.com",
    su: "Project request from AM Developers website", body
  });
  formFallbackLink.href = `https://mail.google.com/mail/?${params}`;
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (formPending) return;
  const dictionary = getDictionary();

  if (!validateForm()) {
    setFormStatus(dictionary.formInvalid, "error");
    contactForm.reportValidity();
    return;
  }

  const payload = Object.fromEntries(new FormData(contactForm).entries());
  // Do not focus or submit an autofilled bot-trap field.
  if (payload._honey) return;
  prepareGmailFallback(payload);
  formFallback.hidden = true;

  if (!/^https?:$/.test(window.location.protocol)) {
    setFormStatus(dictionary.formLocal, "error");
    formFallback.hidden = false;
    return;
  }

  formPending = true;
  formSubmit.disabled = true;
  formSubmit.querySelector("span").textContent = dictionary.sending;
  contactForm.setAttribute("aria-busy", "true");
  setFormStatus("");
  payload.locale = document.documentElement.lang;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const endpoint = new URL(contactForm.action, window.location.href);
    const response = await fetch(endpoint.href, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
      credentials: "omit",
      signal: controller.signal
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.success !== true) {
      const error = new Error("FORM_SUBMISSION_UNCONFIRMED");
      error.code = response.status === 429 ? "RATE_LIMITED" : result?.code === "INVALID_FIELDS" ? "INVALID_FIELDS" : result?.code === "EMAIL_TIMEOUT" ? "EMAIL_TIMEOUT" : "UNAVAILABLE";
      throw error;
    }

    setFormStatus(getDictionary().formSuccess, "success");
    contactForm.reset();
    contactForm.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  } catch (error) {
    console.warn("Contact form:", error.name === "AbortError" ? "TIMEOUT" : error.code || "UNAVAILABLE");
    const currentDictionary = getDictionary();
    const message = error.name === "AbortError" || error.code === "EMAIL_TIMEOUT" ? currentDictionary.formTimeout
      : error.code === "RATE_LIMITED" ? currentDictionary.formRateLimit
      : error.code === "INVALID_FIELDS" ? currentDictionary.formInvalid
      : currentDictionary.formUnavailable;
    setFormStatus(message, "error");
    formFallback.hidden = false;
  } finally {
    clearTimeout(timeout);
    formPending = false;
    formSubmit.disabled = false;
    contactForm.removeAttribute("aria-busy");
    formSubmit.querySelector("span").textContent = getDictionary().submitRequest;
  }
});

document.addEventListener("click", (event) => {
  if (!mobileMenu.hidden && !mobileMenu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  if (!languageMenu.hidden && !languagePicker.contains(event.target)) closeLanguageMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!languageMenu.hidden) {
    closeLanguageMenu({ restoreFocus: true });
    return;
  }
  if (!contactDialog.open) closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1000) closeMenu();
  closeLanguageMenu();
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
}, { passive: true });

const revealElements = [...document.querySelectorAll(".reveal")];

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px" });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const sections = [...document.querySelectorAll("main section[id]")];
const desktopLinks = [...document.querySelectorAll(".desktop-nav .nav-link")];

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    desktopLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`));
  }, { threshold: [0.25, 0.5, 0.7], rootMargin: "-25% 0px -55%" });

  sections.forEach((section) => sectionObserver.observe(section));
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    closeMenu();
    target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", link.getAttribute("href"));
  });
});

year.textContent = new Date().getFullYear();
setTheme(html.dataset.theme);
applyLanguage(getLanguage());
header.classList.toggle("is-scrolled", window.scrollY > 20);
