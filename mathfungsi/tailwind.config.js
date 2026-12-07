export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        softblue: { 50:'#eef4ff',100:'#dbe7ff',200:'#bcd3ff',300:'#93b7ff',400:'#6a94fa',500:'#4a76ef',600:'#3657d6',700:'#2c46ab',800:'#283c86',900:'#25356d' },
        mint:'#a8e6cf', purple:'#c7b8f5', sunny:'#ffe9a8', coral:'#ffb4a2'
      },
      fontFamily: { sans: ['Nunito','system-ui','sans-serif'] },
      boxShadow: { soft:'0 8px 30px rgba(74,118,239,0.12)' }
    }
  },
  plugins: []
};