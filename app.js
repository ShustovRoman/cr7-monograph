/* ==========================================================================
   CRISTIANO RONALDO — INTERACTIVE MONOGRAPH ENGINE
   View Transitions API · Dynasty Archive · SVG Elevation Physics · Native Dialog
   ========================================================================== */

const ERAS = {
  sporting: {
    years: "2002 — 2003",
    photo: "assets/photos/lisbon-night.jpg",
    goalsPill: "5",
    apps: "31",
    goals: "5",
    ratio: "0.16",
    ru: {
      club: "Sporting CP",
      tag: "ЛИССАБОН · ЖОЗЕ АЛВАЛАДЕ · № 28",
      headline: "Семнадцатилетний дебют и вечер, переписавший европейский трансферный рынок",
      story:
        "Выпускник академии Алкошете впервые вышел в основе и оформил дубль против «Морейренсе». Шестого августа 2003 года на открытии нового стадиона «Жозе Алваладе» против «Манчестер Юнайтед» игроки сэра Алекса Фергюсона в самолёте потребовали подписать его немедленно.",
      alt: "Ночная панорама Лиссабона и моста через реку Тежу"
    },
    en: {
      club: "Sporting CP",
      tag: "LISBON · JOSÉ ALVALADE · NO. 28",
      headline: "Teenage breakthrough and the August night that forced Manchester's hand",
      story:
        "Graduating from the Alcochete academy, he scored twice on his league debut before dismantling Manchester United at the inauguration of Estádio José Alvalade on 6 August 2003 — prompting Sir Alex Ferguson to close the signing before leaving Lisbon.",
      alt: "Night panorama of Lisbon and the Tagus river bridge"
    }
  },
  manutd: {
    years: "2003–2009 · 2021–2022",
    photo: "assets/photos/soccer-goal.jpg",
    goalsPill: "145",
    apps: "346",
    goals: "145",
    ratio: "0.42",
    ru: {
      club: "Manchester United",
      tag: "МАНЧЕСТЕР · ОЛД ТРАФФОРД · № 7",
      headline: "Наследие седьмого номера, три титула Премьер-лиги и первый «Золотой мяч»",
      story:
        "Под руководством сэра Алекса Фергюсона превратился из флангового дриблёра в совершенную машину завершения атак. Победный финал Лиги чемпионов 2008 года, 31 гол за сезон АПЛ, «Золотая бутса» Европы и триумфальное возвращение на «Олд Траффорд» двенадцать лет спустя.",
      alt: "Футбольные ворота и сетка на ночном стадионе под светом прожекторов"
    },
    en: {
      club: "Manchester United",
      tag: "MANCHESTER · OLD TRAFFORD · NO. 7",
      headline: "Inheriting the sacred No. 7, three Premier League crowns and a first Ballon d'Or",
      story:
        "Forged under Sir Alex Ferguson from touchline showman into ruthless complete forward: the 2008 Champions League triumph, a 31-goal Premier League Golden Boot campaign, his first Ballon d'Or, and an electric second act at Old Trafford.",
      alt: "Association football goal net on a stadium pitch under night floodlights"
    }
  },
  real: {
    years: "2009–2018",
    photo: "assets/photos/soccer-floodlights.jpg",
    goalsPill: "450",
    apps: "438",
    goals: "450",
    ratio: "1.03",
    ru: {
      club: "Real Madrid",
      tag: "МАДРИД · САНТЬЯГО БЕРНАБЕУ · 1.03 ГОЛА ЗА МАТЧ",
      headline: "450 голов в 438 матчах: статистическая аномалия в истории мирового футбола",
      story:
        "Абсолютный бомбардир в истории королевского клуба. Четыре кубка Лиги чемпионов за пять лет, включая беспрецедентный хет-трик титулов (2016, 2017, 2018), рекордные 17 мячей за один розыгрыш ЛЧ и четыре «Золотых мяча» в белой футболке.",
      alt: "Освещённое ночными прожекторами футбольное поле с высоты трибун"
    },
    en: {
      club: "Real Madrid",
      tag: "MADRID · SANTIAGO BERNABÉU · 1.03 GOALS PER GAME",
      headline: "450 goals in 438 appearances: a statistical anomaly unmatched in modern sport",
      story:
        "All-time leading scorer in Real Madrid history. Four UEFA Champions League titles in five seasons including the historic three-peat (2016–2018), an untouched single-season record of 17 UCL goals, and four Ballons d'Or in Madrid white.",
      alt: "Floodlit football pitch viewed from high above at night"
    }
  },
  juventus: {
    years: "2018 — 2021",
    photo: "assets/photos/horology-stone.jpg",
    goalsPill: "101",
    apps: "134",
    goals: "101",
    ratio: "0.75",
    ru: {
      club: "Juventus",
      tag: "ТУРИН · АЛЬЯНЦ СТЭДИУМ · 101 ГОЛ ЗА 3 СЕЗОНА",
      headline: "Самый быстрый век в истории Турина и два чемпионских титула Серии А",
      story:
        "Стал первым футболистом в истории «Ювентуса», пробившим отметку в 100 официальных голов всего за три сезона. Два Скудетто, титул Capocannoniere Серии А, Кубок Италии и легендарный хет-трик в ответном матче плей-офф ЛЧ против мадридского «Атлетико».",
      alt: "Прецизионный стальной хронограф на чёрном базальтовом камне"
    },
    en: {
      club: "Juventus",
      tag: "TURIN · ALLIANZ STADIUM · 101 GOALS IN 3 SEASONS",
      headline: "Fastest centurion in Juventus history across three Italian campaigns",
      story:
        "First player in Juventus history to surpass 100 official goals within his opening three seasons: back-to-back Serie A titles, the Capocannoniere crown, Coppa Italia silverware, and an unforgettable Champions League hat-trick comeback against Atlético Madrid.",
      alt: "Precision steel chronograph resting on black basalt stone"
    }
  },
  alnassr: {
    years: "2023–2026",
    photo: "assets/photos/soccer-player.jpg",
    goalsPill: "144",
    apps: "167",
    goals: "144",
    ratio: "0.86",
    ru: {
      club: "Al-Nassr",
      tag: "ЭР-РИЯД · АЛЬ-АВВАЛ ПАРК · ШТУРМ 1 000 ГОЛОВ",
      headline: "Тектонический сдвиг футбольной карты Востока и финишная прямая к тысяче голов",
      story:
        "Трансфер, открывший новую глобальную лигу для звёзд первой величины. Победный дубль в финале Кубка арабских чемпионов, подряд выигранные «Золотые бутсы» чемпионата и 144 забитых мяча на пути к историческому рубежу в 1 000 официальных голов.",
      alt: "Футболист с мячом на газоне вечернего стадиона"
    },
    en: {
      club: "Al-Nassr",
      tag: "RIYADH · AL-AWWAL PARK · PURSUIT OF 1,000",
      headline: "Redrawing the global football axis while closing within nine goals of 1,000",
      story:
        "A seismic move that reshaped international transfer gravity: a match-winning brace in the Arab Club Champions Cup final, consecutive league Golden Boots, and 144 goals propelling his tally to 991 official senior strikes.",
      alt: "Footballer standing with a match ball on stadium turf"
    }
  },
  portugal: {
    years: "2003–2026",
    photo: "assets/photos/portugal-flag.jpg",
    goalsPill: "146",
    apps: "234",
    goals: "146",
    ratio: "0.62",
    ru: {
      club: "Portugal Seleção",
      tag: "ПОРТУГАЛИЯ · 234 МАТЧА · МИРОВОЙ РЕКОРД СБОРНЫХ",
      headline: "146 голов за национальную сборную, золото Евро-2016 и два кубка Лиги наций",
      story:
        "До его дебюта у Португалии не было ни одного взрослого международного трофея. Капитанская эпоха принесла стране долгожданный титул чемпиона Европы в Париже (2016), две победы в Лиге наций УЕФА (2019, 2025) и вечный мировой рекорд по матчам и голам за сборную.",
      alt: "Государственный флаг и герб Португалии крупным планом"
    },
    en: {
      club: "Portugal Seleção",
      tag: "PORTUGAL · 234 CAPS · ALL-TIME INTERNATIONAL RECORD",
      headline: "146 international goals, Euro 2016 glory and two UEFA Nations League crowns",
      story:
        "Before his captaincy, Portugal had never lifted a major senior trophy. Twenty-three years later, he closed his international chapter with Euro 2016 in Paris, two Nations League titles (2019, 2025), and the all-time men's records for both caps and goals.",
      alt: "Portuguese national flag and armillary sphere crest close-up"
    }
  }
};

