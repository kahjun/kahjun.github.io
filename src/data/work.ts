// Work experience, newest first. Keep facts in sync with the resume.
// `plain` is the one-line summary; `details` are the specifics underneath.
import type { Entry } from './types';

export const work: Entry[] = [
  {
    id: 'aia',
    org: 'AIA Singapore',
    place: 'Singapore',
    period: 'Jul 2024 – now',
    roles: [
      {
        role: 'Investment Specialist, Performance and Risk Analysis (secondment)',
        period: 'Aug 2026 – now',
        plain: 'On secondment to the investment team, working on performance and risk analysis.',
        details: ['Automate workflows and optimize reporting processes within the investment team.'],
      },
      {
        role: 'Actuarial Specialist, Insights and Analytics',
        period: 'Jul 2024 – Aug 2026',
        plain: 'Rebuilt data pipelines and analysed claims data to inform product and claims decisions.',
        details: [
          'Refactored data pipelines from Pandas to Polars, setting modular standards and cutting runtime.',
          'Built a high-throughput Python binary parser to pull projection results directly, bypassing legacy Excel extractions.',
          'Analyzed claims data for statistical insights on product strategy and claims management.',
        ],
      },
    ],
  },
  {
    id: 'income',
    org: 'Income Insurance',
    role: 'Actuarial Reporting, Assistant Manager',
    place: 'Singapore',
    period: 'Jul 2022 – Jul 2024',
    plain: 'Kept the financial models and reporting running, and worked on long-term care assumptions and reinsurance.',
    details: [
      'Developed a solution to data quality challenges in long-term care assumption setting.',
      'Supported reinsurance admin and experience monitoring for a first-in-market longevity reinsurance.',
      'Maintained Prophet models and built Power Query workflows, cutting reporting turnaround.',
    ],
  },
  {
    id: 'bnm',
    org: 'Central Bank of Malaysia',
    role: 'Associate Actuarial Analyst',
    place: 'Kuala Lumpur, Malaysia',
    period: 'Jul 2019 – Jul 2022',
    plain: 'At the regulator: reviewed insurers’ capital and valuation, and automated the supervisory reviews.',
    details: [
      'Automated supervisory evaluations with Python and Power BI, replacing manual reviews.',
      'Calibrated risk charges and yield curve design as part of a valuation and capital framework review.',
      'Technically assessed Fintech Regulatory Sandbox applicants for Insurtech initiatives.',
    ],
  },
  {
    id: 'goldman',
    org: 'Goldman Sachs',
    role: 'Securities Strategist, Summer Analyst',
    place: 'New York, US',
    period: 'Jun – Aug 2018',
    plain: 'Summer internship in securities strategy: modelled trading volume and extended the risk engine.',
    details: [
      'Built an autoregressive model of market variables and volume profiles, and enhanced the risk engine for P&L prediction and cross-gamma scenarios.',
    ],
  },
  {
    id: 'umich-tutor',
    org: 'University of Michigan',
    role: 'Tutor and Grader',
    place: 'Michigan, US',
    period: 'Jan 2016 – Apr 2019',
    plain:
      'Tutored calculus, probability and discrete maths, and graded linear algebra, actuarial and deep learning courses.',
  },
];
