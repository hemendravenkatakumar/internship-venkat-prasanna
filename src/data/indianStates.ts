/**
 * Complete predefined list of all 28 Indian States and 8 Union Territories (36 total).
 * Used for mandatory State dropdown fields in Customer Registration, Profile, and Admin views.
 */

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
] as const;

export const INDIAN_UNION_TERRITORIES = [
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi (NCT)',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
] as const;

export const ALL_INDIAN_STATES_AND_UTS = [
  ...INDIAN_STATES,
  ...INDIAN_UNION_TERRITORIES,
] as const;

export type IndianStateOrUT = (typeof ALL_INDIAN_STATES_AND_UTS)[number];

/**
 * Helper to infer a state for legacy demo accounts created before the State field existed.
 */
export function inferStateFromLocation(location?: string): string {
  if (!location) return '';
  const lower = location.toLowerCase();
  if (lower.includes('andhra') || /\bap\b/.test(lower)) return 'Andhra Pradesh';
  if (lower.includes('telangana') || /\bts\b/.test(lower) || lower.includes('hyderabad')) return 'Telangana';
  for (const name of ALL_INDIAN_STATES_AND_UTS) {
    if (lower.includes(name.toLowerCase())) return name;
  }
  return '';
}