const JUMPS = {
  turin2018: {
    heightM: "2.38",
    yCoord: 103,
    labelY: 132,
    arcPath: "M 90 265 Q 250 53 390 103",
    clearance: "-0.06 m",
    hang: "0.78 s",
    ru: {
      match: "Удар через себя · «Ювентус» против «Реала» (Турин, 03.04.2018)",
      note: "Точка контакта стопы с мячом: 2,38 м над газоном (всего на 6 см ниже перекладины ворот ФИФА). Стадион в Турине проводил гол стоячей овацией.",
      svgLabel: "КОНТАКТ СТОПЫ · 2.38 М"
    },
    en: {
      match: "Overhead Bicycle Kick · Juventus vs Real Madrid (Turin, 03.04.2018)",
      note: "Right-boot impact measured 2.38 m above the turf, just 6 cm shy of the regulation FIFA crossbar, earning a standing ovation from Turin's home crowd.",
      svgLabel: "BOOT CONTACT · 2.38 M"
    }
  },
  madrid2013: {
    heightM: "2.93",
    yCoord: 56,
    labelY: 36,
    arcPath: "M 90 265 Q 245 14 390 56",
    clearance: "+0.49 m",
    hang: "0.87 s",
    ru: {
      match: "Вертикальный прыжок · «Реал Мадрид» против «МЮ» (13.02.2013)",
      note: "Абсолютный пик головы на высоте 2,93 м (чистый отрыв от газона 106 см, выше среднего показателя игроков НБА) на «Сантьяго Бернабеу».",
      svgLabel: "ПИК ПРЫЖКА · 2.93 М (+49 СМ)"
    },
    en: {
      match: "Header Peak · Real Madrid vs Manchester United (Bernabéu, 13.02.2013)",
      note: "Head apex tracked at 2.93 m: a 106 cm vertical leap, 49 cm above the crossbar and exceeding the NBA combine average.",
      svgLabel: "APEX · 2.93 M (+49 CM)"
    }
  },
  genoa2019: {
    heightM: "2.56",
    yCoord: 88,
    labelY: 68,
    arcPath: "M 90 265 Q 248 36 390 88",
    clearance: "+0.12 m",
    hang: "0.92 s",
    ru: {
      match: "Зависание в воздухе · «Сампдория» против «Ювентуса» (Генуя, 18.12.2019)",
      note: "Удар головой на высоте 2,56 м с фазой безопорного зависания 0,92 секунды, на 12 сантиметров выше уровня верхней перекладины ворот.",
      svgLabel: "ЗАВИСАНИЕ 0.92 С · 2.56 М"
    },
    en: {
      match: "0.92s Hang-Time Header · Sampdoria vs Juventus (Genoa, 18.12.2019)",
      note: "Forehead contact at 2.56 m with 0.92 seconds of airborne suspension, 12 cm clear above regulation crossbar elevation.",
      svgLabel: "0.92S SUSPENSION · 2.56 M"
    }
  }
};

