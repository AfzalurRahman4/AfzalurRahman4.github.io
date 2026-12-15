// Everything on the Resume page and in the PDF comes from this file.
export interface Job {
  // id, name, years and summary are for the home page. The rest is for the resume.
  id: string;
  name: string;
  years: string;
  summary: string;
  org: string;
  role: string;
  place: string;
  dates: string;
  points: string[];
}

// years is the short date shown on the home page; dates is for the resume.
export const education = [
  {
    school: "D'Youville University College of Osteopathic Medicine",
    degree: 'Doctor of Osteopathic Medicine (D.O.), Class of 2031',
    place: 'Buffalo, NY',
    dates: 'Starting Fall 2027',
    years: 'Starts fall 2027',
  },
  {
    school: 'University at Buffalo',
    degree: 'Bachelor of Science in Biomedical Sciences, summa cum laude',
    place: 'Buffalo, NY',
    dates: '2021 – 2025',
    years: '2021–2025',
  },
];

export const jobs: Job[] = [
  {
    id: 'urmc',
    name: 'URMC Neuro-Oncology and AI Lab',
    years: '2026',
    summary: 'I worked on retrospective studies of brain and central nervous system tumors. I reviewed MRI, CT, pathology and medical records to find eligible patients, and collected and checked the data the studies relied on.',
    org: 'URMC Neuro-Oncology and Artificial Intelligence Research Laboratory',
    role: 'Research Assistant',
    place: 'Rochester, NY',
    dates: 'Jan 2026 – Dec 2026',
    points: [
      'Conducted retrospective oncology-focused radiology research by reviewing MRI, CT, pathology, and electronic medical records to identify eligible patients and characterize primary and metastatic CNS malignancies.',
      'Abstracted, verified, and maintained clinical, imaging, treatment, and outcomes data in research databases, ensuring accuracy, completeness, and protocol compliance.',
      'Collaborated with physician investigators on case screening, source-data verification, quality-control procedures, and literature reviews supporting cancer research.',
      'Completed Good Clinical Practice (GCP) training and applied regulatory, documentation, and data-management principles to clinical research and oncology studies.',
    ],
  },
  {
    id: 'mohs',
    name: 'Linden Oaks Dermatology',
    years: '2025–26',
    summary: 'I assisted in Mohs surgery, where skin cancer is removed one layer at a time. I prepared patients and rooms, helped keep the sterile field, and went over aftercare instructions.',
    org: 'Rochester Regional Health, Linden Oaks Dermatology',
    role: 'Medical Assistant for Mohs Surgery',
    place: 'Rochester, NY',
    dates: 'Dec 2025 – Dec 2026',
    points: [
      'Roomed patients and documented vital signs, chief complaint, and history.',
      'Assisted providers during Mohs surgical procedures, including patient preparation, room setup, and maintaining the sterile field.',
      'Provided post-procedure instructions and basic patient education under provider guidance.',
    ],
  },
  {
    id: 'wellnow',
    name: 'WellNow Urgent Care',
    years: '2023–25',
    summary: 'I took patient histories and vital signs, and ran EKGs, point-of-care tests, and vision and hearing screenings. I also handled intake, scheduling and insurance.',
    org: 'WellNow Urgent Care',
    role: 'Patient Care Technician',
    place: 'Buffalo, NY',
    dates: 'May 2023 – Aug 2025',
    points: [
      'Captured patient histories and vital signs, with accurate documentation for patient assessments.',
      'Managed patient intake, registration, appointment scheduling, insurance verification, and other clerical responsibilities.',
      'Conducted point-of-care testing and screenings, including vision and audio assessments, urine drug screens, breath alcohol tests, and EKGs.',
    ],
  },
  {
    id: 'diabetes',
    name: 'Diabetes Health Equity Project',
    years: '2023–24',
    summary: 'I collected and organized data for diabetes education programs in underserved communities, and helped plan how to reach more people in Erie and Niagara County.',
    org: 'Increasing Health Equity Through Diabetes Education to Health Providers in Underserved Communities',
    role: 'Research Assistant',
    place: 'Buffalo, NY',
    dates: 'May 2023 – 2024',
    points: [
      'Applied health information systems to collect and organize data for educational programs addressing diabetes.',
      'Assessed education needs in underserved communities, using effective ways to reach schools and community groups.',
      'Collaborated on regional planning to expand the reach of educational programs, with a focus on health equity in Erie and Niagara County.',
    ],
  },
  {
    id: 'ub',
    name: 'University at Buffalo',
    years: '2022–25',
    summary: 'I set up experiments, ran lab instruments including gas chromatography equipment, and guided students through lab work. I also helped teach human anatomy.',
    org: 'University at Buffalo',
    role: 'Laboratory Technician, PAS 313 and BIO 211',
    place: 'Buffalo, NY',
    dates: 'Jan 2022 – May 2025',
    points: [
      'Assembled experimental setups, operated laboratory equipment, and troubleshot procedural and equipment issues.',
      'Operated analytical instruments, including gas chromatography equipment, to support experiments and interpret results.',
      'Guided students in equipment use, laboratory safety, experimental calculations, and accurate data recording and analysis.',
      'Assisted with instruction in the human anatomy lab, reinforcing lecture content through hands-on learning.',
    ],
  },
];

export const certifications = [
  'BLS/CPR',
  'EKG',
  'Good Clinical Practice (GCP)',
  'Human Subject Protection (Biomedical Researchers)',
];
