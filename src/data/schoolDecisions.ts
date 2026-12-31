/** Verified class stages and Class 11–12 group names; not a guarantee of admission seats. */
export const schoolDecisionStages = [
  { path: '/kindergarten/', name: 'Kindergarten', range: 'Pre-KG, LKG, UKG', enquiryClass: 'Pre-KG / LKG / UKG' },
  { path: '/primary/', name: 'Primary', range: 'Classes 1–5', enquiryClass: 'Classes 1–5' },
  { path: '/middle-secondary/', name: 'Middle & Secondary', range: 'Classes 6–10', enquiryClass: 'Classes 6–10' },
  { path: '/higher-secondary/', name: 'Higher Secondary', range: 'Classes 11–12', enquiryClass: 'Class 11' },
] as const;
export const schoolSubjectGroups = ['Biology', 'Computer Science', 'Science', 'Arts'] as const;
export const schoolClassChoices = ['Pre-KG', 'LKG', 'UKG', 'Classes 1–5', 'Classes 6–10', 'Class 11'] as const;
export const schoolEnquiryHref = (value?: string, group?: string) => {
  const params = new URLSearchParams();
  if (value && (schoolDecisionStages.some(s => s.enquiryClass === value) || schoolClassChoices.some(c => c === value))) params.set('class', value);
  if (group && schoolSubjectGroups.some(g => g === group)) params.set('group', group);
  const query = params.toString();
  return '/admissions/' + (query ? '?' + query : '') + '#enquire';
};

