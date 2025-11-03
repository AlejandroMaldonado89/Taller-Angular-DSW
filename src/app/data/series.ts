import { Serie } from '../models/serie';

export const series: Serie[] = [
  {
    id: 1,
    name: 'Breaking Bad',
    channel: 'AMC',
    seasons: 5,
    description: 'A chemistry teacher turns to making drugs after a cancer diagnosis.',
    link: 'https://www.amc.com/shows/breaking-bad',
    image: 'https://upload.wikimedia.org/wikipedia/en/6/61/Breaking_Bad_title_card.png'
  },
  {
    id: 2,
    name: "Orange Is the New Black",
    channel: 'Netflix',
    seasons: 6,
    description: 'Piper Chapman is sentenced to 15 months in a women\'s federal prison.',
    link: 'https://www.netflix.com/title/70242311',
    image: 'https://upload.wikimedia.org/wikipedia/en/2/27/Orange_is_the_new_Black_logo.png'
  },
  {
    id: 3,
    name: 'Game of Thrones',
    channel: 'HBO',
    seasons: 8,
    description: 'Noble families vie for control of the Iron Throne.',
    link: 'https://www.hbo.com/game-of-thrones',
    image: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Game_of_Thrones_title_card.jpg'
  },
  {
    id: 4,
    name: 'The Big Bang Theory',
    channel: 'CBS',
    seasons: 12,
    description: 'A group of friends navigates life and love in Pasadena.',
    link: 'https://www.cbs.com/shows/the-big-bang-theory/',
    image: 'https://upload.wikimedia.org/wikipedia/en/7/7f/BigBangTheory.jpg'
  },
  {
    id: 5,
    name: "Sherlock",
    channel: 'BBC',
    seasons: 4,
    description: 'A modern update to the classic British detective tales.',
    link: 'https://www.bbc.co.uk/programmes/b018ttws',
    image: 'https://upload.wikimedia.org/wikipedia/en/5/51/Sherlock_logo.png'
  },
  {
    id: 6,
    name: 'A Very English Scandal',
    channel: 'BBC',
    seasons: 1,
    description: 'The true story of the scandal involving Jeremy Thorpe, a British politician.',
    link: 'https://www.bbc.co.uk/programmes/p05jv5g5',
    image: 'https://upload.wikimedia.org/wikipedia/en/5/5f/A_Very_English_Scandal_title_card.jpg'
  }

];
