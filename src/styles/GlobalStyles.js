const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Nunito:wght@400;600;700;800;900&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Nunito', sans-serif; overflow-x: hidden; }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: #f5f0e8; }
    ::-webkit-scrollbar-thumb { background: #7aaa5c; border-radius: 99px; }

    @keyframes fadeUp  { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
    @keyframes scaleIn { from { opacity:0; transform:scale(.88); }       to { opacity:1; transform:scale(1); } }
    @keyframes float   { 0%,100% { transform:translateY(0px); }          50% { transform:translateY(-12px); } }
    @keyframes spin    { from { transform:rotate(0deg); }                 to { transform:rotate(360deg); } }
    @keyframes slideIn { from { transform:translateX(120%); opacity:0; } to { transform:translateX(0); opacity:1; } }

    .fadeUp  { animation: fadeUp  .6s cubic-bezier(.22,1,.36,1) both; }
    .scaleIn { animation: scaleIn .5s cubic-bezier(.34,1.56,.64,1) both; }
    .float   { animation: float   3s ease-in-out infinite; }

    .d1 { animation-delay: .05s; }
    .d2 { animation-delay: .12s; }
    .d3 { animation-delay: .2s;  }
    .d4 { animation-delay: .28s; }
    .d5 { animation-delay: .36s; }
    .d6 { animation-delay: .44s; }

    .btn-press:active { transform: scale(.96); }

    .card-lift { transition: transform .22s ease, box-shadow .22s ease; }
    .card-lift:hover { transform: translateY(-5px); box-shadow: 0 20px 48px rgba(0,0,0,.12) !important; }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #7aaa5c !important;
      box-shadow: 0 0 0 3px rgba(122,170,92,.18);
    }
    input::placeholder, textarea::placeholder { color: #b0b8a0; }

    .emoji-opt { cursor: pointer; transition: transform .15s, background .15s; border-radius: 10px; }
    .emoji-opt:hover { transform: scale(1.25); background: rgba(122,170,92,.18); }
  `}</style>
);

export default GlobalStyles;
