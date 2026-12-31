import idehHost from '../assets/3.jpg';
import webideh from '../assets/webideh_showcase.jpg';
import gamezone from '../assets/gamezone_showcase.jpg';
import dania from '../assets/dania-store.jpg';
import boldTrip from '../assets/boldtrip.jpg';
import tasisat from '../assets/tasisat-javan.jpg';
import pofco from '../assets/pofco.jpg';

export type Project = {
  id: string;
  title: string;
  role: string;
  description?: string;
  href: string;
  image: string;
  direction?: 'left' | 'right';
  alt: string;
};

export const projects: Project[] = [
  {
    id: 'dania-store',
    title: 'Dania Store',
    role: 'E-commerce · Next.js + Vendure',
    description: 'I built a Persian storefront for children’s shoes. Parents can filter by category and price, then choose a color and size directly on a product card.',
    href: 'https://daniastore.ir/',
    image: dania,
    direction: 'left',
    alt: 'Dania’s Persian storefront with children’s sneakers, category tabs and a price filter',
  },
  {
    id: 'boldtrip',
    title: 'BoldTrip',
    role: 'Travel services · Next.js + Payload CMS',
    description: 'I built a right-to-left interface that organizes visa information by destination and gives travelers separate paths for consultations and embassy appointment requests.',
    href: 'https://boldtrip.ir/',
    image: boldTrip,
    direction: 'right',
    alt: 'BoldTrip’s right-to-left visa services homepage with a globe and airplane illustration',
  },
  {
    id: 'tasisat-javan',
    title: 'Tasisat Javan',
    role: 'Equipment catalog · Next.js + Payload CMS',
    description: 'I built a catalog for leak detection and inspection equipment. Technicians can compare specifications, read buying guides and call the team from a product page.',
    href: 'https://tasisatjavan.ir/',
    image: tasisat,
    direction: 'left',
    alt: 'Tasisat Javan’s catalog showing an inspection camera, an acoustic leak detector and a wall scanner',
  },
  {
    id: 'pofco',
    title: 'Pars Omran Farayand (POFCO)',
    role: 'Multilingual website · React + TypeScript',
    description: 'I built a corporate site in English, Persian and Arabic. The navigation and page layout adapt to the reading direction, and the site remembers each visitor’s language.',
    href: 'https://pofco.ir/',
    image: pofco,
    direction: 'right',
    alt: 'POFCO’s English homepage with industrial project photography and links to projects and capabilities',
  },
  {
    id: 'ideh-host',
    title: 'ideh.host',
    role: 'Frontend Development',
    href: 'https://ideh.host/',
    image: idehHost,
    direction: 'left',
    alt: 'ideh.host domain registration website displayed on laptop and phone',
  },
  {
    id: 'webideh',
    title: 'WebIdeh Holding',
    role: 'Frontend Development',
    href: 'https://webideh.com/',
    image: webideh,
    direction: 'right',
    alt: 'webideh.com homepage displayed on laptop and phone',
  },
  {
    id: 'game-zone',
    title: 'Game Zone',
    role: 'Frontend Development',
    href: 'https://game-center-reservation.onrender.com/',
    image: gamezone,
    direction: 'left',
    alt: 'Game Zone reservation app shown on laptop and mobile',
  },
];
