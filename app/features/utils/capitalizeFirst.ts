export const capitalizeFirst = (str: string): string =>
  str.length > 0 ? str[0].toUpperCase() + str.slice(1) : str;
