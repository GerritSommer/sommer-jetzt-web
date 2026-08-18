import Controller from '@ember/controller';
import { action } from '@ember/object';

export default class DesignColorsController extends Controller {
  colors = [
    {
      name: 'CHALK',
      class: 'chalk',
      value: 'FFFFFC',
    },
    {
      name: 'WHITE PORCELAIN',
      class: 'white-porcelain',
      value: 'F8FBF8',
    },
    {
      name: 'UNOHANA FLOWER',
      class: 'unohana-flower',
      value: 'F7FCFE',
    },
    {
      name: 'DOUGH',
      class: 'dough',
      value: 'FBFAF5',
    },
    {
      name: 'SILK WHITE KNEADING',
      class: 'silk-white-kneading',
      value: 'F3F3F2',
    },
    {
      name: 'SOSHOKU',
      class: 'soshoku',
      value: 'EAE5E3',
    },
    {
      name: 'WHITE PLUM GREY',
      class: 'white-plum-grey',
      value: 'E5E4E6',
    },
    {
      name: 'MILKY WHITE',
      class: 'milky-white',
      value: 'F3F3F3',
    },
    {
      name: 'PURPLE WATER',
      class: 'purple-water',
      value: 'E7E7EB',
    },
    {
      name: 'WHITE GREY',
      class: 'white-grey',
      value: 'DCDDDD',
    },
    {
      name: 'COTTON',
      class: 'cotton',
      value: 'EDEBDD',
    },
    {
      name: 'CHERRY RED',
      class: 'cherry-red',
      value: '810100',
    },
    {
      name: 'NOIR BLACK',
      class: 'noir-black',
      value: '181717',
    },
    {
      name: 'CHARCOAL GRAY',
      class: 'charcoal-gray',
      value: '121212',
    },
    {
      name: 'DARK SLATE GRAY',
      class: 'dark-slate-gray',
      value: '191919',
    },
    {
      name: 'OUTER SPACE',
      class: 'outer-space',
      value: '252525',
    },
    {
      name: 'RICH BLACK',
      class: 'rich-black',
      value: 'AUAUAUAI',
    },
    {
      name: 'COFFEE BEAN',
      class: 'coffee-bean',
      value: '1B1B1B',
    },
    {
      name: 'DARK GRAY',
      class: 'dark-gray',
      value: '212427',
    },
    {
      name: 'OIL BLACK',
      class: 'oil-black',
      value: 'OCOCOC',
    },
    {
      name: 'OBSIDIAN',
      class: 'obsidian',
      value: '081215',
    },
    {
      name: 'EBONY',
      class: 'ebony',
      value: '222428',
    },
    {
      name: 'BLACK CHOCOLATE',
      class: 'black-chocolate',
      value: '100D08',
    },
    {
      name: 'GUNMETAL',
      class: 'gunmetal',
      value: '1D1F21',
    },
    {
      name: 'SMOKEY BLACK',
      class: 'smokey-black',
      value: '101720',
    },
    {
      name: 'OXFORD BLUE',
      class: 'oxford-blue',
      value: '212A37',
    },
    {
      name: 'EERIE BLACK',
      class: 'eerie-black',
      value: '232023',
    },
    {
      name: 'JET BLACK',
      class: 'jet-black',
      value: '161618',
    },
    {
      name: 'IRIDIUM',
      class: 'iridium',
      value: '181818',
    },
    {
      name: 'ARSENIC',
      class: 'arsenic',
      value: '13181C',
    },
    {
      name: 'CHARLESTON GREEN',
      class: 'charleston-green',
      value: '212124',
    },
    {
      name: 'JET',
      class: 'jet',
      value: '2a2a2a',
    },
    {
      name: 'BLACK OLIVE',
      class: 'black-olive',
      value: '242526',
    },
    {
      name: 'BLACK OLIVE 2',
      class: 'black-olive-2',
      value: '242526',
    },
    {
      name: 'MIDNIGHT BLUE',
      class: 'midnight-blue',
      value: '212121',
    },
    {
      name: 'NYANZA',
      class: 'nyanza',
      value: 'F3FFE1',
    },
    {
      name: 'RED',
      class: 'red',
      value: 'EF233C',
    },
    {
      name: 'RESEDA GREEN',
      class: 'reseda-green',
      value: '667761',
    },
    {
      name: 'TAUPE GRAY',
      class: 'taupe-gray',
      value: '8D8D92',
    },
    {
      name: 'NIGHT',
      class: 'night',
      value: '131516',
    },
    {
      name: 'OUTER SPACE 2',
      class: 'outer-space-2',
      value: '3A4849',
    },
    {
      name: 'ASH GRAY',
      class: 'ash-gray',
      value: 'A5B5AB',
    },
    {
      name: 'LINEN',
      class: 'linen',
      value: 'F8EBE3',
    },
    {
      name: 'ARYLIDE YELLOW',
      class: 'arylide-yellow',
      value: 'F4E276',
    },
    {
      name: 'GUNMETAL 2',
      class: 'gunmetal-2',
      value: '273236',
    },
    {
      name: 'GUNMETAL 3',
      class: 'gunmetal-3',
      value: '293241',
    },
    {
      name: 'PLATINUM',
      class: 'platinum',
      value: 'E0E0E2',
    },
    {
      name: 'DIM GRAY',
      class: 'dim-gray',
      value: '6D686F',
    },
    {
      name: 'RAISIN BLACK',
      class: 'raisin-black',
      value: '1C1C23',
    },
    {
      name: 'INDIGO DYE',
      class: 'indigo-dye',
      value: '2B4162',
    },
  ];

  @action
  async copyToClipboard(colorCode: string) {
    await navigator.clipboard.writeText(colorCode);
    // .then(() => console.log('Text copied'))
    // .catch(err => console.error('Failed to copy:', err))
  }
}
