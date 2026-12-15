// Your research, posters and exhibits, shown on the home page under the intro.
// To add one, copy an entry and change it. Newest first.
// `me` is the position of your name in `authors`, counting from 0, so it shows in bold.
// `upcoming: true` adds an "Upcoming" tag. Remove it once the meeting has happened.
export interface Research {
  title: string;
  code?: string;
  kind: string;
  venue: string;
  short: string;
  dates: string;
  authors: string[];
  me: number;
  upcoming?: boolean;
}

export const research: Research[] = [
  {
    title: 'Differentiating Traumatic Orbital Emergencies: This vs That',
    code: 'ED1628',
    kind: 'Educational Exhibit',
    venue: 'American Roentgen Ray Society',
    short: 'ARRS',
    dates: 'May 2–5, 2027',
    authors: ['Syed M', 'Guillaume A', 'Rahman A', 'Rahman S', 'Syed L', 'Rahman A'],
    me: 2,
    upcoming: true,
  },
  {
    title: 'Distinguishing Sellar and Suprasellar Mimics: This vs That',
    code: 'ED1859',
    kind: 'Educational Exhibit',
    venue: 'American Roentgen Ray Society',
    short: 'ARRS',
    dates: 'May 2–5, 2027',
    authors: ['Guillaume A', 'Syed M', 'Rahman A', 'Rahman S', 'Syed L', 'Rahman A'],
    me: 2,
    upcoming: true,
  },
  {
    title: 'Through the Lens: Cystic Head and Neck Lesions in Focus',
    kind: 'Exhibit',
    venue: 'American Society of Head and Neck Radiology',
    short: 'ASHNR',
    dates: 'Sep 24–27, 2026',
    authors: ['Rahman A', 'Syed MU', 'Rahman S', 'Rahman AA'],
    me: 0,
  },
];
