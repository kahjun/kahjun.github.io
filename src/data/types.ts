// Shape shared by work and education entries.

// One role within an organisation (used when an entry groups several roles, e.g. two roles at one employer).
export type Role = {
  role: string; // job title
  period: string;
  plain: string; // one-line summary
  details?: string[]; // specifics, shown underneath
};

export type Entry = {
  id?: string; // anchor, so the overview can link here
  org: string; // company or school
  place?: string;
  period: string; // for a grouped entry, the whole span at the organisation
  // A single role or degree:
  role?: string; // job title or degree
  plain?: string;
  details?: string[];
  // Or several roles at the same organisation (shown under one heading):
  roles?: Role[];
};
