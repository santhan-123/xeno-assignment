const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Metrics API route
const metricsRouter = require('./api/metrics');
app.use('/api/metrics', metricsRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});

// ...existing code...
