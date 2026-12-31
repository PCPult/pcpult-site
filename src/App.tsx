import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Download,
  ExternalLink,
  Gamepad2,
  Gift,
  Globe,
  GraduationCap,
  LayoutGrid,
  MessageCircle,
  Moon,
  Music,
  Palette,
  Power,
  Presentation,
  QrCode,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Smartphone,
  Sun,
  Trophy,
  Tv,
  Code2,
  Blocks,
} from 'lucide-react';

const DIRECT_DOWNLOAD_URL = 'https://go.pcpult.ru/download/PCPult-latest.zip';
const RELEASES_URL = 'https://github.com/PCPult/pcpult/releases/latest';
const REPO_URL = 'https://github.com/PCPult/pcpult';
const TELEGRAM_URL = 'https://t.me/pcpult';
const ISSUES_URL = 'https://github.com/PCPult/pcpult/issues';
const CLOUD_PANEL_URL = 'https://go.pcpult.ru';

type DemoTileCat = 'all' | 'game' | 'app' | 'url' | 'study';

const DEMO_KIDS_TILES: Array<{
  id: string;
  title: string;
  cat: Exclude<DemoTileCat, 'all'>;
  label: string;
  bg: string;
  icon: typeof Globe;
}> = [
  { id: 'browser', title: 'Браузер', cat: 'url', label: 'Сайт', bg: 'from-sky-400 to-blue-600', icon: Globe },
  { id: 'cartoons', title: 'Мультфильмы', cat: 'url', label: 'Сайт', bg: 'from-amber-400 to-orange-500', icon: Tv },
  { id: 'uchi', title: 'Учи.ру', cat: 'study', label: 'Учёба', bg: 'from-emerald-400 to-teal-600', icon: GraduationCap },
  { id: 'scratch', title: 'Scratch', cat: 'study', label: 'Учёба', bg: 'from-orange-400 to-amber-500', icon: Code2 },
  { id: 'paint', title: 'Рисование', cat: 'app', label: 'Программа', bg: 'from-pink-400 to-rose-500', icon: Palette },
  { id: 'mc', title: 'Minecraft', cat: 'game', label: 'Игра', bg: 'from-green-500 to-emerald-700', icon: Blocks },
  { id: 'yaklass', title: 'ЯКласс', cat: 'study', label: 'Учёба', bg: 'from-teal-400 to-cyan-600', icon: BookOpen },
  { id: 'music', title: 'Музыка', cat: 'app', label: 'Программа', bg: 'from-violet-500 to-purple-700', icon: Music },
  { id: 'chess', title: 'Шахматы', cat: 'game', label: 'Игра', bg: 'from-indigo-400 to-blue-700', icon: Gamepad2 },
  { id: 'books', title: 'Книги', cat: 'study', label: 'Учёба', bg: 'from-rose-400 to-red-500', icon: BookOpen },
];

const DEMO_FILTERS: Array<{ id: DemoTileCat; label: string }> = [
  { id: 'all', label: 'Все' },
  { id: 'game', label: 'Игры' },
  { id: 'app', label: 'Программы' },
  { id: 'url', label: 'Сайты' },
  { id: 'study', label: 'Учёба' },
];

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
    desc: 'Можно запускать прямо с флешки (а после нажатия «Включить» вытащить её) или по желанию перенести окно настроек на ПК с ярлыком. Ваши личные файлы остаются нетронутыми.',
  },
  {
    num: '02',
    title: 'Наведите камеру телефона на QR-код',
    desc: 'На экране компьютера появится QR-код (и короткая ссылка). Просто отсканируйте его камерой смартфона, подключённого к тому же домашнему Wi-Fi.',
  },
  {
    num: '03',
    title: 'Управляйте прямо в браузере',
    desc: 'Пульт откроется как обычный сайт — ничего скачивать из App Store или Google Play не нужно. Добавьте его иконкой на экран «Домой», чтобы всегда был под рукой.',
  },
] as const;

