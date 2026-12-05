type ColorScale = [string, string, string, string, string];

type ContributionTheme = {
  light: ColorScale;
  dark: ColorScale;
};

export const espionage: ContributionTheme = {
  light: ["#f0f0f0", "#c4edde", "#7ac7c4", "#f73859", "#384259"],
  dark: ["#383838", "#4D455D", "#7DB9B6", "#F5E9CF", "#E96479"],
};

// Purple version of GitHub's scale, matching the site accent.
export const purple: ContributionTheme = {
  light: ["#ebedf0", "#e9d5ff", "#c084fc", "#9333ea", "#6b21a8"],
  dark: ["#161b22", "#3b0764", "#6b21a8", "#9333ea", "#c084fc"],
};

export const github: ContributionTheme = {
  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
};
