const express = require('express');
const rateLimit = require('express-rate-limit');
const authMiddleware = require('./authMiddleware');

const app = express();
app.use(express.json());

// Global rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// Authentication for all requests
app.use(authMiddleware);

// Route requests to backend services
app.use('/api/v1', require('./app'));
// Future: app.use('/api/v2', require('./newService'));

app.listen(4000, () => {
  console.log('API Gateway running on port 4000');
});
