const express = require('express');
const cors = require('cors');
const sequelize = require('./model/database');
const routes = require('./routes/route');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.originalUrl}`);
  next();
});

app.use('/api', routes);

sequelize.authenticate()
  .then(() => {
    console.log(' Database connected successfully');
    app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Database connection failed:', err);
    process.exit(1);
  });
