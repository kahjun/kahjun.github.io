// Degrees, newest first.
// Add detail freely (courses, projects): `details` all show on the page.
import type { Entry } from './types';

export const degrees: Entry[] = [
  {
    id: 'georgia-tech',
    org: 'Georgia Tech',
    role: 'M.S. Computer Science (Computing Systems), part-time online',
    place: 'Atlanta, US (online)',
    period: 'Aug 2025 – expected Aug 2027',
    plain: 'Operating systems, networks, security and quantum computing.',
    details: [
      'GPA 4.00/4.00.',
      'Done: Intro to OS, Intro to Quantum Computing, Advanced OS, Network Science, Computer Networks.',
      'Fall 2026: Information Security Lab (binary exploitation) and High-Dimensional Data Analytics.',
    ],
  },
  {
    id: 'umich',
    org: 'University of Michigan',
    role: 'B.S., quadruple major',
    place: 'Michigan, US',
    period: 'Sep 2015 – May 2019',
    plain:
      'Actuarial mathematics, computer science, data science and statistics, with a minor in Complex Systems.',
    details: [
      'GPA 3.87/4.00.',
      'Otto C. Ritcher Memorial Prize (2019), for the graduating senior with the greatest achievement in actuarial mathematics.',
      'D.W. Simpson Award (2017), for outstanding academic and professional accomplishments of actuarial students.',
      'Studied on a Kijang Scholarship, a full-tuition scholarship from the Central Bank of Malaysia (2014–19).',
    ],
  },
];
