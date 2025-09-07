// src/data/projects.ts
export type Project = {
  id: string;
  title: string;
  role: string;
  href: string;
  image: string;
  direction?: 'left' | 'right';
  alt: string;
};

// ⬇️ use the filenames you actually have
import idehHost from '../assets/3.jpg';
import webideh from '../assets/webideh_showcase.jpg';
import gamezone from '../assets/gamezone_showcase.jpg';

export const projects: Project[] = [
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
