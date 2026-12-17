"use strict";

const translations = {
  en: {
    languageLabel: "Language",
    primaryNavigation: "Primary navigation",
    mobileNavigation: "Mobile navigation",
    brandHome: "AM Developers home",
    brandLogo: "AM Developers logo",
    gmailOpen: "Open Gmail and write to AM Developers",
    eyebrow: "Websites for small businesses",
    openProject7: "Open Pareto Group logistics website demo",
    previewProject7: "Pareto Group logistics website demo — project preview",
    openProject6: "Open Aura Finance Group demo",
    previewProject6: "Aura Finance Group demo — project preview",
    openProject5: "Open Günay Amirli website",
    previewProject5: "Günay Amirli website — project preview",
    openProject4: "Open Gold Dental website demo",
    previewProject4: "Gold Dental website demo — project preview",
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

    metaTitle: "AM Developers — Websites for Small Businesses",
    metaDescription: "AM Developers designs and builds websites for small businesses that turn visitors into calls, bookings and quote requests. Mobile-first, fast and easy to update.",
    skip: "Skip to content",
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navContact: "Contact",
    heroIntro: "Hello, we are",
    heroSubtitle: "Web design & development studio",
    heroCopy: "We build websites that turn visitors into calls, bookings and quote requests. Designed from scratch, fast on every phone and easy to update.",
    viewProjects: "See our work",
    contactUs: "Contact Us",
    aboutTitle: "About Us",
    aboutLead: "You work directly with the people who build your website. No middlemen and no ready-made templates.",
    aboutCopy: "Before we start, we agree on scope, price and timeline. You get regular updates, see progress as it happens and approve each stage.",
    timeManagement: "Mobile-first design",
    adaptability: "Booking & quote forms",
    problemSolving: "SEO-ready from day one",
    creativity: "Clear deadlines & updates",
    projectsTitle: "Our Projects",
    projectsHint: "Websites for real businesses and specialists.",
    project4Title: "Gold Dental",
    project4Copy: "A concept website for a dental clinic: bilingual, with service details, pricing and an appointment request form.",
    addProjectImage: "Add project image",
    viewProject: "View Project",
    contactTitle: "Contact Us",
    emailLabel: "Email:",
    sendEmail: "Write in Gmail",
    formTitle: "Tell us about your project",
    formIntro: "Tell us a little about your business. We'll reply with a short plan and a quote.",
    firstNameLabel: "First name",
    lastNameLabel: "Last name",
    phoneLabel: "Phone number",
    clientEmailLabel: "Email",
    reasonLabel: "Reason for contacting us",
    questionLabel: "Question or project details",
    firstNamePlaceholder: "Your first name",
    lastNamePlaceholder: "Your last name",
    phonePlaceholder: "+44 7700 900000",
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
    languageChanged: "Language changed",
    getQuote: "Get a free quote",
    navProcess: "Process",
    navPricing: "Pricing",
    resultLabel: "What the client valued",
    project7Result: "The original design we created, the website copy we wrote and the images we chose.",
    project6Result: "Their design mockup brought to life pixel-perfect, our speed, and how responsibly we handled the project.",
    project5Result: "The custom design, the website copy we wrote and the images we chose.",
    conceptBadge: "Concept",
    processTitle: "How we work",
    processHint: "From the first message to launch, usually in 1–3 weeks.",
    step1Title: "Free call",
    step1Copy: "We learn about your business, your customers and what the website needs to do.",
    step2Title: "Plan & quote",
    step2Copy: "You get a clear plan, a price and a timeline before any work starts.",
    step3Title: "Design & build",
    step3Copy: "We design and build your site and share progress so you can give feedback along the way.",
    step4Title: "Launch & support",
    step4Copy: "We connect your domain, test on every device and help you after launch.",
    pricingTitle: "Packages",
    pricingHint: "Every business is different. These are starting prices; the final price is agreed after a short call.",
    plan1Desc: "A one-page website or landing page",
    plan1F1: "Mobile-first design",
    plan1F2: "Contact or quote form",
    plan1F3: "Basic SEO setup",
    plan2Desc: "Up to 5 pages for a growing business",
    plan2F1: "Everything in Starter",
    plan2F2: "Google Maps & analytics",
    plan2F3: "Booking or quote request form",
    plan3Desc: "Up to 10 pages with online booking",
    plan3F1: "Everything in Business",
    plan3F2: "Online booking with calendar",
    plan3F3: "Two languages & 30 days of support",
    priceFrom: "from",
    popular: "Most popular",
    contactCopy: "Tell us about your business and we'll reply with a short plan and a quote."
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

    metaTitle: "AM Developers — сайты для малого бизнеса",
    metaDescription: "AM Developers создаёт сайты для малого бизнеса, которые превращают посетителей в звонки, записи и заявки. Быстрые, удобные на телефоне и простые в обновлении.",
    skip: "Перейти к содержимому",
    navHome: "Главная",
    navAbout: "О нас",
    navProjects: "Проекты",
    navContact: "Контакты",
    heroIntro: "Здравствуйте, мы —",
    heroSubtitle: "Студия веб-дизайна и разработки",
    heroCopy: "Мы делаем сайты, которые превращают посетителей в звонки, записи и заявки. Дизайн с нуля, быстрая работа на любом телефоне и простое обновление.",
    viewProjects: "Наши работы",
    contactUs: "Связаться с нами",
    aboutTitle: "О нас",
    aboutLead: "Вы общаетесь напрямую с теми, кто делает ваш сайт. Без посредников и готовых шаблонов.",
    aboutCopy: "До начала работы мы согласуем объём, цену и сроки. Вы получаете регулярные обновления, видите прогресс и утверждаете каждый этап.",
    timeManagement: "Дизайн для телефона в первую очередь",
    adaptability: "Формы записи и заявок",
    problemSolving: "Готовность к SEO с первого дня",
    creativity: "Понятные сроки и отчёты",
    projectsTitle: "Наши проекты",
    projectsHint: "Сайты для реальных компаний и специалистов.",
    project4Title: "Gold Dental",
    project4Copy: "Концепт сайта стоматологической клиники: две языковые версии, описания услуг, цены и форма записи на приём.",
    addProjectImage: "Добавьте изображение проекта",
    viewProject: "Открыть проект",
    contactTitle: "Свяжитесь с нами",
    emailLabel: "Почта:",
    sendEmail: "Написать в Gmail",
    formTitle: "Расскажите о вашем проекте",
    formIntro: "Расскажите немного о вашем бизнесе. Мы ответим с коротким планом и стоимостью.",
    firstNameLabel: "Имя",
    lastNameLabel: "Фамилия",
    phoneLabel: "Номер телефона",
    clientEmailLabel: "Электронная почта",
    reasonLabel: "Причина обращения",
    questionLabel: "Вопрос или описание проекта",
    firstNamePlaceholder: "Ваше имя",
    lastNamePlaceholder: "Ваша фамилия",
    phonePlaceholder: "+44 7700 900000",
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
    languageChanged: "Язык изменён",
    eyebrow: "Сайты для малого бизнеса",
    getQuote: "Узнать стоимость",
    navProcess: "Процесс",
    navPricing: "Цены",
    resultLabel: "Что понравилось клиенту",
    project7Result: "Оригинальный дизайн, который мы придумали, тексты для сайта и подбор изображений.",
    project6Result: "Точное воплощение их макета, скорость работы и ответственный подход к проекту.",
    project5Result: "Индивидуальный дизайн, тексты для сайта и подбор изображений.",
    conceptBadge: "Концепт",
    processTitle: "Как мы работаем",
    processHint: "От первого сообщения до запуска — обычно 1–3 недели.",
    step1Title: "Бесплатный звонок",
    step1Copy: "Узнаём о вашем бизнесе, клиентах и задачах сайта.",
    step2Title: "План и стоимость",
    step2Copy: "До начала работы вы получаете понятный план, цену и сроки.",
    step3Title: "Дизайн и разработка",
    step3Copy: "Создаём сайт и показываем прогресс, чтобы вы могли вносить правки по ходу.",
    step4Title: "Запуск и поддержка",
    step4Copy: "Подключаем домен, проверяем на всех устройствах и помогаем после запуска.",
    pricingTitle: "Пакеты",
    pricingHint: "Каждый бизнес уникален. Это стартовые цены, итоговую стоимость согласуем после короткого звонка.",
    plan1Desc: "Одностраничный сайт или лендинг",
    plan1F1: "Дизайн под телефоны",
    plan1F2: "Форма связи или заявки",
    plan1F3: "Базовая настройка SEO",
    plan2Desc: "До 5 страниц для растущего бизнеса",
    plan2F1: "Всё из пакета Starter",
    plan2F2: "Google Maps и аналитика",
    plan2F3: "Форма записи или заявки",
    plan3Desc: "До 10 страниц с онлайн-записью",
    plan3F1: "Всё из пакета Business",
    plan3F2: "Онлайн-запись с календарём",
    plan3F3: "Два языка и 30 дней поддержки",
    priceFrom: "от",
    popular: "Популярный выбор",
    contactCopy: "Расскажите о вашем бизнесе, и мы ответим с коротким планом и стоимостью."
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

    metaTitle: "AM Developers — 小型企业网站",
    metaDescription: "AM Developers 为小型企业设计和开发网站，把访客转化为来电、预约和询价。移动优先，加载快速，易于更新。",
    skip: "跳到主要内容",
    navHome: "首页",
    navAbout: "关于我们",
    navProjects: "项目",
    navContact: "联系方式",
    heroIntro: "你好，我们是",
    heroSubtitle: "网页设计与开发工作室",
    heroCopy: "我们打造能把访客转化为来电、预约和询价的网站。从零设计，在任何手机上都快速流畅，并且易于更新。",
    viewProjects: "查看作品",
    contactUs: "联系我们",
    aboutTitle: "关于我们",
    aboutLead: "您直接与为您建站的团队沟通。没有中间商，也不使用现成模板。",
    aboutCopy: "开始之前，我们会确定工作范围、价格和时间。您会定期收到进度更新，并确认每个阶段。",
    timeManagement: "移动优先设计",
    adaptability: "预约与询价表单",
    problemSolving: "从第一天起支持 SEO",
    creativity: "明确的工期与进度汇报",
    projectsTitle: "我们的项目",
    projectsHint: "为真实企业和专业人士打造的网站。",
    project4Title: "Gold Dental",
    project4Copy: "牙科诊所概念网站：双语版本，包含服务介绍、价格和预约申请表单。",
    addProjectImage: "添加项目图片",
    viewProject: "查看项目",
    contactTitle: "联系我们",
    emailLabel: "邮箱：",
    sendEmail: "在 Gmail 中写信",
    formTitle: "介绍您的项目",
    formIntro: "请简单介绍一下您的业务。我们会回复简要方案和报价。",
    firstNameLabel: "名字",
    lastNameLabel: "姓氏",
    phoneLabel: "电话号码",
    clientEmailLabel: "电子邮箱",
    reasonLabel: "联系原因",
    questionLabel: "问题或项目详情",
    firstNamePlaceholder: "您的名字",
    lastNamePlaceholder: "您的姓氏",
    phonePlaceholder: "+44 7700 900000",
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
    languageChanged: "语言已切换",
    eyebrow: "小型企业网站",
    getQuote: "免费获取报价",
    navProcess: "流程",
    navPricing: "价格",
    resultLabel: "客户认可的方面",
    project7Result: "我们原创的设计、为网站撰写的文案以及图片的挑选。",
    project6Result: "精准还原他们的设计稿、我们的工作速度，以及负责任的态度。",
    project5Result: "定制设计、为网站撰写的文案以及图片的挑选。",
    conceptBadge: "概念作品",
    processTitle: "合作流程",
    processHint: "从第一条消息到上线，通常需要 1–3 周。",
    step1Title: "免费沟通",
    step1Copy: "了解您的业务、客户以及网站需要实现的目标。",
    step2Title: "方案与报价",
    step2Copy: "开工前，您会收到清晰的方案、价格和时间表。",
    step3Title: "设计与开发",
    step3Copy: "我们设计并开发网站，同步进度，方便您随时反馈。",
    step4Title: "上线与支持",
    step4Copy: "我们连接域名，在各种设备上测试，并在上线后提供帮助。",
    pricingTitle: "套餐",
    pricingHint: "每个企业都不同。以下为起步价，最终价格在简短沟通后确定。",
    plan1Desc: "单页网站或落地页",
    plan1F1: "移动优先设计",
    plan1F2: "联系或询价表单",
    plan1F3: "基础 SEO 设置",
    plan2Desc: "最多 5 个页面，适合成长中的企业",
    plan2F1: "包含 Starter 全部内容",
    plan2F2: "Google 地图与数据分析",
    plan2F3: "预约或询价表单",
    plan3Desc: "最多 10 个页面，含在线预约",
    plan3F1: "包含 Business 全部内容",
    plan3F2: "带日历的在线预约",
    plan3F3: "双语版本及 30 天售后支持",
    priceFrom: "起",
    popular: "最受欢迎",
    contactCopy: "告诉我们您的业务情况，我们会回复简要方案和报价。"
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
    "metaTitle": "AM Developers — مواقع للشركات الصغيرة",
    "metaDescription": "تصمّم AM Developers وتطوّر مواقع للشركات الصغيرة تحوّل الزوار إلى مكالمات وحجوزات وطلبات عروض أسعار. سريعة، ومريحة على الهاتف، وسهلة التحديث.",
    "skip": "الانتقال إلى المحتوى",
    "navHome": "الرئيسية",
    "navAbout": "من نحن",
    "navProjects": "مشاريعنا",
    "navContact": "تواصلوا معنا",
    "heroIntro": "مرحبًا، نحن",
    "heroSubtitle": "استوديو تصميم وتطوير المواقع",
    "heroCopy": "نصنع مواقع تحوّل الزوار إلى مكالمات وحجوزات وطلبات عروض أسعار. تصميم من الصفر، وسرعة على أي هاتف، وتحديث سهل.",
    "viewProjects": "شاهد أعمالنا",
    "contactUs": "تواصلوا معنا",
    "aboutTitle": "من نحن",
    "aboutLead": "تتعامل مباشرة مع من يبني موقعك. بلا وسطاء وبلا قوالب جاهزة.",
    "aboutCopy": "قبل البدء نتّفق على نطاق العمل والسعر والمدة. تصلك تحديثات منتظمة، وتتابع التقدّم وتوافق على كل مرحلة.",
    "timeManagement": "تصميم يبدأ من الهاتف",
    "adaptability": "نماذج الحجز وطلب الأسعار",
    "problemSolving": "جاهزية لمحركات البحث منذ اليوم الأول",
    "creativity": "مواعيد واضحة وتحديثات منتظمة",
    "projectsTitle": "مشاريعنا",
    "projectsHint": "مواقع لشركات ومتخصصين حقيقيين.",
    "project4Title": "Gold Dental",
    "project4Copy": "موقع مفاهيمي لعيادة أسنان: بلغتين، مع تفاصيل الخدمات والأسعار ونموذج لطلب موعد.",
    "addProjectImage": "إضافة صورة للمشروع",
    "viewProject": "عرض المشروع",
    "contactTitle": "تواصلوا معنا",
    "emailLabel": "البريد الإلكتروني:",
    "sendEmail": "مراسلتنا عبر Gmail",
    "formTitle": "أخبرونا عن مشروعكم",
    "formIntro": "أخبرنا قليلًا عن نشاطك. سنرد عليك بخطة قصيرة وعرض سعر.",
    "firstNameLabel": "الاسم الأول",
    "lastNameLabel": "اسم العائلة",
    "phoneLabel": "رقم الهاتف",
    "clientEmailLabel": "البريد الإلكتروني",
    "reasonLabel": "سبب التواصل",
    "questionLabel": "السؤال أو تفاصيل المشروع",
    "firstNamePlaceholder": "الاسم الأول",
    "lastNamePlaceholder": "اسم العائلة",
    "phonePlaceholder": "+44 7700 900000",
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
    "eyebrow": "مواقع للشركات الصغيرة",
    "openProject7": "فتح النسخة التجريبية لموقع Pareto Group — موقع للخدمات اللوجستية",
    "previewProject7": "معاينة مشروع Pareto Group — موقع للخدمات اللوجستية",
    "openProject6": "فتح النسخة التجريبية لموقع Aura Finance Group",
    "previewProject6": "معاينة مشروع Aura Finance Group",
    "openProject5": "فتح مشروع Günay Amirli — موقع طبي",
    "previewProject5": "معاينة مشروع Günay Amirli — موقع طبي",
    "openProject4": "فتح النسخة التجريبية لموقع Gold Dental",
    "previewProject4": "معاينة مشروع Gold Dental",
    "getQuote": "احصل على عرض سعر مجاني",
    "navProcess": "طريقة العمل",
    "navPricing": "الأسعار",
    "resultLabel": "ما أعجب العميل",
    "project7Result": "التصميم الأصلي الذي ابتكرناه، ونصوص الموقع التي كتبناها، واختيار الصور.",
    "project6Result": "تنفيذ تصميمهم بدقة تامة، وسرعة العمل، والتعامل المسؤول مع المشروع.",
    "project5Result": "التصميم المخصّص، ونصوص الموقع التي كتبناها، واختيار الصور.",
    "conceptBadge": "تصميم مفاهيمي",
    "processTitle": "كيف نعمل",
    "processHint": "من أول رسالة حتى الإطلاق، عادةً خلال 1–3 أسابيع.",
    "step1Title": "مكالمة مجانية",
    "step1Copy": "نتعرّف على نشاطك وعملائك وما يجب أن يحققه الموقع.",
    "step2Title": "الخطة والسعر",
    "step2Copy": "تحصل على خطة واضحة وسعر وجدول زمني قبل بدء العمل.",
    "step3Title": "التصميم والتطوير",
    "step3Copy": "نصمّم الموقع ونبنيه ونشاركك التقدّم لتبدي ملاحظاتك أولًا بأول.",
    "step4Title": "الإطلاق والدعم",
    "step4Copy": "نربط النطاق، ونختبر على كل الأجهزة، ونساعدك بعد الإطلاق.",
    "pricingTitle": "الباقات",
    "pricingHint": "كل نشاط مختلف. هذه أسعار تبدأ منها، والسعر النهائي يُتّفق عليه بعد مكالمة قصيرة.",
    "plan1Desc": "موقع من صفحة واحدة أو صفحة هبوط",
    "plan1F1": "تصميم يبدأ من الهاتف",
    "plan1F2": "نموذج تواصل أو طلب سعر",
    "plan1F3": "إعداد أساسي لمحركات البحث",
    "plan2Desc": "حتى 5 صفحات لنشاط في نمو",
    "plan2F1": "كل ما في باقة Starter",
    "plan2F2": "خرائط Google والتحليلات",
    "plan2F3": "نموذج حجز أو طلب سعر",
    "plan3Desc": "حتى 10 صفحات مع حجز إلكتروني",
    "plan3F1": "كل ما في باقة Business",
    "plan3F2": "حجز إلكتروني مع تقويم",
    "plan3F3": "لغتان و30 يومًا من الدعم",
    "priceFrom": "من",
    "popular": "الأكثر طلبًا",
    "contactCopy": "أخبرنا عن نشاطك وسنرد عليك بخطة قصيرة وعرض سعر."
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
