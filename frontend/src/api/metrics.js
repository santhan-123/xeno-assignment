import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/metrics';

export const fetchTotals = () => axios.get(`${BASE_URL}/totals`).then(res => res.data);
export const fetchAOV = () => axios.get(`${BASE_URL}/aov`).then(res => res.data);
export const fetchRepeatCustomers = () => axios.get(`${BASE_URL}/repeat-customers`).then(res => res.data);
export const fetchRevenueOverTime = () => axios.get(`${BASE_URL}/revenue-overtime`).then(res => res.data);
export const fetchNewCustomersPerMonth = () => axios.get(`${BASE_URL}/new-customers-per-month`).then(res => res.data);
export const fetchTopCustomers = () =>
  axios.get(`${BASE_URL}/top-customers`).then(res => res.data);
// ...existing code...
