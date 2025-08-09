import favicon from "./extensions/favicon.png";
import logoLight from './extensions/logo-light.png';
import './overrides.css';

export default {
  config: {
    head: { 
      favicon: favicon 
    },
    auth: {
      logo: logoLight,
    },
    menu: {
      logo: logoLight,
    },
    theme: {
      light: {
        colors: {
          primary100: "#f5f5f5", // light grey
          primary200: "#e0e0e0",
          primary500: "#9e9e9e", // medium grey for emphasized items
          primary600: "#757575",
          primary700: "#424242", // dark grey
          buttonPrimary500: "#424242", // ensure buttons respect the theme
          buttonPrimary600: "#212121",
        },
      },
      dark: {
        colors: {
          primary100: "#424242", // dark grey as background elements
          primary200: "#616161",
          primary500: "#e0e0e0", // light grey text or contrast elements
          primary600: "#f5f5f5",
          primary700: "#ffffff", // pure white highlights
          buttonPrimary500: "#616161",
          buttonPrimary600: "#424242",
        },
      },
    },
    // Optional: disable tutorials and release notifications
    tutorials: false,
    notifications: { releases: false },
  },
  bootstrap() {},
};