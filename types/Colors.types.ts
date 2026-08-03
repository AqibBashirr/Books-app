export interface ColorsTypes {
  primary: string;
  warning: string;
  dark: {
    text: string;
    title: string;
    background: string;
    navBackground: string;
    iconColor: string;
    iconColorFocused: string;
    uiBackground: string;
    navtitle: string;
  };
  light: {
    text: string;
    title: string;
    background: string;
    navBackground: string;
    iconColor: string;
    iconColorFocused: string;
    uiBackground: string;
    navtitle: string;
  };
}

export type ThemeColorsProps = "light" | "dark" | "unspecified" | null;