const I18N = {
  ru: {
    skip: "Перейти к содержанию",
    navDynasty: "Династия",
    navPhysics: "Физика 2.38 м",
    navEmpire: "Холдинг CR7 SA",
    navOrigin: "Мадейра",
    ctaPrivate: "Частный запрос",
    heroStamp: "ОФИЦИАЛЬНАЯ МОНОГРАФИЯ И ПРЕДСТАВИТЕЛЬСКОЕ ДОСЬЕ · ДЕКАБРЬ 2026",
    heroLead:
      "Двадцать четыре сезона бескомпромиссной дисциплины. Пять «Золотых мячей», пять кубков Лиги чемпионов УЕФА и частная глобальная экосистема на стыке большого спорта, гостиничной архитектуры и технологий долголетия.",
    heroBtnArchive: "Исследовать династию",
    heroBtnDossier: "Связаться с офисом CR7",
    teleTitle: "Путь к 1 000 официальных голов (матчи высшего уровня)",
    teleRemain: "Осталось 9 голов · 99,1%",
    teleBadge: "МИРОВОЙ РЕКОРД ФИФА",
    bandTitle: "Абсолютные цифры в истории мирового футбола",
    bandNote:
      "Каждый показатель верифицирован в официальных клубных турнирах и матчах национальной сборной Португалии с августа 2002 года.",
    m1Label: "Официальный гол в карьере",
    m1Detail: "Клубы (845) и сборная Португалии (146) в ~1 350 матчах",
    m2Label: "Голов в Лиге чемпионов УЕФА",
    m2Detail: "5 кубков ЛЧ · 7 сезонов в статусе лучшего снайпера турнира",
    m3Label: "Голов за сборную Португалии",
    m3Detail: "234 матча · Чемпион Евро-2016 и двукратный победитель Лиги наций",
    m4Label: "Ballon d’Or и 4 «Золотые бутсы»",
    m4Detail: "Единственный игрок, забивавший 50+ мячей шесть сезонов подряд",
    dynastyHeading: "Шесть глав футбольной династии",
    dynastySub:
      "Выберите клубную эпоху или национальную сборную, чтобы открыть тактическую сводку, результативность и ключевые трофеи периода.",
    metricApps: "Официальных матчей",
    metricGoals: "Забитых мячей",
    metricRatio: "Голов в среднем за игру",
    physicsHeading: "Геометрия полёта над перекладиной",
    physicsSub:
      "Сравнение трёх зафиксированных прыжков Криштиану Роналду относительно стандарта ворот ФИФА (высота перекладины: 2,44 м).",
    svgCrossbar: "ПЕРЕКЛАДИНА ВОРОТ ФИФА · 2.44 М",
    svgPitch: "УРОВЕНЬ ГАЗОНА · 0.00 М",
    physicsQuote: "«Талант без ежедневной одержимости работой пуст. Рекорды не преследуют меня: я строю режим, в котором они неизбежны».",
    physicsCite: "Криштиану Роналду · Архив CR7",
    empireHeading: "Частный холдинг и архитектура брендов CR7 SA",
    empireSub:
      "Диверсифицированный портфель активов с головным офисом в Лиссабоне: гостиничная недвижимость, европейский фарфор с двухсотлетней историей, биотехнологии восстановления и глобальная медиастудия.",
    f1Sector: "ГОСТИНИЧНАЯ НЕДВИЖИМОСТЬ · JV 50/50",
    f1Title: "Pestana CR7 Lifestyle Hotels",
    f1Desc:
      "Совместная сеть дизайнерских отелей с Pestana Hotel Group в главных деловых и туристических столицах мира, включая строящийся флагман на 210 номеров на Левом берегу Парижа.",
    f1Cities: "Фуншал · Лиссабон · Мадрид (Gran Vía) · Нью-Йорк · Марракеш · Париж (2027)",
    f2Sector: "НАСЛЕДИЕ И ПРЕДМЕТНЫЙ ДИЗАЙН",
    f2Title: "Vista Alegre, Parfums & Haute Objects",
    f2Desc:
      "Акционерное участие в исторической португальской мануфактуре фарфора и хрусталя Vista Alegre & Bordallo Pinheiro (осн. 1824), парфюмерный дом CR7 Fragrances, коллекции оптики и аксессуаров.",
    f2Cities: "Лиссабон · Авейру · Милан · Дубай",
    f3Sector: "БИОТЕХНОЛОГИИ И ДОЛГОЛЕТИЕ",
    f3Title: "WHOOP, Bioniq, Insparya & AVA CR7",
    f3Desc:
      "Стратегический капитал в персонализированной биометрии крови Bioniq и носимой телеметрии WHOOP, сооснователь сети медицинских клиник Insparya (15+ центров), оборудование криовосстановления AVA CR7 и платформа Erakulis.",
    f3Cities: "Телеметрия · Персональные нутриенты · Клиническая медицина",
    f4Sector: "ГЛОБАЛЬНАЯ МЕДИАИМПЕРИЯ",
    f4Title: "UR · Cristiano Studio & 1 млрд+ аудитории",
    f4Desc:
      "Собственная медиастудия, побившая мировой рекорд скорости роста (1 миллион подписчиков за 90 минут, 83,8 млн+ на YouTube) и крупнейшая персональная цифровая экосистема на планете.",
    f4Cities: "YouTube 83.8M+ · Instagram 645M+ · Суммарный охват 1B+",
    originTitle: "Точка отсчёта: Фуншал, остров Мадейра",
    originProse:
      "Пятое февраля 1985 года, квартал Санту-Антониу на отвесных вулканических склонах Атлантики. Там, где узкие улицы обрываются в океан, формировался характер, превративший мальчика с острова в человека, чьим именем назван международный аэропорт Мадейры.",
    of1Key: "Дата и место рождения",
    of1Val: "05.02.1985 · Фуншал, Мадейра",
    of2Key: "Координаты музея CR7",
    of2Val: "32°38′42″ N · 16°54′30″ W",
    of3Key: "Государственные награды",
    of3Val: "Великий офицер ордена Инфанта дона Энрике",
    of4Key: "Штаб-квартира холдинга",
    of4Val: "Авенида да Либердаде, Лиссабон",
    footerCall: "Представительство, коммерческие партнёрства и пресса",
    footerOffices:
      "Прямые запросы для глобальных брендов, инвестиционных фондов, аккредитованных медиа и консьерж-службы Pestana CR7 обрабатываются через центральный офис в Лиссабоне.",
    footerBtn: "Отправить официальный запрос",
    footerCopy: "© 2026 CR7 SA · Лиссабон · Фуншал · Эр-Рияд. Все права защищены.",
    footerCredits: "Фотографии: архив архитектурной и репортажной съёмки Unsplash.",
    dlgTitle: "Закрытый деск представительства CR7",
    dlgSub: "Запрос направляется профильному директору (коммерция, медиа, инвестиции или hospitality).",
    lblName: "Имя и должность",
    phName: "Алексей Волков, партнёр",
    lblOrg: "Компания или издание",
    phOrg: "Холдинг / медиа",
    lblEmail: "Корпоративный e-mail",
    phEmail: "partner@company.example",
    lblTopic: "Направление запроса",
    opt1: "Глобальное амбассадорство и бренд-партнёрство",
    opt2: "Инвестиции и совместные предприятия (CR7 SA)",
    opt3: "Запрос интервью / пресс-досье (UR · Cristiano)",
    opt4: "VIP-консьерж Pestana CR7 Lifestyle Hotels",
    lblBrief: "Краткий меморандум",
    phBrief: "Опишите суть предложения, регион и предполагаемые сроки...",
    btnSubmit: "Зарегистрировать обращение",
    errRequired: "Заполните это поле для регистрации меморандума.",
    errEmail: "Укажите корректный корпоративный адрес электронной почты.",
    rcptTitle: "МЕМОРАНДУМ ПРИНЯТ В ОБРАБОТКУ · ",
    rcptMsg:
      "Ваше обращение передано в секретариат CR7 SA (Лиссабон). Ответ профильного департамента поступает в течение 48 рабочих часов.",
    rcptClose: "Закрыть окно",
    ariaHome: "Криштиану Роналду CR7: наверх",
    ariaNav: "Основная навигация",
    ariaRoad: "Путь к 1000 официальных голов",
    ariaChapters: "Главы карьеры",
    ariaJumps: "Выбор прыжка",
    ariaSvg: "Схема высоты прыжка относительно ворот ФИФА",
    ariaChannels: "Официальные платформы",
    ariaCloseDlg: "Закрыть диалог"
  },
  en: {
    skip: "Skip to main content",
    navDynasty: "Dynasty",
    navPhysics: "2.38m Physics",
    navEmpire: "CR7 SA Holdings",
    navOrigin: "Madeira",
    ctaPrivate: "Private Desk",
    heroStamp: "OFFICIAL MONOGRAPH & EXECUTIVE DOSSIER · DECEMBER 2026",
    heroLead:
      "Twenty-four seasons of relentless discipline. Five Ballons d'Or, five UEFA Champions League titles, and a sovereign global ecosystem spanning elite sport, architectural hospitality, and human longevity.",
    heroBtnArchive: "Explore Career Dynasty",
    heroBtnDossier: "Contact Executive Office",
    teleTitle: "The Road to 1,000 Official Senior Goals",
    teleRemain: "9 goals remaining · 99.1%",
    teleBadge: "ALL-TIME FIFA RECORD",
    bandTitle: "Unmatched Benchmarks in World Football History",
    bandNote:
      "Every figure verified across official senior club competitions and Portugal senior international fixtures since August 2002.",
    m1Label: "Official Senior Career Goals",
    m1Detail: "Club competitions (845) & Portugal senior team (146) across ~1,350 matches",
    m2Label: "UEFA Champions League Goals",
    m2Detail: "5× UCL champion · 7× tournament top goalscorer",
    m3Label: "International Goals for Portugal",
    m3Detail: "234 caps · Euro 2016 champion & 2× UEFA Nations League winner",
    m4Label: "Ballon d’Or & 4 Golden Shoes",
    m4Detail: "Only footballer to score 50+ official goals in six consecutive seasons",
    dynastyHeading: "Six Chapters of a Footballing Dynasty",
    dynastySub:
      "Select any club era or the Portuguese national team to inspect match output, scoring efficiency, and defining silverware.",
    metricApps: "Official Appearances",
    metricGoals: "Official Goals",
    metricRatio: "Goals per Match Ratio",
    physicsHeading: "Aerodynamics Above the Crossbar",
    physicsSub:
      "Measured elevation telemetry of three iconic Cristiano Ronaldo leaps benchmarked against a regulation 2.44 m FIFA crossbar.",
    svgCrossbar: "REGULATION FIFA CROSSBAR · 2.44 M",
    svgPitch: "PITCH TURF DATUM · 0.00 M",
    physicsQuote: "“Talent without daily obsession is nothing. Records do not chase me: I engineer the discipline that makes them inevitable.”",
    physicsCite: "Cristiano Ronaldo · CR7 Monograph Archive",
    empireHeading: "CR7 SA Private Holdings & Brand Architecture",
    empireSub:
      "A Lisbon-headquartered portfolio uniting lifestyle hotel real estate, two-century Portuguese porcelain heritage, biometric longevity, and global direct-to-audience media.",
    f1Sector: "HOSPITALITY REAL ESTATE · 50/50 JV",
    f1Title: "Pestana CR7 Lifestyle Hotels",
    f1Desc:
      "Architectural lifestyle hotels co-owned with Pestana Hotel Group across premier global capitals, anchored by an upcoming 210-key Left Bank flagship in Paris.",
    f1Cities: "Funchal · Lisbon · Madrid (Gran Vía) · New York · Marrakech · Paris (2027)",
    f2Sector: "HERITAGE & HAUTE OBJECTS",
    f2Title: "Vista Alegre, Parfums & Bespoke Goods",
    f2Desc:
      "Equity stake in storied Portuguese porcelain and crystal house Vista Alegre & Bordallo Pinheiro (est. 1824), alongside CR7 Fragrances, eyewear, and tailored essentials.",
    f2Cities: "Lisbon · Aveiro · Milan · Dubai",
    f3Sector: "BIOMETRICS & HUMAN LONGEVITY",
    f3Title: "WHOOP, Bioniq, Insparya & AVA CR7",
    f3Desc:
      "Strategic investor in personalized blood-biomarker nutrition Bioniq and wearable telemetry leader WHOOP, co-founder of Insparya medical clinics, AVA CR7 recovery systems, and Erakulis.",
    f3Cities: "Strain Telemetry · Blood Biomarkers · Clinical Restoration",
    f4Sector: "DIRECT MEDIA STUDIO",
    f4Title: "UR · Cristiano Studio & 1B+ Reach",
    f4Desc:
      "Independent media studio that shattered world audience records (1 million subscribers in 90 minutes, 83.8M+ on YouTube) backed by the largest personal digital footprint on Earth.",
    f4Cities: "YouTube 83.8M+ · Instagram 645M+ · Combined Reach 1B+",
    originTitle: "Point of Origin: Funchal, Madeira Island",
    originProse:
      "Born 5 February 1985 in the hillside parish of Santo António above the dark Atlantic. Carved into volcanic basalt cliffs, the island forged the resilience of the athlete whose name now stands across Madeira's International Airport.",
    of1Key: "Born",
    of1Val: "05.02.1985 · Funchal, Madeira",
    of2Key: "Museu CR7 Coordinates",
    of2Val: "32°38′42″ N · 16°54′30″ W",
    of3Key: "State Honour",
    of3Val: "Grand Officer, Order of Prince Henry",
    of4Key: "Holding Headquarters",
    of4Val: "Avenida da Liberdade, Lisbon",
    footerCall: "Executive Representation, Partnerships & Press",
    footerOffices:
      "Direct memoranda from global brands, institutional partners, accredited media, and Pestana CR7 private concierge are routed through the Lisbon executive desk.",
    footerBtn: "Submit Official Memorandum",
    footerCopy: "© 2026 CR7 SA · Lisbon · Funchal · Riyadh. All rights reserved.",
    footerCredits: "Photography via Unsplash architectural and sports editorial archive.",
    dlgTitle: "CR7 Private Representation Desk",
    dlgSub: "Routed directly to the relevant division director (Commercial, Ventures, Media, or Hospitality).",
    lblName: "Full Name & Title",
    phName: "Elena Vance, Partner",
    lblOrg: "Organization or Publication",
    phOrg: "Holding / Media",
    lblEmail: "Corporate Email",
    phEmail: "partner@company.example",
    lblTopic: "Inquiry Division",
    opt1: "Global Brand Partnership & Ambassadorship",
    opt2: "Private Equity & Joint Ventures (CR7 SA)",
    opt3: "Accredited Press & UR · Cristiano Media",
    opt4: "Pestana CR7 Private Suites Concierge",
    lblBrief: "Executive Summary",
    phBrief: "Outline scope, territory, and proposed timeline...",
    btnSubmit: "Register Memorandum",
    errRequired: "Please complete this field to register your inquiry.",
    errEmail: "Please provide a valid corporate email address.",
    rcptTitle: "MEMORANDUM REGISTERED · ",
    rcptMsg:
      "Your dossier has been logged with the CR7 SA Secretariat (Lisbon). Division counsel responds within 48 business hours.",
    rcptClose: "Close Desk",
    ariaHome: "Cristiano Ronaldo CR7: back to top",
    ariaNav: "Primary navigation",
    ariaRoad: "Road to 1000 official goals",
    ariaChapters: "Career chapters",
    ariaJumps: "Select jump telemetry",
    ariaSvg: "Jump elevation diagram against FIFA crossbar",
    ariaChannels: "Verified official platforms",
    ariaCloseDlg: "Close dialog"
  }
};

