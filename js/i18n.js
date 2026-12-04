/* Двомовність: EN (типово) та UK.
   Перемикач у шапці зберігає вибір у localStorage. */
(function () {
  var STORAGE = 'portfolio-lang';
  var DEFAULT = 'en';

  var I18N = {
    en: {
      'index.h1': 'Welcome',
      'index.p1': 'I’m Bohdan Makalish, a cadet of the 2024 intake at Institute No. 4 for Information-Analytical Support and Cybersecurity of the National Police of Ukraine.',
      'index.p2': 'I want to work in Blue Team, detection and response in a SOC, with a focus on threat intelligence (CTI).',
      'index.more': 'Detailed about me',
      'skip': 'Skip to content',
      'menu': 'Menu',
      'nav.about': 'Welcome',
      'nav.profiles': 'Profiles',
      'doc.profiles': 'Profiles, makal1ster',
      'profiles.title': 'Profiles',
      'profiles.intro': 'Everywhere my work is tracked, badges, boxes, certificates and code.',

      'nav.sem2': 'Semester 2',
      'nav.sem3': 'Semester 3',
      'nav.sem4': 'Semester 4',
      'nav.sem5': 'Semester 5',
      'tab.badges': 'Badges',
      'tab.certs': 'Certificates',
      'tab.ctf': 'CTF',
      'pager.prev': 'Previous',
      'pager.next': 'Next',
      'pager.sem2': 'Semester 2',
      'pager.sem3': 'Semester 3',
      'pager.sem4': 'Semester 4',
      'pager.sem5': 'Semester 5',
      'footer.left': '© 2026 · makal1ster',
      'footer.right': 'Academic achievements portfolio',

      'doc.index': 'makal1ster, About',
      'doc.sem2': 'Year 1. Semester 2, makal1ster',
      'doc.sem3': 'Year 2. Semester 3, makal1ster',
      'doc.sem4': 'Year 2. Semester 4, makal1ster',
      'doc.sem5': 'Year 3. Semester 5, makal1ster',

      'hero.eyebrow': '// portfolio',
      'hero.title': 'Bohdan, cybersecurity portfolio',
      'hero.sub': 'Blue team, SOC and cyber threat intelligence, with the offensive practice to back it up.',
      'hero.btn1': 'Semesters',
      'hero.btn2': 'About me',
      'sem.sec.title': 'Semesters',
      'sem2.meta': 'Spring 2025, Year 1',
      'sem2.desc': 'Python, AI basics, cybersecurity and OSINT.',
      'sem2.count': '6 certificates',
      'sem3.meta': 'Autumn 2025, Year 2',
      'sem3.desc': 'Linux, defensive practice and the first OSINT quests.',
      'sem3.count': '6 certificates, 1 badge',
      'sem4.meta': 'Spring 2026, Year 2',
      'sem4.desc': 'Traffic analysis, compliance and two first places.',
      'sem4.count': '15 certificates, 2 badges',
      'sem5.meta': 'Autumn 2026, Year 3',
      'sem5.desc': 'Cisco, Google AI and HackTheBox practice.',
      'sem5.count': '17 certificates, 28 badges, 22 boxes',
      'about.title': 'About me',
      'about.p1': 'I study Cybersecurity and Information Protection at Kharkiv National University of Internal Affairs, Institute No. 4, Department of Cybercrime Counteraction.',
      'about.p2': 'I am heading into blue team: detection and response in a SOC, with a focus on cyber threat intelligence, tracking actors, their infrastructure and TTPs, and turning that into detection logic. Hands-on practice comes from HackTheBox, CTF events and international OSINT competitions.',
      'stat.certs': 'certificates',
      'stat.badges': 'badges',
      'stat.boxes': 'HTB boxes',
      'stat.ctf': 'OSINT events',

      'sem2.h1': 'Year 1. Semester 2',
      'sem3.h1': 'Year 2. Semester 3',
      'sem4.h1': 'Year 2. Semester 4',
      'sem5.h1': 'Year 3. Semester 5',
      'contact.title': 'Contact',
      'contact.htb': 'HackTheBox',
      'contact.email': 'Email',
      'contact.telegram': 'Telegram',
      'contact.github': 'GitHub',

      'sem2.title': 'Foundations: Python, security and OSINT',
      'sem2.intro': 'Python data structures, the fundamentals of AI and cybersecurity, and OSINT, the base everything else builds on.',

      'sem3.title': 'Linux, defensive practice and first OSINT quests',
      'sem3.intro': 'Linux kernel basics, defensive practice with EC-Council and EUAM, and the first OSINT quest-competitions.',

      'sem4.title': 'Traffic analysis, compliance and competition wins',
      'sem4.intro': 'Traffic analysis, security compliance, critical infrastructure protection, and two first places in international OSINT competitions.',

      'sem5.title': 'Specialisation: Cisco, Google AI and HackTheBox',
      'sem5.intro': 'Offensive security in practice: Cisco networking and security, Google AI, and HackTheBox machines and challenges.'
    },

    uk: {
      'index.h1': 'Вітаю',
      'index.p1': 'Я Макаліш Богдан, курсант 2024 року набору навчально-наукового інституту №4 (підготовки фахівців з інформаційно-аналітичного забезпечення та кібербезпеки Національної поліції України).',
      'index.p2': 'Прагну працювати в Blue Team, виявлення й реагування в SOC, з фокусом на розвідку загроз (CTI).',
      'index.more': 'Детальніше про мене',
      'skip': 'Перейти до змісту',
      'menu': 'Меню',
      'nav.about': 'Вітаю',
      'nav.profiles': 'Профілі',
      'doc.profiles': 'Профілі, makal1ster',
      'profiles.title': 'Профілі',
      'profiles.intro': 'Усі місця, де видно мою роботу, бейджі, машини, сертифікати й код.',

      'nav.sem2': 'Семестр 2',
      'nav.sem3': 'Семестр 3',
      'nav.sem4': 'Семестр 4',
      'nav.sem5': 'Семестр 5',
      'tab.badges': 'Бейджі',
      'tab.certs': 'Сертифікати',
      'tab.ctf': 'CTF',
      'pager.prev': 'Попередній',
      'pager.next': 'Наступний',
      'pager.sem2': 'Семестр 2',
      'pager.sem3': 'Семестр 3',
      'pager.sem4': 'Семестр 4',
      'pager.sem5': 'Семестр 5',
      'footer.left': '© 2026 · makal1ster',
      'footer.right': 'Портфоліо навчальних досягнень',

      'doc.index': 'makal1ster, Про мене',
      'doc.sem2': '1 курс. 2 семестр, makal1ster',
      'doc.sem3': '2 курс. 3 семестр, makal1ster',
      'doc.sem4': '2 курс. 4 семестр, makal1ster',
      'doc.sem5': '3 курс. 5 семестр, makal1ster',

      'hero.eyebrow': '// портфоліо',
      'hero.title': 'Богдан, портфоліо з кібербезпеки',
      'hero.sub': 'Blue team, SOC і кіберрозвідка загроз, плюс наступальна практика, щоб розуміти атаки.',
      'hero.btn1': 'Семестри',
      'hero.btn2': 'Про мене',
      'sem.sec.title': 'Семестри',
      'sem2.meta': 'Весна 2025, 1 курс',
      'sem2.desc': 'Python, основи ШІ, кібербезпека та OSINT.',
      'sem2.count': '6 сертифікатів',
      'sem3.meta': 'Осінь 2025, 2 курс',
      'sem3.desc': 'Linux, захисна практика та перші OSINT-квести.',
      'sem3.count': '6 сертифікатів, 1 бейдж',
      'sem4.meta': 'Весна 2026, 2 курс',
      'sem4.desc': 'Аналіз трафіку, комплаєнс і два перших місця.',
      'sem4.count': '15 сертифікатів, 2 бейджі',
      'sem5.meta': 'Осінь 2026, 3 курс',
      'sem5.desc': 'Cisco, Google AI і практика на HackTheBox.',
      'sem5.count': '17 сертифікатів, 28 бейджів, 22 машини',
      'about.title': 'Про мене',
      'about.p1': 'Навчаюсь на кібербезпеці та захисті інформації в Харківському національному університеті внутрішніх справ, інститут №4, кафедра протидії кіберзлочинності.',
      'about.p2': 'Йду в blue team: виявлення й реагування в SOC, з фокусом на кіберрозвідку загроз, відстеження угруповань, їхньої інфраструктури та TTP, і перетворення цього на логіку детекції. Практика, HackTheBox, CTF-змагання та міжнародні OSINT-квести.',
      'stat.certs': 'сертифікатів',
      'stat.badges': 'бейджів',
      'stat.boxes': 'машин HTB',
      'stat.ctf': 'OSINT-змагань',

      'sem2.h1': '1 курс. 2 семестр',
      'sem3.h1': '2 курс. 3 семестр',
      'sem4.h1': '2 курс. 4 семестр',
      'sem5.h1': '3 курс. 5 семестр',
      'contact.title': 'Контакти',
      'contact.htb': 'HackTheBox',
      'contact.email': 'Email',
      'contact.telegram': 'Telegram',
      'contact.github': 'GitHub',

      'sem2.title': 'Основи: Python, безпека та OSINT',
      'sem2.intro': 'Структури даних Python, основи штучного інтелекту й кібербезпеки та OSINT, база, на якій тримається решта.',

      'sem3.title': 'Linux, захисна практика та перші OSINT-квести',
      'sem3.intro': 'Основи ядра Linux, захисна практика з EC-Council і EUAM та перші OSINT-квести.',

      'sem4.title': 'Аналіз трафіку, комплаєнс і перемоги в конкурсах',
      'sem4.intro': 'Аналіз трафіку, безпековий комплаєнс, захист критичної інфраструктури, і два перших місця в міжнародних OSINT-змаганнях.',

      'sem5.title': 'Спеціалізація: Cisco, Google AI і HackTheBox',
      'sem5.intro': 'Наступальна безпека на практиці: мережі й безпека Cisco, Google AI та машини й челенджі HackTheBox.'
    }
  };

  function apply(lang) {
    var dict = I18N[lang] || I18N[DEFAULT];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.textContent = dict[key];
    });
    var docKey = document.body.getAttribute('data-doc');
    if (docKey && dict[docKey]) document.title = dict[docKey];
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      var on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    try { localStorage.setItem(STORAGE, lang); } catch (e) {}
    // на file:// localStorage ізольований, тому мова переноситься ще й через ?lang=
    document.querySelectorAll('a[href]').forEach(function (a) {
      var raw = a.getAttribute('href');
      if (!raw || /^(https?:|mailto:|tel:|#)/.test(raw)) return;
      if (!/\.html(\?|$)/.test(raw)) return;
      var base = raw.split('#')[0].split('?')[0];
      var hash = raw.indexOf('#') > -1 ? raw.slice(raw.indexOf('#')) : '';
      a.setAttribute('href', base + (lang === DEFAULT ? '' : '?lang=' + lang) + hash);
    });
  }

  function init() {
    var fromUrl = null;
    try { fromUrl = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    var saved = null;
    try { saved = localStorage.getItem(STORAGE); } catch (e) {}
    var lang = (fromUrl === 'uk' || fromUrl === 'en') ? fromUrl
             : (saved === 'uk' || saved === 'en') ? saved : DEFAULT;
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        apply(btn.getAttribute('data-lang'));
      });
    });
    apply(lang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();