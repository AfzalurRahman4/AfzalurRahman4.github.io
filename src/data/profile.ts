// Edit this file to change your name, email and links everywhere on the site.
export const profile = {
  name: 'Afzalur Rahman',
  role: 'Medical Student',
  // The small line under your title at the top of the home page.
  tagline: "D.O. Class of 2031, D'Youville University",
  photoAlt: 'Afzalur Rahman',
  description: 'Afzalur Rahman, incoming medical student at D\'Youville University. Medicine, clinical research and AI.',
  email: 'rahmanafzalur6724@gmail.com',
  resumePdf: '/Afzalur-Rahman-Resume.pdf',
};

// The floating buttons. Put your link between the quotes. A button stays hidden while its link is '#'.
export const social = [
  { name: 'X', icon: 'x', url: '#' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/afzalur-rahman-b59094178/' },
  { name: 'GitHub', icon: 'github', url: 'https://github.com/AfzalurRahman4' },
  { name: 'Email', icon: 'email', url: `mailto:${profile.email}` },
] as const;