let currentLang = "ru";
let currentEra = "real";
let currentJump = "turin2018";

function withTransition(fn) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !prefersReduced) {
    document.startViewTransition(fn);
  } else {
    fn();
  }
}

function renderEra(eraKey) {
  currentEra = eraKey;
  const data = ERAS[eraKey];
  const copy = data[currentLang];

  document.querySelectorAll(".era-btn").forEach((btn) => {
    const active = btn.dataset.era === eraKey;
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  const img = document.getElementById("eraImage");
  img.src = data.photo;
  img.alt = copy.alt;

  document.getElementById("eraVisualTag").textContent = copy.tag;
  document.getElementById("eraHeadline").textContent = copy.headline;
  document.getElementById("eraStory").textContent = copy.story;
  document.getElementById("eraApps").textContent = data.apps;
  document.getElementById("eraGoals").textContent = data.goals;
  document.getElementById("eraRatio").textContent = data.ratio;
}

function renderJump(jumpKey) {
  currentJump = jumpKey;
  const data = JUMPS[jumpKey];
  const copy = data[currentLang];

  document.querySelectorAll(".jump-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.jump === jumpKey ? "true" : "false");
  });

  const laser = document.getElementById("svgLaserLine");
  const dot = document.getElementById("svgApexDot");
  const pulse = document.getElementById("svgApexRing");
  const label = document.getElementById("svgApexLabel");
  const arc = document.getElementById("svgTrajectoryArc");

  laser.setAttribute("y1", data.yCoord);
  laser.setAttribute("y2", data.yCoord);
  dot.setAttribute("cy", data.yCoord);
  pulse.setAttribute("cy", data.yCoord);
  label.setAttribute("y", data.labelY);
  label.textContent = copy.svgLabel;
  arc.setAttribute("d", data.arcPath);

  document.getElementById("jumpMatch").textContent = copy.match;
  document.getElementById("jumpNote").textContent = copy.note;
  document.getElementById("jumpClearance").textContent = `${data.clearance} · ${data.hang}`;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });

  const langBtn = document.getElementById("langToggle");
  langBtn.textContent = lang === "ru" ? "RU / EN" : "EN / RU";
  langBtn.setAttribute(
    "aria-label",
    lang === "ru" ? "Switch language to English" : "Переключить язык на русский"
  );

  renderEra(currentEra);
  renderJump(currentJump);
}

