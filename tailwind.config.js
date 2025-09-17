import plugin from 'tailwindcss';

    // tailwind.config.js
    const { fontFamily } = require('tailwindcss/defaultTheme');

    module.exports = {
      // ... other Tailwind configuration
      theme: {
        extend: {
          fontFamily: {
            // Define your custom font family, e.g., 'sans'
            // You can also define other custom font families
            // customSerif: ['AnotherFont', ...fontFamily.serif],
          },
        },
      },
      plugins: [
      require("flyonui"),
    ]
      // ... other Tailwind configuration
    };