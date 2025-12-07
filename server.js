require('dotenv').config();
const app = require('./src/app');
const config = require('./src/config/app.config');
const PORT = process.env.PORT || config.port || 3000;

app.listen(PORT, () => {
  console.log(`Stress Story server running on http://localhost:${PORT}`);
});
