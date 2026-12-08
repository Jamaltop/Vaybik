import type {
  ActivityItem,
  GalleryItem,
  Review,
  StatItem,
} from "@/types/vaybik";

export const SITE_CONFIG = {
  brand: {
    name: "Vaybik",
    logoUrl: "/images/logo.jpeg",
    openHours: {
      ru: "Ежедневно • 12:00 – 00:00",
      en: "Daily • 12:00 – 00:00",
      az: "Hər gün • 12:00 – 00:00",
    },
  },
  navLinks: [
    {
      href: "#home",
      label: { ru: "Главная", en: "Home", az: "Ana səhifə" },
    },
    {
      href: "#about",
      label: { ru: "О нас", en: "About Us", az: "Haqqımızda" },
    },
    {
      href: "#games",
      label: {
        ru: "Игры и кабинеты",
        en: "Games & Rooms",
        az: "Oyunlar və otaqlar",
      },
    },
    {
      href: "#gallery",
      label: { ru: "Галерея", en: "Gallery", az: "Qalereya" },
    },
    {
      href: "#reviews",
      label: { ru: "Отзывы", en: "Reviews", az: "Rəylər" },
    },
    {
      href: "#contact",
      label: { ru: "Контакты", en: "Contact", az: "Əlaqə" },
    },
  ],
  contact: {
    phoneDisplay: "+994 77 333 67 67",
    phoneHref: "tel:+994773336767",
    email: "ziyahasanlithevibe@gmail.com",
    emailHref: "mailto:ziyahasanlithevibe@gmail.com",
    coordinates: `40°22'53.9"N 49°49'20.4"E`,
    googleMapsUrl: "https://www.google.com/maps?q=40.381639,49.822333",
    instagramHandle: "@vaybik_baku",
    instagramUrl:
      "https://www.instagram.com/vaybik_baku?evlk=MW9teGY3Z3hram9qeA%3D%3D&utm_source=qr",
    tiktokHandle: "@vaybik_baku",
    tiktokUrl: "https://www.tiktok.com/@vaybik_baku?_r=1&_t=ZS-9C3BJg92KI8",
  },
  developer: {
    name: "Camal Aliyev",
    portfolioUrl: "https://portfolio-new-eta-jet.vercel.app/",
  },
} as const;