const FAQ_ITEMS = [
  {
    q: 'Не заблокирует ли программа мой собственный рабочий стол и файлы?',
    a: 'Нет. Программа настраивается из вашей учётной записи администратора, но Детский стол включается только в отдельной учётной записи ребёнка. Ваши рабочие файлы, программы и привычный рабочий стол остаются полностью нетронутыми.',
  },
  {
    q: 'Нужно ли скачивать приложение на телефон и настраивать роутер?',
    a: 'Нет. Пульт работает прямо в обычном браузере телефона (Safari, Chrome и др.). На экране компьютера программа покажет QR-код: наведите на него камеру смартфона, подключённого к домашнему Wi-Fi, и панель управления сразу откроется. Для удобства её можно сохранить иконкой на главный экран телефона.',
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
  const [demoCat, setDemoCat] = useState<DemoTileCat>('all');

  const activeSec = PANEL_SECTIONS.find((s) => s.id === selectedSection) ?? PANEL_SECTIONS[0];
  const visibleDemoTiles = demoCat === 'all' ? DEMO_KIDS_TILES : DEMO_KIDS_TILES.filter((t) => t.cat === demoCat);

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
            href={DIRECT_DOWNLOAD_URL}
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
                    href={DIRECT_DOWNLOAD_URL}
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
                    Прямое скачивание без перехода на сторонние сайты.{' '}
                    <a
                      href={RELEASES_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-slate-700 transition-colors"
                    >
                      Зеркало на GitHub (SHA-256)
                    </a>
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
                    src="./images/landing_hero_family.webp"
                    alt="Семейный компьютер с Детским столом, ребёнок за экраном и смартфон родителя с пультом управления"
                    className="w-full h-full object-cover object-center"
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
              <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col">
                <div className="p-6 lg:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-xl">
                    <p className="text-xs font-semibold text-slate-500 mb-2">01. Детский стол (живой макет — нажмите фильтр)</p>
                    <h3 className="text-lg font-bold text-slate-900">Отдельный стол для каждого ребёнка</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Личные игры, программы, сайты, темы и обои. Учебные программы и сайты отмечаются флажком «Учёба»
                      и не тратят игровой лимит, а кнопка «Выключить» позволяет ребёнку аккуратно выключить ПК без пароля родителя.
                    </p>
                  </div>
                  <p className="text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
                    Попробуйте фильтры ниже ↓
                  </p>
                </div>

                {/* Интерактивный экран Детского стола */}
                <div
                  className="relative mx-4 mb-4 sm:mx-6 sm:mb-6 rounded-xl overflow-hidden border border-slate-700/80 shadow-lg bg-cover bg-center text-white"
                  style={{ backgroundImage: 'url(./images/kids_desk_wallpaper.jpg)' }}
                >
                  <div className="absolute inset-0 bg-slate-950/35" />
                  <div className="relative p-3.5 sm:p-4 flex flex-col gap-3">
                    {/* Верхняя шапка Детского стола */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-blue-600/90 border border-white/25 flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-4 h-4 text-white" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold leading-tight truncate drop-shadow">
                            Стол: Артём · <span className="text-sky-200 font-semibold">Киоск</span>
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-white/90 tabular-nums drop-shadow">
                            Осталось: <span className="font-bold text-emerald-300">176 мин</span> · Копилка:{' '}
                            <span className="font-bold text-amber-300">165 мин</span>
                          </div>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/55 border border-white/20 backdrop-blur-sm text-[10px] text-white/80">
                        <Search className="w-3 h-3" />
                        Поиск приложений...
                      </div>
                    </div>

                    {/* Кликабельные фильтры категорий */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {DEMO_FILTERS.map((fl) => {
                        const isAct = demoCat === fl.id;
                        const cnt = fl.id === 'all' ? DEMO_KIDS_TILES.length : DEMO_KIDS_TILES.filter((t) => t.cat === fl.id).length;
                        return (
                          <button
                            key={fl.id}
                            type="button"
                            onClick={() => setDemoCat(fl.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-semibold transition-all cursor-pointer border backdrop-blur-sm ${
                              isAct
                                ? 'bg-emerald-500/90 border-emerald-200/80 text-white shadow-sm'
                                : 'bg-slate-950/50 border-white/20 text-white/90 hover:bg-slate-900/70'
                            }`}
                          >
                            {fl.id === 'all' && <LayoutGrid className="w-3 h-3" />}
                            <span>{fl.label}</span>
                            <span className="px-1 rounded bg-white/20 text-[9px] tabular-nums">{cnt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Сетка стеклянных плиток */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {visibleDemoTiles.map((tile) => {
                        const Icon = tile.icon;
                        return (
                          <div
                            key={tile.id}
                            className="rounded-xl bg-slate-950/45 hover:bg-slate-900/60 border border-white/20 backdrop-blur-md px-2 py-3 flex flex-col items-center justify-center text-center transition-colors min-h-[82px]"
                          >
                            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${tile.bg} flex items-center justify-center shadow-sm mb-1.5`}>
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div className="text-[11px] font-bold leading-tight text-white drop-shadow">{tile.title}</div>
                            <div className={`text-[9px] mt-0.5 font-medium ${tile.cat === 'study' ? 'text-emerald-300' : 'text-white/75'}`}>
                              {tile.label}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Нижняя панель с прогресс-баром, копилкой и кнопкой «Выключить» */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex-1 min-w-[180px] flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-950/55 border border-white/20 backdrop-blur-md">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold tabular-nums">
                            <Clock className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                            <span>176 мин</span>
                            <span className="text-[9.5px] font-normal text-white/75">из 180 мин</span>
                          </div>
                          <div className="mt-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
                            <div className="h-full w-[94%] bg-emerald-400 rounded-full" />
                          </div>
                        </div>
                        <div className="pl-2.5 border-l border-white/15 flex items-center gap-1.5 shrink-0">
                          <Trophy className="w-4 h-4 text-amber-300" />
                          <div className="leading-tight">
                            <div className="text-[11px] font-bold tabular-nums">165 мин</div>
                            <div className="text-[8.5px] text-white/75">в копилке</div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 px-2.5 py-2 rounded-xl bg-slate-950/55 border border-white/20 backdrop-blur-md text-[10px] font-semibold">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/80 text-white">
                          <Check className="w-3 h-3" /> Мои задания
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/80 text-white">
                          <Gift className="w-3 h-3" /> Бонусы
                        </span>
                        <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/15 text-white">
                          <Settings className="w-3 h-3" /> Родитель
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800/90 border border-white/25 text-white">
                          <Power className="w-3 h-3" /> Выключить
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 lg:p-7 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-2">02. Веб-пульт по Wi-Fi</p>
                  <h3 className="text-lg font-bold text-slate-900">Отсканировал QR-код — пульт открылся</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    Никаких сложных настроек роутера, проводов и запоминания цифр: наведите камеру смартфона на QR-код на экране ПК — и пульт сразу откроется в браузере дома.
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-500">
                    При желании добавьте его иконкой на главный экран телефона — будет работать как обычное приложение.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-medium text-slate-600">
                  <QrCode className="w-4 h-4 text-blue-700 shrink-0" />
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
              <p className="text-xs font-semibold text-blue-700 mb-2">Одна программа для всей семьи</p>
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
                Начните бесплатно, а Pro-функции откроются в ней же
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <div className="p-7 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-bold text-slate-900">Free</h3>
                    <span className="text-2xl font-bold text-slate-900 tabular-nums">0 ₽ <span className="text-xs font-medium text-slate-500">навсегда</span></span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">1 компьютер · до 2 детей · домашний Wi-Fi по QR-коду</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                    {[
                      'Личный Детский стол и кнопка «Выключить ПК»',
                      'Лимиты будни/выходные, окна доступа и учебные исключения',
                      'Веб-пульт с телефона в домашней сети Wi-Fi (вход по QR-коду)',
                      'Задания без дублей, копилка времени и штраф при пропуске',
                      'Работает с флешки или ставится на ПК с ярлыком по выбору',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={DIRECT_DOWNLOAD_URL}
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Скачать бесплатную версию
                </a>
              </div>

              <div className="p-7 rounded-2xl border border-slate-900 bg-slate-900 text-white flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-bold">Pro / 24/7</h3>
                    <span className="text-sm font-semibold text-emerald-400">Доступно</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Открывается ключом прямо внутри той же программы</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                    {[
                      'Постоянный облачный пульт вне дома (go.pcpult.ru) с телефона',
                      'Полное управление: дети, плитки стола, задания, лимиты и активность',
                      'Работает даже если домашний ПК сейчас выключен',
                      'Несколько компьютеров и общий учёт времени ребёнка',
                      'Единые обновления с сохранением всех настроек и профилей',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={CLOUD_PANEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white hover:bg-slate-100 text-slate-900 text-sm font-semibold transition-colors"
                >
                  <Smartphone className="w-4 h-4" />
                  Открыть облачный пульт (go.pcpult.ru)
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
