const express = require('express');
const app = express();

require('dotenv').config();

// AWS environments (Elastic Beanstalk, ECS, EC2) usually inject PORT via env var
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from Express on AWS!');
});

// Health check route — useful for load balancers / EB health checks
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});