export const ABOUT_STATS: StatItem[] = [
  { id: "visitors", value: 12400, suffix: "+" },
  { id: "psRooms", value: 2, suffix: "" },
  {
    id: "companyGames",
    value: { ru: "Множество", en: "Many", az: "Çoxlu" },
    suffix: "",
  },
  { id: "community", value: 4800, suffix: "+" },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: "ps-vip",
    category: "playstation",
    badge: {
      ru: "VIP Кабинет",
      en: "VIP Room",
      az: "VIP Otaq",
    },
    title: {
      ru: "PlayStation VIP Кабинет",
      en: "PlayStation VIP Cabin",
      az: "PlayStation VIP Otağı",
    },
    players: {
      ru: "2–8 гостей",
      en: "2–8 Guests",
      az: "2–8 nəfər",
    },
    description: {
      ru: "Приватный закрытый VIP-кабинет с большим экраном, мягким диваном, PlayStation, DualSense и полной звукоизоляцией для вашей компании.",
      en: "A private enclosed VIP cabin featuring a big-screen display, plush lounge seating, PlayStation consoles, DualSense controllers, and full privacy for your crew.",
      az: "Böyük ekran, rahat divan, PlayStation konsolu, DualSense nəzarətçiləri və tam məxfiliklə qapalı VIP oyun otağı.",
    },
    highlights: {
      ru: ["Закрытый кабинет", "4K экран", "Диван для компании"],
      en: ["Private Cabin", "4K Display", "Lounge Sofa"],
      az: ["Qapalı kabinet", "4K ekran", "Rahat divan"],
    },
    defaultImage: "/images/activity-playstation.jpg",
    illustration: "ps-vip",
    photoFilenameHint: "ps-vip.jpeg",
    matchTokens: ["psvip", "playstationvip", "vipcabin"],
  },
  {
    id: "ps-standard",
    category: "playstation",
    badge: {
      ru: "Обычный кабинет",
      en: "Standard Room",
      az: "Standart Otaq",
    },
    title: {
      ru: "PlayStation Обычный Кабинет",
      en: "PlayStation Standard Cabin",
      az: "PlayStation Standart Otaq",
    },
    players: {
      ru: "1–4 гостя",
      en: "1–4 Guests",
      az: "1–4 nəfər",
    },
    description: {
      ru: "Уютный стандартный PlayStation-кабинет для динамичных матчей в FIFA, UFC, Mortal Kombat, гонок и кооперативных вечеров вдвоём или вчетвером.",
      en: "A warm standard PlayStation cabin tailored for fast-paced FIFA, UFC, Mortal Kombat, racing, and effortless co-op sessions with friends.",
      az: "Dostlarla FIFA, UFC, Mortal Kombat, yarış və ko-op oyunları üçün rahat standart PlayStation otağı.",
    },
    highlights: {
      ru: ["Уютная посадка", "FIFA / UFC / MK", "Идеально для 2–4"],
      en: ["Cozy Setup", "FIFA / UFC / MK", "Great for 2–4"],
      az: ["Rahat zona", "FIFA / UFC / MK", "2–4 nəfərlik"],
    },
    defaultImage: "/images/psfoto1.jpeg",
    illustration: "ps-standard",
    photoFilenameHint: "ps-standard.jpeg",
    matchTokens: ["psstandard", "playstationstandard", "standardcabin"],
  },
  {
    id: "uno-marvel",
    category: "company",
    badge: {
      ru: "Игра в компании",
      en: "Company Game",
      az: "Şirkət oyunu",
    },
    title: {
      ru: "UNO Marvel Avengers",
      en: "UNO Marvel Avengers",
      az: "UNO Marvel Avengers",
    },
    players: {
      ru: "2–10 игроков",
      en: "2–10 Players",
      az: "2–10 oyunçu",
    },
    description: {
      ru: "Тематическое издание культовой карточной игры во вселенной Marvel со специальными картами героев и неожиданными поворотами.",
      en: "The iconic fast-paced card clash infused with Marvel Avengers hero powers, sudden +4 reversals, and non-stop table laughs.",
      az: "Marvel Avengers qəhrəman kartları və gözlənilməz gedişlərlə dolu dinamik kart oyunu.",
    },
    highlights: {
      ru: ["Суперсилы Marvel", "Быстрые раунды"],
      en: ["Marvel Action Cards", "Fast Rounds"],
      az: ["Marvel kartları", "Sürətli raundlar"],
    },
    illustration: "uno",
    photoFilenameHint: "uno.jpeg",
    matchTokens: ["unomarvelavengers", "unomarvel", "uno"],
  },
  {
    id: "mafia",
    category: "company",
    badge: {
      ru: "Игра в компании",
      en: "Company Game",
      az: "Şirkət oyunu",
    },
    title: {
      ru: "Мафия (Mafia)",
      en: "Mafia",
      az: "Mafiya (Mafia)",
    },
    players: {
      ru: "6–16 игроков",
      en: "6–16 Players",
      az: "6–16 oyunçu",
    },
    description: {
      ru: "Психологическая игра на блеф, интуицию и дедукцию. Вычисляйте мафию за столом, защищайте мирных жителей и стройте союзы.",
      en: "The ultimate psychological social deduction game of bluffing, persuasion, and midnight intrigue for lively groups.",
      az: "Blöf, intuisiya və məntiqə əsaslanan məşhur psixoloji komanda oyunu.",
    },
    highlights: {
      ru: ["Психология и блеф", "Большая компания"],
      en: ["Bluff & Deduction", "Large Group"],
      az: ["Blöf və məntiq", "Böyük heyət"],
    },
    illustration: "mafia",
    photoFilenameHint: "mafia.jpeg",
    matchTokens: ["mafia"],
  },
  {
    id: "lotto",
    category: "company",
    badge: {
      ru: "Игра в компании",
      en: "Company Game",
      az: "Şirkət oyunu",
    },
    title: {
      ru: "Лото (Lotto)",
      en: "Lotto",
      az: "Loto (Lotto)",
    },
    players: {
      ru: "2–12 игроков",
      en: "2–12 Players",
      az: "2–12 oyunçu",
    },
    description: {
      ru: "Любимая классика с деревянными бочонками и карточками — азарт, живые эмоции и тёплая атмосфера для любой компании.",
      en: "A beloved classic with wooden number barrels and cards that brings suspense, warmth, and lively excitement to the whole table.",
      az: "Taxta çəlləklər və kartlarla istənilən dost məclisinə həyəcan qatan klassik stolüstü oyun.",
    },
    highlights: {
      ru: ["Классика с бочонками", "Для всех возрастов"],
      en: ["Wooden Barrels", "Easy To Join"],
      az: ["Klassik çəlləklər", "Hər kəs üçün"],
    },
    illustration: "lotto",
    photoFilenameHint: "Lotto.jpeg",
    matchTokens: ["lotto", "loto"],
  },
  {
    id: "connect-4",
    category: "company",
    badge: {
      ru: "Игра в компании",
      en: "Company Game",
      az: "Şirkət oyunu",
    },
    title: {
      ru: "Connect 4 (Соедини 4)",
      en: "Connect 4",
      az: "Connect 4 (Dördünü birləşdir)",
    },
    players: {
      ru: "2 игрока / турнир",
      en: "2 Players / Brackets",
      az: "2 oyunçu / turnir",
    },
    description: {
      ru: "Динамичная вертикальная дуэль: просчитывайте ходы соперника и соберите 4 фишки в ряд быстрее него.",
      en: "A snappy vertical strategy duel — block your opponent's diagonals and drop four discs in a row first.",
      az: "Rəqibin gedişlərini əngəlləyib ardıcıl 4 fiş düzən ilk oyunçu olun.",
    },
    highlights: {
      ru: ["Быстрая стратегия", "Турниры на вылет"],
      en: ["Quick Strategy", "Head-to-Head"],
      az: ["Sürətli strategiya", "Təkbətək duel"],
    },
    illustration: "connect4",
    photoFilenameHint: "connect4.jpeg",
    matchTokens: ["connect4", "connectfour"],
  },
  {
    id: "crocodile-dentist",
    category: "company",
    badge: {
      ru: "Игра в компании",
      en: "Company Game",
      az: "Şirkət oyunu",
    },
    title: {
      ru: "Крокодильчик (Crocodile Dentist)",
      en: "Crocodile Dentist",
      az: "Timsah dişi (Crocodile Dentist)",
    },
    players: {
      ru: "2–6 игроков",
      en: "2–6 Players",
      az: "2–6 oyunçu",
    },
    description: {
      ru: "Напряжённая и смешная проверка нервов: нажимайте на зубы крокодильчика по очереди и постарайтесь не попасть на ловушку!",
      en: "Pure nerve-wracking comedy — take turns pressing the crocodile's teeth without triggering the snap.",
      az: "Növbə ilə timsahın dişlərinə toxunun və tələyə düşməməyə çalışın!",
    },
    highlights: {
      ru: ["Море смеха", "Проверка реакции"],
      en: ["Pure Laughter", "Reflex Tension"],
      az: ["Əyləncəli gərginlik", "Sürətli reaksiya"],
    },
    illustration: "crocodile",
    photoFilenameHint: "Crocodile Dentist.jpeg",
    matchTokens: ["crocodiledentist", "crocodile"],
  },
  {
    id: "x-buzzer",
    category: "company",
    badge: {
      ru: "Игра в компании",
      en: "Company Game",
      az: "Şirkət oyunu",
    },
    title: {
      ru: "X-Buzzer (игра с кнопкой)",
      en: "X-Buzzer",
      az: "X-Buzzer (düymə oyunu)",
    },
    players: {
      ru: "2–8 игроков",
      en: "2–8 Players",
      az: "2–8 oyunçu",
    },
    description: {
      ru: "Молниеносная викторина и соревнование на скорость реакции: кто первый нажмёт на кнопку и ответит точнее всех?",
      en: "High-energy buzzer trivia and lightning reflex battles — hit the button first to steal the round for your team.",
      az: "Sürət və reaksiya yarışması — suala cavab vermək üçün düyməni hamıdan tez basın!",
    },
    highlights: {
      ru: ["Кнопка на скорость", "Командные баттлы"],
      en: ["Speed Buzzer", "Team Trivia"],
      az: ["Sürət düyməsi", "Komanda yarışı"],
    },
    illustration: "xbuzzer",
    photoFilenameHint: "X-Buzzer.jpeg",
    matchTokens: ["xbuzzer", "buzzer"],
  },
  {
    id: "domino",
    category: "company",
    badge: {
      ru: "Игра в компании",
      en: "Company Game",
      az: "Şirkət oyunu",
    },
    title: {
      ru: "Домино (Domino)",
      en: "Domino",
      az: "Domino",
    },
    players: {
      ru: "2–4 игрока",
      en: "2–4 Players",
      az: "2–4 oyunçu",
    },
    description: {
      ru: "Традиционная настольная классика за чашкой свежего чая или кофе — командные пары 2 на 2 и точный расчёт.",
      en: "The timeless tabletop favorite best played in 2v2 pairs over hot tea and coffee — sharp counting and smooth rhythm.",
      az: "İsti çay və qəhvə ilə 2-yə 2 komanda şəklində oynanan əfsanəvi masaüstü klassika.",
    },
    highlights: {
      ru: ["Парная 2×2 классика", "Чайные вечера"],
      en: ["2v2 Pairs", "Classic Tiles"],
      az: ["2×2 cütlüklər", "Klassik daşlar"],
    },
    illustration: "domino",
    photoFilenameHint: "domino.jpeg",
    matchTokens: ["domino", "dominoes"],
  },
  {
    id: "monopoly",
    category: "company",
    badge: {
      ru: "Игра в компании",
      en: "Company Game",
      az: "Şirkət oyunu",
    },
    title: {
      ru: "Монополия (Monopoly)",
      en: "Monopoly",
      az: "Monopoliya (Monopoly)",
    },
    players: {
      ru: "2–6 игроков",
      en: "2–6 Players",
      az: "2–6 oyunçu",
    },
    description: {
      ru: "Торгуйтесь, скупайте кварталы, стройте отели и заключайте хитрые сделки в легендарной экономической битве за стол.",
      en: "Negotiate deals, collect sets, build hotels, and outsmart the entire table in the ultimate economic showdown.",
      az: "Sövdələşmələr qurun, ərazilər alın və masa arxasında əsl iqtisadi imperiya yaradın.",
    },
    highlights: {
      ru: ["Сделки и стратегия", "Долгие вечера"],
      en: ["Deals & Strategy", "Iconic Board"],
      az: ["Sövdələşmələr", "Klassik strategiya"],
    },
    defaultImage: "/images/activity-boardgames.jpg",
    illustration: "monopoly",
    photoFilenameHint: "Monopoly.jpeg",
    matchTokens: ["monopoly"],
  },
  {
    id: "chess",
    category: "company",
    badge: {
      ru: "Игра в компании",
      en: "Company Game",
      az: "Şirkət oyunu",
    },
    title: {
      ru: "Шахматы (Chess)",
      en: "Chess",
      az: "Şahmat (Chess)",
    },
    players: {
      ru: "2 игрока",
      en: "2 Players",
      az: "2 oyunçu",
    },
    description: {
      ru: "Стильные утяжелённые шахматные наборы и спокойные столики для глубоких партий, блица и дружеских реваншей.",
      en: "Weighted architectural chess sets and serene corners crafted for thoughtful classics, fast blitz, and rematches.",
      az: "Düşündürücü klassik partiyalar və sürətli blits matçları üçün zərif şahmat dəstləri.",
    },
    highlights: {
      ru: ["Утяжелённые фигуры", "Блиц и классика"],
      en: ["Weighted Sets", "Blitz & Classic"],
      az: ["Klassik fiqurlar", "Blits və klassik"],
    },
    defaultImage: "/images/activity-chess.jpg",
    illustration: "chess",
    photoFilenameHint: "Chess.jpeg",
    matchTokens: ["chess"],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-ps-vip",
    category: "playstation",
    title: {
      ru: "PlayStation VIP Кабинет",
      en: "PlayStation VIP Cabin",
      az: "PlayStation VIP Otağı",
    },
    zone: {
      ru: "VIP PlayStation",
      en: "VIP PlayStation",
      az: "VIP PlayStation",
    },
    description: {
      ru: "Уединённый лаунж-кабинет с большим экраном и мягким диваном для вашей компании.",
      en: "Private sound-cushioned booth with large display and plush lounge seating for your crew.",
      az: "Dostlarınız üçün böyük ekranlı və yumşaq divanlı qapalı VIP kabinet.",
    },
    image: "/images/activity-playstation.jpg",
    aspect: "wide",
  },
  {
    id: "gal-boardgames-shelf",
    category: "tabletop",
    title: {
      ru: "Коллекция настольных игр",
      en: "Board Games Vault",
      az: "Stolüstü Oyunlar Kolleksiyası",
    },
    zone: {
      ru: "Настольные игры",
      en: "Board Games",
      az: "Stolüstü oyunlar",
    },
    description: {
      ru: "Множество интересных игр для компании: UNO, Мафия, Лото, Монополия, Домино, Шахматы и многое другое.",
      en: "Many interesting games for friends, including UNO, Mafia, Lotto, Monopoly, Domino, Chess, and more.",
      az: "UNO, Mafiya, Loto, Monopoliya, Domino, Şahmat və digər məşhur şirkət oyunları.",
    },
    image: "/images/gallery-boardgames-shelf.jpg",
    aspect: "standard",
  },
  {
    id: "gal-friends",
    category: "lounge",
    title: {
      ru: "Вечера с друзьями",
      en: "Evenings With Friends",
      az: "Dostlarla Axşamlar",
    },
    zone: {
      ru: "Общая зона",
      en: "Social Lounge",
      az: "Sosial zona",
    },
    description: {
      ru: "Живой смех, ароматный чай и кофе за общими столиками без лишней суеты.",
      en: "Warm laughs, specialty tea and coffee around shared tables in a relaxed setting.",
      az: "Rahat mühitdə isti çay, qəhvə və dostlarla unudulmaz söhbətlər.",
    },
    image: "/images/gallery-friends-night.jpg",
    aspect: "wide",
  },
  {
    id: "gal-ps-standard",
    category: "playstation",
    title: {
      ru: "Обычный PlayStation-кабинет",
      en: "Standard PlayStation Cabin",
      az: "Standart PlayStation otağı",
    },
    zone: {
      ru: "Интерьер",
      en: "Interior",
      az: "İnteryer",
    },
    description: {
      ru: "Фото обычного PlayStation-кабинета Vaybik.",
      en: "A look inside Vaybik's standard PlayStation cabin.",
      az: "Vaybik-in standart PlayStation otağından görüntü.",
    },
    image: "/images/psfoto2.jpeg",
    aspect: "standard",
  },
  {
    id: "gal-chess",
    category: "tabletop",
    title: {
      ru: "Уголок для шахмат и стратегий",
      en: "Chess & Strategy Corner",
      az: "Şahmat və Strategiya Güncü",
    },
    zone: {
      ru: "Шахматы",
      en: "Chess",
      az: "Şahmat",
    },
    description: {
      ru: "Спокойный уголок для красивых шахматных партий и настольных дуэлей.",
      en: "Quiet tabletop corner tailored for crisp chess games and friendly rematches.",
      az: "Sakit atmosferdə şahmat partiyaları və dost rəqabətləri üçün xüsusi günc.",
    },
    image: "/images/activity-chess.jpg",
    aspect: "standard",
  },
  {
    id: "gal-tabletop",
    category: "tabletop",
    title: {
      ru: "Детали и атмосфера",
      en: "Tabletop Craft & Details",
      az: "Oyun Masası Detalları",
    },
    zone: {
      ru: "Игровые столы",
      en: "Game Tables",
      az: "Oyun masaları",
    },
    description: {
      ru: "Карточные наборы, фишки, кубики и уютное освещение для долгих партий.",
      en: "Curated cards, dice, and cozy lighting designed for hours of comfortable play.",
      az: "Uzun və rahat oyun axşamları üçün kartlar, zərlər və zərif işıqlandırma.",
    },
    image: "/images/activity-boardgames.jpg",
    aspect: "standard",
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-seed-1",
    name: "Rashad Mammadov",
    rating: 5,
    favoriteZone: "PlayStation VIP",
    comment:
      "Атмосфера просто топ! Взяли с друзьями VIP PlayStation кабинет, потом перешли на Мафию и UNO — время пролетело незаметно.",
    createdAt: "2026-11-28T20:30:00.000Z",
  },
  {
    id: "rev-seed-2",
    name: "Leyla Huseynova",
    rating: 5,
    favoriteZone: "Мафия и UNO",
    comment:
      "Çox səmimi və rahat anticafe-dir. Dostlarla Monopoly, Loto və Crocodile Dentist oynadıq, çay və qəhvə də əla idi.",
    createdAt: "2026-12-01T22:15:00.000Z",
  },
  {
    id: "rev-seed-3",
    name: "Tural Karimli",
    rating: 5,
    favoriteZone: "PlayStation Standard",
    comment:
      "Very clean lounge with great hospitality. Played FIFA in the standard PlayStation room and finished the night with Chess and Domino.",
    createdAt: "2026-12-04T19:45:00.000Z",
  },
  {
    id: "rev-seed-4",
    name: "Ayan Safarova",
    rating: 5,
    favoriteZone: "Настольные игры",
    comment:
      "Очень уютно, светло и комфортно. X-Buzzer и Connect 4 зашли всей компании, обязательно вернёмся на выходных!",
    createdAt: "2026-12-06T18:10:00.000Z",
  },
];
