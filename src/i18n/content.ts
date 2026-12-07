export const slugs = ['mission', 'ecosystem', 'security', 'roadmap', 'release', 'news', 'contact'] as const;
export type PageSlug = typeof slugs[number];
export type Lang = 'ru' | 'en';

type Section = { heading: string; body: string; items?: string[] };
type PageContent = { title: string; description: string; intro: string; sections: Section[] };

export const ui = {
  ru: { home: 'Главная', mission: 'Миссия', ecosystem: 'Экосистема', security: 'Безопасность', roadmap: 'Дорожная карта', release: 'Выпуск', news: 'Новости', contact: 'Контакты', explore: 'Исследовать KRYPTON', language: 'Язык', footer: 'Информация о проекте и его развитии.' },
  en: { home: 'Home', mission: 'Mission', ecosystem: 'Ecosystem', security: 'Security', roadmap: 'Roadmap', release: 'Release', news: 'News', contact: 'Contact', explore: 'Explore KRYPTON', language: 'Language', footer: 'Information about the project and its development.' }
} satisfies Record<Lang, Record<string, string>>;

export const content: Record<Lang, Record<PageSlug, PageContent>> = {
  ru: {
    mission: { title: 'Наша миссия', description: 'Миссия и принципы проекта KRYPTON.', intro: 'Создавать цифровую экосистему, в которой приватность, безопасность и контроль пользователя учитываются с самого начала проектирования.', sections: [
      { heading: 'Наши принципы', body: 'Технологии должны помогать людям управлять собственным цифровым взаимодействием.', items: ['Приватность с самого начала проектирования', 'Безопасность на уровне архитектуры', 'Контроль пользователя над данными', 'Постепенное внедрение без принудительной миграции', 'Прозрачность разработки и ограничений'] }
    ] },
    ecosystem: { title: 'Экосистема', description: 'Направления и модульная архитектура KRYPTON.', intro: 'KRYPTON проектируется как модульная экосистема, отдельные направления которой должны приносить самостоятельную пользу.', sections: [
      { heading: 'KRYPTON SOLO', body: 'Самостоятельное направление, которое должно предоставлять ценность без обязательного отказа от других платформ.' },
      { heading: 'KRYPTON BRIDGE', body: 'Модульные интеграции через официальные API, открытые стандарты и разрешённый обмен данными.' },
      { heading: 'KRYPTON WORLDS', body: 'Концепция отдельных цифровых пространств для проектов, взаимодействий и разных контекстов.' }
    ] },
    security: { title: 'Безопасность', description: 'Подход KRYPTON к безопасности и приватности.', intro: 'Безопасность должна быть частью архитектуры, а не дополнением после разработки.', sections: [
      { heading: 'AID Encryption', body: 'Название криптографического уровня KRYPTON. Реализация должна опираться на проверенные алгоритмы и протоколы. Расшифровка AID не задаётся.' },
      { heading: 'FORTRESS 24 и Zero Trust', body: 'Архитектурные направления комплексной защиты, проверки доступа и минимальных привилегий.' },
      { heading: 'Privacy by Design', body: 'Минимизация данных, ограничение сроков хранения, псевдонимизация и контроль пользователя.' }
    ] },
    roadmap: { title: 'Дорожная карта', description: 'Этапы и подтверждённый прогресс KRYPTON.', intro: 'Мы стремимся показывать развитие проекта прозрачно: каждый этап должен иметь понятную цель и проверяемый результат.', sections: [
      { heading: 'Как читать статусы', body: 'Статусы разработки публикуются только при наличии подтверждений. Спецификация, реализация, внутреннее тестирование и независимый аудит — разные стадии.' }
    ] },
    release: { title: 'KRYPTON 1.0', description: 'Плановый ориентир выпуска KRYPTON 1.0.', intro: 'Плановая дата полной рабочей версии KRYPTON 1.0 — 6 декабря 2027 года. Это ориентир, а не гарантия выпуска.', sections: [
      { heading: 'Условия выпуска', body: 'Выпуск зависит от готовности обязательных модулей, интеграции, функционального и нагрузочного тестирования, независимого аудита безопасности и устранения критических уязвимостей.' }
    ] },
    news: { title: 'Новости', description: 'Официальные новости и обновления KRYPTON.', intro: 'Здесь будут публиковаться официальные обновления о развитии экосистемы, архитектуре, безопасности и подготовке к выпуску.', sections: [
      { heading: 'Официальные обновления', body: 'Лента новостей будет подключена после реализации и проверки системы публикации. На этой стартовой версии публикации ещё не подключены.' }
    ] },
    contact: { title: 'Контакты', description: 'Связь с командой проекта KRYPTON.', intro: 'Официальные каналы связи будут опубликованы после проверки контактных данных.', sections: [
      { heading: 'Обратная связь', body: 'Форма обратной связи будет добавлена после реализации защищённой серверной обработки. Не отправляйте конфиденциальную информацию через неподключённые формы.' }
    ] }
  },
  en: {
    mission: { title: 'Our Mission', description: 'The mission and principles of KRYPTON.', intro: 'To build a digital ecosystem where privacy, security and user control are considered from the beginning of the design process.', sections: [
      { heading: 'Our Principles', body: 'Technology should help people manage their own digital interactions.', items: ['Privacy from the beginning of the design process', 'Security built into the architecture', 'User control over data', 'Gradual adoption without forced migration', 'Transparency about development and limitations'] }
    ] },
    ecosystem: { title: 'The Ecosystem', description: 'KRYPTON directions and modular architecture.', intro: 'KRYPTON is being designed as a modular ecosystem whose individual directions should provide standalone value.', sections: [
      { heading: 'KRYPTON SOLO', body: 'A standalone direction intended to provide value without requiring users to abandon other platforms.' },
      { heading: 'KRYPTON BRIDGE', body: 'Modular integrations through official APIs, open standards and authorized data exchange.' },
      { heading: 'KRYPTON WORLDS', body: 'A concept for separate digital spaces dedicated to projects, interactions and different contexts.' }
    ] },
    security: { title: 'Security', description: 'KRYPTON approach to security and privacy.', intro: 'Security should be part of the architecture, not an afterthought.', sections: [
      { heading: 'AID Encryption', body: 'The name of KRYPTON’s cryptographic layer. Its implementation is intended to rely on established algorithms and protocols. No expansion of AID is defined.' },
      { heading: 'FORTRESS 24 and Zero Trust', body: 'Architectural directions for comprehensive protection, access verification and least privilege.' },
      { heading: 'Privacy by Design', body: 'Data minimization, limited retention, pseudonymization and user control.' }
    ] },
    roadmap: { title: 'Roadmap', description: 'KRYPTON milestones and verified progress.', intro: 'We aim to communicate development transparently: every milestone should have a clear objective and verifiable result.', sections: [
      { heading: 'Understanding Statuses', body: 'Development statuses are published only when supported by evidence. Specification, implementation, internal testing and independent audit are different stages.' }
    ] },
    release: { title: 'KRYPTON 1.0', description: 'Planned target for the KRYPTON 1.0 release.', intro: 'The planned target date for the full KRYPTON 1.0 release is 6 December 2027. This is a target, not a guarantee.', sections: [
      { heading: 'Release Requirements', body: 'Release depends on completion of required modules, integration, functional and load testing, independent security audit and remediation of critical vulnerabilities.' }
    ] },
    news: { title: 'News', description: 'Official KRYPTON news and updates.', intro: 'Official updates about ecosystem development, architecture, security and release preparation will be published here.', sections: [
      { heading: 'Official Updates', body: 'The news feed will be connected after the publishing system has been implemented and verified. Publishing is not yet enabled in this starter version.' }
    ] },
    contact: { title: 'Contact', description: 'Contact the KRYPTON project team.', intro: 'Official communication channels will be published after contact details have been verified.', sections: [
      { heading: 'Feedback', body: 'A contact form will be added after secure server-side processing is implemented. Do not submit confidential information through forms that are not yet connected.' }
    ] }
  }
};

export const navItems: { slug: PageSlug; key: keyof typeof ui.ru }[] = [
  { slug: 'mission', key: 'mission' }, { slug: 'ecosystem', key: 'ecosystem' },
  { slug: 'security', key: 'security' }, { slug: 'roadmap', key: 'roadmap' },
  { slug: 'release', key: 'release' }, { slug: 'news', key: 'news' }, { slug: 'contact', key: 'contact' }
];
