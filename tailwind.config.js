const defaultTheme = require("tailwindcss/defaultTheme");

const round = (num) =>
  num
    .toFixed(7)
    .replace(/(\.[0-9]+?)0+$/, "$1")
    .replace(/\.0$/, "");
const rem = (px) => `${round(px / 16)}rem`;
const em = (px, base) => `${round(px / base)}em`;

module.exports = {
  content: ["./**/*.{html,js}"],
  variants: {
    extend: {
      grayscale: ["hover", "focus"],
      margin: ["last"],
    },
    container: [],
  },
  plugins: [require("@tailwindcss/typography")],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      fontFamily: {
        sans: ["neue-haas-grotesk-display", "-apple-system", "IBMPlex", ...defaultTheme.fontFamily.sans],
        mono: ["-apple-system", "IBMPlexMono", ...defaultTheme.fontFamily.mono],
        serif: ["freight-text-pro", "Georgia"],
        // sans: ["-apple-system,BlinkMacSystemFont,segoe ui,Roboto,Oxygen,Ubuntu,Cantarell,open sans,helvetica neue,sans-serif"],
        // mono: ["monospace"],
      },
      colors: {
        "blue-main": "#98dfff",
        "blue-light": "#ecedf1",
        "blue-dark": "#DADCE6",
        "background-beige": "#FCF7F2",
        "blue-text": "#009ce5",
        "dark-beige": "#EAE3D5",
        "code-bg": "#000925",
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme("colors.black"),
            img: {
              marginTop: null,
              marginBottom: null,
            },
            "ol > li::before": {
              color: theme("colors.black"),
            },
            "ul > li::before": {
              backgroundColor: theme("colors.black"),
            },
            a: {
              color: theme("colors.blue-text"),
              fontWeight: "inherit",
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
              // backgroundPositionY: "20%",
              // backgroundImage: "linear-gradient(#FFFFFF 50%," + theme("colors.blue-main") + " 50%)",
              // transition: "background 0.2s ease",
              // backgroundSize: "4px",
              // backgroundSize: "auto 200%",
              // "&:hover": {
              //   backgroundPositionY: "100%",
              // },
              // textDecoration: "none",
              // fontWeight: "inherit",
            },
          },
        },
      }),
    },
  },
};
