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
        sans: ["-apple-system", "BlinkMacSystemFont", "IBMPlex", ...defaultTheme.fontFamily.sans],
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
              fontWeight: "inherit",
              textDecoration: "underline",
              textDecorationColor: "#9ca3af",
              textUnderlineOffset: "2px",
              transitionProperty: "color, background-color, border-color, text-decoration-color",
              transitionDuration: "100ms",
              transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              "&:hover": {
                color: theme("colors.black"),
                textDecorationColor: theme("colors.black"),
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
            h2: {
              fontWeight: "500",
              marginBottom: "0.5em",
            },
            h3: {
              fontWeight: "500",
              marginBottom: "0.5em",
            },
            h4: {
              fontWeight: "500",
              marginBottom: "0.5em",
            },
            h5: {
              fontWeight: "500",
              marginBottom: "0.5em",
            },
            h6: {
              fontWeight: "500",
              marginBottom: "0.5em",
            },
            li: {
              marginBottom: "0em",
              marginTop: "0em",
            },
          },
        },
      }),
    },
  },
};