document.addEventListener("DOMContentLoaded", () => {
  // Era tab switching
  document.querySelectorAll(".era-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.era === currentEra) return;
      withTransition(() => renderEra(btn.dataset.era));
    });
  });

  // Jump physics switching
  document.querySelectorAll(".jump-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.jump === currentJump) return;
      renderJump(btn.dataset.jump);
    });
  });

  // Language switcher
  document.getElementById("langToggle").addEventListener("click", () => {
    const next = currentLang === "ru" ? "en" : "ru";
    withTransition(() => applyLanguage(next));
  });

  // Native <dialog closedby="any"> + mandatory light-dismiss fallback for Safari / older engines
  const dialog = document.getElementById("dossierDialog");
  const form = document.getElementById("inquiryForm");
  const receipt = document.getElementById("dialogReceipt");

  document.querySelectorAll("[data-open-dossier]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      receipt.hidden = true;
      form.hidden = false;
      dialog.showModal();
    });
  });

  document.querySelectorAll("[data-close-dossier]").forEach((btn) => {
    btn.addEventListener("click", () => dialog.close());
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    });
  }

  // Accessible per-field validation without alert()
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const dict = I18N[currentLang];
    let valid = true;

    const checks = [
      { id: "fName", err: "errName", type: "text" },
      { id: "fOrg", err: "errOrg", type: "text" },
      { id: "fEmail", err: "errEmail", type: "email" },
      { id: "fBrief", err: "errBrief", type: "text" }
    ];

    checks.forEach(({ id, err, type }) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(err);
      const val = input.value.trim();

      if (!val) {
        errEl.textContent = dict.errRequired;
        input.setAttribute("aria-invalid", "true");
        valid = false;
      } else if (type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        errEl.textContent = dict.errEmail;
        input.setAttribute("aria-invalid", "true");
        valid = false;
      } else {
        errEl.textContent = "";
        input.removeAttribute("aria-invalid");
      }
    });

    if (!valid) return;

    const codeNum = Math.floor(1000 + Math.random() * 9000);
    document.getElementById("receiptRef").textContent = `${dict.rcptTitle}CR7-2026-${codeNum}`;
    form.reset();
    form.hidden = true;
    receipt.hidden = false;
  });

  // Initial hydrate
  applyLanguage("ru");
});
