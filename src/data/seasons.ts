export interface SeasonFact {
  icon: 'map' | 'gift' | 'check' | 'star'
  text: string
}

export interface SeasonPrize {
  place: string
  title: string
  img: string
}

export interface SeasonWinner {
  place: string
  name?: string
  points?: string
  photo?: string
}

export interface Season {
  number: number
  name: string
  status: 'current' | 'past'
  period: string
  address: string
  short: string
  description: string
  facts: SeasonFact[]
  prizes?: SeasonPrize[]
  winners?: SeasonWinner[]
  finalDate?: string
  photo?: string
  siteUrl?: string
}

export const currentSeason: Season = {
  number: 2,
  name: 'Киберзима',
  status: 'current',
  period: 'Зима 2026/27',
  address: 'CyberX Community',
  short:
    'Сезонная активность с колесом фортуны: крути колесо в клубе, копи результаты в общем рейтинге и борись за призовые места.',
  description:
    'Каждый прокрут колеса подтверждается администратором клуба, а результат сохраняется и учитывается в рейтинге сезона. Чем активнее участвуешь — тем выше место в таблице и тем больше шансов на главные призы. Активность идёт прямо сейчас, финал сезона — 28 февраля 2027.',
  facts: [
    { icon: 'star', text: 'Прокрут подтверждается администратором клуба' },
    { icon: 'check', text: 'Результаты сохраняются и учитываются в рейтинге' },
    { icon: 'gift', text: 'Призовые места по итогам сезонного рейтинга' },
  ],
  finalDate: '2027-02-28T00:00:00',
}

export const pastSeason: Season = {
  number: 1,
  name: 'Киберлистопад',
  status: 'past',
  period: 'Осень 2026',
  address: 'Красный проспект 81',
  short:
    'Первый сезон клубных активностей: игровые задания, личный рейтинг и обмен баллов на призы.',
  description:
    'Первый сезон клубных активностей CyberX. Гости клуба выполняли игровые задания, копили баллы в личном рейтинге и обменивали их на призы. Активность проходила только по адресу Красный проспект 81 и завершилась праздником итогов и розыгрышем главных призов.',
  facts: [
    { icon: 'map', text: 'Локация: киберспортивный клуб CyberX, Красный проспект 81' },
    { icon: 'gift', text: 'Призы за активность: от мерча и бонусов до главных наград сезона' },
    { icon: 'check', text: 'Сезон завершён: итоги подведены, все призы вручены победителям' },
  ],
  siteUrl: 'https://ciberlistopad.tilda.ws/',
  photo: 'assets/listopad-photo.jpg',
  prizes: [
    { place: 'Чемпион · 1 место', title: 'Игровая мышь LAMZU Maya X', img: 'assets/prize-1.png' },
    { place: '2 место', title: 'Клавиатура ARDOR GAMING Viper', img: 'assets/prize-2.png' },
    { place: '3 место', title: 'Яндекс Станция Лайт 2', img: 'assets/prize-3.png' },
    { place: '4–6 место', title: '2000 ₽ на игровой аккаунт', img: 'assets/prize-4-6.png' },
    { place: '7–10 место', title: '12 банок энергетика VOLT', img: 'assets/prize-7-10.png' },
  ],
  winners: [
    { place: '1 место', name: 'Артем Бородич', points: '38 700 баллов', photo: 'assets/winners/artem.webp' },
    { place: '2 место', name: 'Даниил Тодыяков', points: '25 700 баллов', photo: 'assets/winners/daniil.webp' },
    { place: '3 место', name: 'Александр Антонов', points: '13 500 баллов', photo: 'assets/winners/alexander.webp' },
  ],
}

export const seasons = [currentSeason, pastSeason]
