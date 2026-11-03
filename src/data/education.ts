import aastLogo from '@/assets/logos/aast.svg';
import uonLogo from '@/assets/logos/uon.svg';
import type { Award, EducationEntry } from '@/types';

export const education: EducationEntry[] = [
  {
    degree: 'B.Sc. Computer Science (Dual Degree)',
    schools: [
      { name: 'Arab Academy for Science, Technology & Maritime Transport', url: 'https://aast.edu/en/', logo: aastLogo },
      { name: 'University of Northampton', url: 'https://www.northampton.ac.uk/', logo: uonLogo },
    ],
    major: 'Computer Science',
    location: 'Cairo, Egypt',
    startDate: 'Sept 2022',
    endDate: 'June 2026',
    gpa: '3.69',
    honors: true,
  },
];

export const awards: Award[] = [
  {
    name: 'First Place, AI/ML Project Submission',
    place: 1,
    issuer: 'AASTMT',
    description: 'First place for an AI/ML project submission at the Arab Academy for Science, Technology & Maritime Transport.',
    source: 'https://aast.edu/en/',
  },
  {
    name: '3rd Place, Arab FinTech Challenge 2026',
    place: 3,
    issuer: 'Jordan FinTech Festival · Jordan · Sept 2026',
    description:
      'Represented Egypt with support from the Central Bank of Egypt (CBE) in the regional competition organized by GIE.',
    via: 'Payramid',
    source: 'https://www.linkedin.com/posts/fintecharab_arifintech-fintecharab-arabfintechchallenge-activity-7508907901780967424-L328',
  },
  {
    name: '2nd Place, FinTech Got Talent 2026',
    place: 2,
    issuer: 'FinTech Egypt · Central Bank of Egypt · Sept 2026',
    description:
      'Won with Payramid as part of a team sponsored by SAIB Bank, earning a place to represent Egypt at the Arab FinTech Challenge.',
    via: 'Payramid',
    source: 'https://fintech-egypt.com/news/news_details.php?id=214',
  },
];
