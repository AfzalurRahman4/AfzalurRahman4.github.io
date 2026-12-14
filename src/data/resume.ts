// Everything on the Resume page and in the PDF comes from this file.
export interface Job {
  org: string;
  role: string;
  place: string;
  dates: string;
  short: string;
  points: string[];
}

export const education = [
  {
    school: 'University at Buffalo',
    degree: 'Bachelor of Science in Biomedical Sciences, summa cum laude',
    place: 'Buffalo, NY',
    dates: '2021 – 2025',
  },
];

export const jobs: Job[] = [
  {
    org: 'URMC Neuro-Oncology and Artificial Intelligence Research Laboratory',
    role: 'Research Assistant',
    place: 'Rochester, NY',
    dates: 'Jan 2026 – Dec 2026',
    short: 'Retrospective radiology research on brain and central nervous system tumors.',
    points: [
      'Conducted retrospective oncology-focused radiology research by reviewing MRI, CT, pathology, and electronic medical records to identify eligible patients and characterize primary and metastatic CNS malignancies.',
      'Abstracted, verified, and maintained clinical, imaging, treatment, and outcomes data in research databases, ensuring accuracy, completeness, and protocol compliance.',
      'Collaborated with physician investigators on case screening, source-data verification, quality-control procedures, and literature reviews supporting cancer research.',
      'Completed Good Clinical Practice (GCP) training and applied regulatory, documentation, and data-management principles to clinical research and oncology studies.',
    ],
  },
  {
    org: 'Rochester Regional Health, Linden Oaks Dermatology',
    role: 'Medical Assistant for Mohs Surgery',
    place: 'Rochester, NY',
    dates: 'Dec 2025 – Dec 2026',
    short: 'Assisted in skin cancer surgery, from patient intake to aftercare instructions.',
    points: [
      'Roomed patients and documented vital signs, chief complaint, and history.',
      'Assisted providers during Mohs surgical procedures, including patient preparation, room setup, and maintaining the sterile field.',
      'Provided post-procedure instructions and basic patient education under provider guidance.',
    ],
  },
  {
    org: 'WellNow Urgent Care',
    role: 'Patient Care Technician',
    place: 'Buffalo, NY',
    dates: 'May 2023 – Aug 2025',
    short: 'Patient histories, vital signs, EKGs and point-of-care testing.',
    points: [
      'Captured patient histories and vital signs, with accurate documentation for patient assessments.',
      'Managed patient intake, registration, appointment scheduling, insurance verification, and other clerical responsibilities.',
      'Conducted point-of-care testing and screenings, including vision and audio assessments, urine drug screens, breath alcohol tests, and EKGs.',
    ],
  },
  {
    org: 'Increasing Health Equity Through Diabetes Education to Health Providers in Underserved Communities',
    role: 'Research Assistant',
    place: 'Buffalo, NY',
    dates: 'May 2023 – 2024',
    short: 'Diabetes education and health equity in Erie and Niagara County.',
    points: [
      'Applied health information systems to collect and organize data for educational programs addressing diabetes.',
      'Assessed education needs in underserved communities, using effective ways to reach schools and community groups.',
      'Collaborated on regional planning to expand the reach of educational programs, with a focus on health equity in Erie and Niagara County.',
    ],
  },
  {
    org: 'University at Buffalo',
    role: 'Laboratory Technician, PAS 313 and BIO 211',
    place: 'Buffalo, NY',
    dates: 'Jan 2022 – May 2025',
    short: 'Supported teaching labs and helped with human anatomy instruction.',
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
