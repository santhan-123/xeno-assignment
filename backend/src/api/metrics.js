const express = require('express');
const router = express.Router();

const metricsController = require('../controllers/metricsController');

// GET /api/metrics/totals
router.get('/totals', metricsController.getTotals);

// GET /api/metrics/aov
router.get('/aov', metricsController.getAOV);

// GET /api/metrics/repeat-customers
router.get('/repeat-customers', metricsController.getRepeatCustomers);

// GET /api/metrics/revenue-overtime
router.get('/revenue-overtime', metricsController.getRevenueOverTime);

// GET /api/metrics/new-customers-per-month
router.get('/new-customers-per-month', metricsController.getNewCustomersPerMonth);

// GET /api/metrics/top-customers
router.get('/top-customers', metricsController.getTopCustomersBySpend);

module.exports = router;
