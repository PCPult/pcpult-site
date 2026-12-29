import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  Globe,
  MessageCircle,
  Moon,
  Presentation,
  Send,
  ShieldCheck,
  Smartphone,
  Sun,
} from 'lucide-react';

const RELEASES_URL = 'https://github.com/PCPult/pcpult/releases/latest';
const REPO_URL = 'https://github.com/PCPult/pcpult';
const TELEGRAM_URL = 'https://t.me/pcpult';
const ISSUES_URL = 'https://github.com/PCPult/pcpult/issues';

const PANEL_SECTIONS = [
  {
    id: 'profiles',
    title: 'Профили и лимиты',
    heading: 'Профили детей и расписание',
    desc: 'Единая кнопка «+ Добавить ребёнка» (выбор готовой или создание новой учётной записи Windows), лимиты на будни и выходные, разрешённые окна доступа и защита паролем администратора.',
  },
  {
    id: 'kiosk',
    title: 'Детский стол',
    heading: 'Индивидуальный стол ребёнка',
    desc: 'Отдельные плитки, темы и обои для каждого профиля, исключения «Учёба» без списания времени, открытие сайтов в браузере по умолчанию и кнопка «Выключить ПК» с подтверждением.',
  },
  {
    id: 'remote',
    title: 'Удалённый доступ',
    heading: 'Пульт по Wi-Fi и защищённые сессии',
    desc: 'Вход с временными сессиями, пауза после 5 неверных попыток и опциональное управление вне дома через интернет с защищённым подключением.',
  },
  {
    id: 'tasks',
    title: 'Задания и бонусы',
    heading: 'Ежедневные задания и копилка',
    desc: 'Без накопления дублей при пропусках, с опциональным штрафом из копилки, живым обновлением баланса и аккуратными уведомлениями.',
  },
  {
    id: 'system',
    title: 'Система и темы',
    heading: 'Обновления и защита данных',
    desc: 'Переключение светлой и тёмной темы, системное шифрование Windows для настроек и обязательная проверка целостности файлов (SHA-256) при обновлениях.',
  },
] as const;

const QUICK_START_STEPS = [
  {
    num: '01',
    title: 'Скачайте и запустите на семейном ПК',
    desc: 'Установка занимает пару минут и никак не затрагивает ваш собственный рабочий стол и личные файлы.',
  },
  {
    num: '02',
    title: 'Выберите профиль ребёнка',
    desc: 'Укажите существующую учётную запись Windows (или создайте новую в один клик), задайте дневной лимит и нужные программы.',
  },
  {
    num: '03',
    title: 'Откройте пульт на телефоне',
    desc: 'Подключите смартфон к домашнему Wi-Fi, откройте адрес пульта в браузере и управляйте временем без лишних споров.',
  },
] as const;

const FAQ_ITEMS = [
  {
    q: 'Не заблокирует ли программа мой собственный рабочий стол и файлы?',
    a: 'Нет. Программа настраивается из вашей учётной записи администратора, но Детский стол включается только в отдельной учётной записи ребёнка. Ваши рабочие файлы, программы и привычный рабочий стол остаются полностью нетронутыми.',
  },
  {
    q: 'Нужно ли устанавливать специальное приложение на телефон родителя?',
    a: 'Нет. Веб-пульт открывается прямо в обычном браузере (Chrome, Safari, Firefox) на любом смартфоне или ноутбуке, подключённом к вашему домашнему Wi-Fi.',
  },
  {
    q: 'Что делать, если Windows при запуске показывает предупреждение безопасности (SmartScreen)?',
    a: 'Поскольку это независимый проект без дорогой коммерческой подписи Microsoft, Windows может предупредить о неизвестном издателе. Нажмите «Подробнее» → «Выполнить в любом случае». Программа полностью безопасна: все настройки шифруются средствами Windows, а каждое обновление проходит проверку подлинности.',
  },
  {
    q: 'Почему после одобрения задания время игры на «Сегодня» сразу не увеличилось?',
    a: 'Награда за выполненные задания зачисляется в специальную Копилку (банк бонусов). Ребёнок сам решает, когда и сколько минут перевести из копилки в текущее игровое время — это учит планировать отдых и не тратить всё сразу.',
  },
  {
    q: 'Будет ли тратиться игровой лимит, если ребёнок делает уроки на компьютере?',
    a: 'Нет. В настройках Детского стола вы можете отметить нужные учебные программы и сайты флажком «Учёба». Время, проведённое в них, учитывается отдельно и не вычитается из дневного лимита на игры.',
  },
  {
    q: 'Как обновить программу, чтобы не слетели настройки и профили детей?',
    a: 'Откройте программу на ПК в разделе «Система и темы» и нажмите «Проверить обновления». Программа сама скачает свежую версию, проверит её целостность и обновит файлы, полностью сохранив ваши настройки, задания и лимиты детей.',
  },
] as const;

