const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ 
    message: 'Express.js サーバーから Hello World!',
    timestamp: new Date().toLocaleString('ja-JP'),
    status: 'success'
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});