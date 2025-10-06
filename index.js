export default function handler(req, res) {
  res.status(200).send(`
    <html>
      <head>
        <title>AdsClik Bot</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #1e3c72, #2a5298);
            color: white;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            margin: 0;
          }
          h1 { font-size: 2.5rem; margin-bottom: 10px; }
          p { font-size: 1.2rem; margin-bottom: 30px; }
          a {
            background: #00d084;
            color: black;
            padding: 10px 20px;
            text-decoration: none;
            border-radius: 10px;
            font-weight: bold;
          }
          a:hover { background: #0f0; }
        </style>
      </head>
      <body>
        <h1>🤖 AdsClik Telegram Bot</h1>
        <p>Bot sedang aktif dan siap menerima callback dari AdGem!</p>
        <a href="https://t.me/${process.env.BOT_USERNAME}" target="_blank">🌐 Buka Bot di Telegram</a>
      </body>
    </html>
  `);
}