export default function App() {
  const [panelDark, setPanelDark] = useState(false);
  const [selectedSection, setSelectedSection] = useState<(typeof PANEL_SECTIONS)[number]['id']>('profiles');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeSec = PANEL_SECTIONS.find((s) => s.id === selectedSection) ?? PANEL_SECTIONS[0];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-6 px-5 sm:px-8 py-4">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('hero');
            }}
            className="flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            <img
              src="./assets/icons/web_favicon.png"
              alt=""
              className="w-6 h-6 rounded-md shrink-0"
            />
            <span>PCPult · ПК Пульт</span>
          </a>

          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => scrollTo('features')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Возможности
            </button>
            <button
              type="button"
              onClick={() => scrollTo('panel')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Панель
            </button>
            <button
              type="button"
              onClick={() => scrollTo('start')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Быстрый старт
            </button>
            <button
              type="button"
              onClick={() => scrollTo('plans')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Тарифы
            </button>
            <button
              type="button"
              onClick={() => scrollTo('faq')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => scrollTo('beta')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Сообщество
            </button>
          </nav>

          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Скачать бесплатно
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="hero" className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium text-slate-500 mb-4">
                  Windows 10 / 11 <span aria-hidden="true">·</span> Бесплатно{' '}
                  <span aria-hidden="true">·</span> Локальное хранение данных
                </p>
                <h1
                  className="font-extrabold tracking-tight text-slate-900 leading-[1.12] max-w-xl"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 3.15rem)', textWrap: 'balance' }}
                >
                  Спокойный родительский контроль для семейного ПК
                </h1>
                <p className="mt-5 text-[15px] leading-relaxed text-slate-600 max-w-lg">
                  Замените хаос рабочего стола аккуратным Детским столом с личными плитками и темами.
                  Управляйте временем, заданиями и копилкой бонусов прямо с телефона по домашнему Wi-Fi — без установки приложений на смартфон.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={RELEASES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    Скачать бесплатно для Windows
                  </a>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors whitespace-nowrap shrink-0"
                  >
                    Канал в Telegram
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
                <div className="mt-3 space-y-1 text-xs text-slate-500 max-w-lg">
                  <p>
                    Актуальная сборка скачивается напрямую с официального GitHub Releases ({REPO_URL.replace('https://', '')}).
                  </p>
                  <p className="text-slate-500">
                    <span className="font-semibold text-slate-700">Подсказка при запуске:</span> если Windows покажет окно защиты SmartScreen,
                    нажмите «Подробнее» → «Выполнить в любом случае».
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200">
                  <img
                    src="./images/landing_hero_family.jpg"
                    alt="Семейный компьютер с Детским столом и смартфон родителя с пультом управления"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-2xl font-bold text-slate-900 tabular-nums">0 ₽</div>
                <p className="text-xs text-slate-600 mt-1">Бесплатно для 1 ПК и 2 детей</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">Без облака</div>
                <p className="text-xs text-slate-600 mt-1">Данные хранятся только на вашем ПК</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">Без слежки</div>
                <p className="text-xs text-slate-600 mt-1">Никаких скриншотов и истории сайтов</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">С телефона</div>
                <p className="text-xs text-slate-600 mt-1">Лимиты, задания и бонусы по Wi-Fi</p>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Bento */}
        <section id="features" className="border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-blue-700 mb-2">Как это работает</p>
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900" style={{ textWrap: 'balance' }}>
                Меньше споров о времени, больше прозрачных правил
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 rounded-2xl border border-slate-200 bg-white overflow-hidden">
                <div className="p-6 lg:p-8 flex flex-col justify-center">
                  <p className="text-xs font-semibold text-slate-500 mb-2">01. Детский стол</p>
                  <h3 className="text-lg font-bold text-slate-900">Отдельный стол для каждого ребёнка</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    Личные игры, программы, сайты, темы и обои. Учебные программы и сайты можно отметить флажком «Учёба»,
                    чтобы они не тратили игровой лимит. А заметная кнопка «Выключить» внизу экрана позволяет ребёнку аккуратно выключить ПК без пароля родителя.
                  </p>
                  <p className="mt-4 text-xs text-slate-500">
                    Учебные сайты <span aria-hidden="true">·</span> Без списания лимита
                  </p>
                </div>
                <div className="min-h-[240px] bg-slate-100">
                  <img
                    src="./images/landing_kids_desk.jpg"
                    alt="Монитор в детской комнате с аккуратным Детским столом"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="p-6 lg:p-7 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-2">02. Веб-пульт по Wi-Fi</p>
                  <h3 className="text-lg font-bold text-slate-900">Управление прямо с телефона за секунду</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    Не нужно ничего устанавливать на смартфон — просто откройте пульт в любом браузере дома.
                    Добавьте минуты, проверьте задания или поставьте экран на паузу и с телефона, и с ноутбука.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-medium text-slate-600">
                  <Smartphone className="w-4 h-4 text-blue-700 shrink-0" />
                  Работает локально без подписки
                </div>
              </div>

              <div className="p-6 lg:p-7 rounded-2xl border border-slate-200 bg-slate-50">
                <p className="text-xs font-semibold text-slate-500 mb-2">03. Задания и копилка</p>
                <h3 className="text-lg font-bold text-slate-900">Мотивация вместо запретов</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Ежедневные задания не дублируются и не копятся, если ребёнок пропустил день.
                  При одобрении награды минуты сразу падают в копилку, а открытое окно у ребёнка обновляется само — ребёнок сам решает, когда перевести бонусы в игровое время.
                </p>
              </div>

              <div className="lg:col-span-2 p-6 lg:p-7 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="max-w-lg">
                  <p className="text-xs font-semibold text-slate-500 mb-2">04. Безопасность</p>
                  <h3 className="text-lg font-bold text-slate-900">Защита паролей и проверенные обновления</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    Вход в веб-пульт защищён временными сессиями и паузой после 5 неверных попыток,
                    пароли надёжно шифруются средствами Windows, а каждое обновление перед установкой проходит проверку подлинности.
                  </p>
                  <p className="mt-3 text-[11px] text-slate-400">
                    Для тех, кто проверяет детали: системное шифрование Windows · проверка целостности файлов (SHA-256)
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                  Локальная защита
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Control Panel Showcase */}
        <section id="panel" className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-blue-700 mb-2">Интерфейс управления</p>
                <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
                  Контрольная панель: 5 разделов и две темы
                </h2>
              </div>
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/80">
                <button
                  type="button"
                  onClick={() => setPanelDark(false)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    !panelDark ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  Светлая
                </button>
                <button
                  type="button"
                  onClick={() => setPanelDark(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    panelDark ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  Тёмная
                </button>
              </div>
            </div>

            <div
              className={`rounded-2xl border overflow-hidden grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] transition-colors ${
                panelDark ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <aside className="p-4 flex flex-col gap-1.5 bg-slate-900 text-slate-100 border-b md:border-b-0 md:border-r border-slate-800">
                <div className="px-3 pt-1 pb-3 text-sm font-bold text-white">PCPult · ПК Пульт</div>
                {PANEL_SECTIONS.map((sec, idx) => {
                  const isAct = sec.id === selectedSection;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setSelectedSection(sec.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                        isAct ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {idx + 1}. {sec.title}
                    </button>
                  );
                })}
              </aside>

              <div className="p-6 lg:p-8 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-lg font-bold">{activeSec.heading}</h3>
                  <p className={`mt-2 text-sm leading-relaxed max-w-2xl ${panelDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {activeSec.desc}
                  </p>
                </div>

                <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t ${panelDark ? 'border-slate-800' : 'border-slate-200'}`}>
                  <div className={`p-4 rounded-xl border ${panelDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span>Алиса</span>
                      <span className={`tabular-nums ${panelDark ? 'text-slate-400' : 'text-slate-500'}`}>75 / 120 мин</span>
                    </div>
                    <div className={`mt-2.5 h-2 rounded-full overflow-hidden ${panelDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                      <div className="h-full w-[62%] bg-emerald-500 rounded-full" />
                    </div>
                  </div>
                  <div className={`p-4 rounded-xl border ${panelDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span>Максим</span>
                      <span className={`tabular-nums ${panelDark ? 'text-slate-400' : 'text-slate-500'}`}>90 / 120 мин</span>
                    </div>
                    <div className={`mt-2.5 h-2 rounded-full overflow-hidden ${panelDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                      <div className="h-full w-[75%] bg-blue-600 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Start */}
        <section id="start" className="border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-blue-700 mb-2">Как начать за 3 минуты</p>
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900" style={{ textWrap: 'balance' }}>
                Быстрый старт без сложной настройки
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {QUICK_START_STEPS.map((step) => (
                <div key={step.num} className="p-6 lg:p-7 rounded-2xl border border-slate-200 bg-white flex flex-col">
                  <span className="text-xs font-bold text-blue-700 tabular-nums mb-3">Шаг {step.num}</span>
                  <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Plans */}
        <section id="plans" className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-blue-700 mb-2">Один проект, без переустановки</p>
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
                Начните бесплатно — расширите при желании
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <div className="p-7 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-bold text-slate-900">Free</h3>
                    <span className="text-2xl font-bold text-slate-900 tabular-nums">0 ₽ <span className="text-xs font-medium text-slate-500">навсегда</span></span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">1 компьютер · до 2 детей · домашний Wi-Fi</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                    {[
                      'Личный Детский стол и кнопка «Выключить ПК»',
                      'Лимиты будни/выходные, окна доступа и учебные исключения',
                      'Веб-пульт с телефона в домашней сети Wi-Fi',
                      'Задания без дублей, копилка времени и штраф при пропуске',
                      'Обновлённая контрольная панель на 5 разделов',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Скачать бесплатную версию
                </a>
              </div>

              <div className="p-7 rounded-2xl border border-slate-900 bg-slate-900 text-white flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-bold">Pro / Lifetime</h3>
                    <span className="text-sm font-semibold text-emerald-400">Скоро</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Открывается ключом внутри той же программы</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                    {[
                      'Больше 2 профилей детей на одном компьютере',
                      'Управление вне дома через интернет и команды с ответами на почту',
                      'Синхронизация лимитов между несколькими ПК',
                      'Обновления из того же единого канала без переустановки',
                      'Ранний доступ для участников бета-теста',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white hover:bg-slate-100 text-slate-900 text-sm font-semibold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Следить в Telegram @pcpult
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16">
            <div className="mb-10">
              <p className="text-xs font-semibold text-blue-700 mb-2">Частые вопросы</p>
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
                Ответы на частые вопросы
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-slate-900">{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Community & Beta */}
        <section id="beta" className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold text-blue-700 mb-2">Открытый бета-тест</p>
                <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900" style={{ textWrap: 'balance' }}>
                  Новости, обновления и обратная связь
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 max-w-lg">
                  Программа активно развивается вместе с родителями. Присоединяйтесь к каналу{' '}
                  <span className="font-semibold text-slate-900">@pcpult</span> в Telegram — там публикуются
                  свежие сборки, советы по настройке и принимаются пожелания по новым функциям.
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-xs transition-all flex flex-col justify-between gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      Telegram @pcpult
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Обновления, бета-версии и живая поддержка
                    </p>
                  </div>
                </a>

                <a
                  href={ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs transition-all flex flex-col justify-between gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      GitHub Issues
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Сообщить об ошибке или предложить улучшение
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
            <span className="font-bold text-slate-900">PCPult · ПК Пульт</span>
            <span aria-hidden="true">·</span>
            <a
              href="https://pcpult.ru"
              className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-slate-900 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              pcpult.ru
            </a>
            <span aria-hidden="true">·</span>
            <span>Windows 10 / 11</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-600">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              Telegram
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              GitHub
            </a>
            <a
              href="./docs/PCPult_Presentation.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Presentation className="w-3.5 h-3.5" />
              Презентация (PDF)
            </a>
            <a
              href="./docs/PCPult_Guide.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Руководство (PDF)
            </a>
            <a
              href="./docs/CHANGELOG.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              История версий
            </a>
            <a
              href="./terms.html"
              className="hover:text-slate-900 transition-colors"
            >
              Соглашение
            </a>
            <a
              href="./privacy.html"
              className="hover:text-slate-900 transition-colors"
            >
              Конфиденциальность
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
