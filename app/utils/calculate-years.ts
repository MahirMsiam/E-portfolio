/*
  This function generates an array of years from the current year back to the initial year a user joined GitHub.
  If joinYear = 2020 and currentYear = 2024, result = [2024, 2023, 2022, 2021, 2020].
*/

export function getGitHubYears(joinYear: number | undefined): number[] {
  if (!joinYear) return [];

  const currentYear = new Date().getFullYear();
  const duration = currentYear - joinYear + 1;
  const years = Array.from({ length: duration }, (_year, i) => currentYear - i);
  return years;
}
