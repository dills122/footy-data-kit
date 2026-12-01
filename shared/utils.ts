export const toTitleCase = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export function isFirstDivision(division: unknown) {
  return `${division}`.toLowerCase().includes('first');
}
